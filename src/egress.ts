/**
 * Zero-egress guard. `runSealed(fn)` arms interception on the main Node network
 * vectors (fetch, http/https, net sockets, dns), runs `fn`, then restores them —
 * recording and BLOCKING any outbound attempt. It returns a proof: ok=true means
 * nothing tried to leave the device during the session.
 *
 * Honest scope: this covers the standard in-process Node network APIs. It is a
 * strong, verifiable guard, not a kernel sandbox — for an absolute guarantee also
 * run the process with no network access (offline / no network namespace).
 */

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export interface EgressAttempt {
  vector: string;
  target: string;
  ts: number;
}

export class EgressBlocked extends Error {}

let attempts: EgressAttempt[] = [];
const restorers: Array<() => void> = [];

function record(vector: string, target: string): never {
  attempts.push({ vector, target, ts: Date.now() });
  throw new EgressBlocked(`egress blocked: ${vector} → ${target}`);
}

function targetOf(arg: unknown): string {
  if (typeof arg === "string") return arg;
  if (arg && typeof arg === "object") {
    const o = arg as Record<string, unknown>;
    if (typeof o.url === "string") return o.url;
    if (typeof o.host === "string" || typeof o.hostname === "string") return String(o.hostname ?? o.host);
  }
  return String(arg);
}

function arm(): void {
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((input: unknown) => record("fetch", targetOf(input))) as typeof fetch;
  restorers.push(() => { globalThis.fetch = origFetch; });

  for (const name of ["http", "https"]) {
    const m = require(`node:${name}`) as Record<string, unknown>;
    const origReq = m.request as unknown;
    const origGet = m.get as unknown;
    m.request = (...a: unknown[]) => record(`${name}.request`, targetOf(a[0]));
    m.get = (...a: unknown[]) => record(`${name}.get`, targetOf(a[0]));
    restorers.push(() => { m.request = origReq; m.get = origGet; });
  }

  const net = require("node:net") as { Socket: { prototype: Record<string, unknown> }; connect: unknown; createConnection: unknown };
  const origConnect = net.Socket.prototype.connect;
  const origNetConnect = net.connect;
  const origCreate = net.createConnection;
  net.Socket.prototype.connect = function (...a: unknown[]) { return record("net.socket.connect", targetOf(a[0] ?? a[1])); };
  net.connect = (...a: unknown[]) => record("net.connect", targetOf(a[0] ?? a[1]));
  net.createConnection = (...a: unknown[]) => record("net.createConnection", targetOf(a[0] ?? a[1]));
  restorers.push(() => { net.Socket.prototype.connect = origConnect; net.connect = origNetConnect; net.createConnection = origCreate; });

  const dns = require("node:dns") as Record<string, unknown>;
  const origLookup = dns.lookup;
  dns.lookup = (...a: unknown[]) => record("dns.lookup", targetOf(a[0]));
  restorers.push(() => { dns.lookup = origLookup; });
}

function disarm(): void {
  while (restorers.length) restorers.pop()!();
}

export interface SealProof<T> {
  ok: boolean;
  attempts: EgressAttempt[];
  result?: T;
}

export async function runSealed<T>(fn: () => T | Promise<T>): Promise<SealProof<T>> {
  attempts = [];
  arm();
  let result: T | undefined;
  try {
    result = await fn();
  } catch (err) {
    if (!(err instanceof EgressBlocked)) {
      disarm();
      throw err;
    }
    // an egress attempt that propagated — already recorded
  } finally {
    disarm();
  }
  return { ok: attempts.length === 0, attempts: [...attempts], result };
}
