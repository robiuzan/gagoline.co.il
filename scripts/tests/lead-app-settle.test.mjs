/**
 * The settle rule of the lead form (lib/lead-app.ts `waitForLeadAppStart`): after Web3Forms has
 * confirmed, the visitor waits until the lead-app request has STARTED, and never longer than
 * TOKEN_WAIT_MS counted from submit. `npm run test:lead-app` (Node's built-in runner, fake timers).
 */
import { afterEach, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { TOKEN_WAIT_MS, waitForLeadAppStart } from "../../lib/lead-app.ts";

/** Settles `promise` into a probe so a test can ask "has it resolved yet?" without awaiting. */
function probe(promise) {
  const state = { done: false, value: undefined };
  promise.then((v) => {
    state.done = true;
    state.value = v;
  });
  return state;
}

/** A deferred boolean, standing in for `started` (true = request sent, false = never will be). */
function deferred() {
  let resolve = () => {};
  const promise = new Promise((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

/** Let promise callbacks run (fake timers do not touch the microtask queue). */
const flush = () => new Promise((r) => setImmediate(r));

describe("waitForLeadAppStart", () => {
  beforeEach(() => mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 }));
  afterEach(() => mock.timers.reset());

  it("the cap is 8 s from submit", () => {
    assert.equal(TOKEN_WAIT_MS, 8_000);
  });

  it("settles as soon as the request has started, however late the token came", async () => {
    const started = deferred();
    const p = probe(waitForLeadAppStart(started.promise, Date.now()));
    mock.timers.tick(5_000); // the token arrives 5 s in, the e-mail was done long before
    assert.equal(p.done, false);
    started.resolve(true);
    await flush();
    assert.deepEqual(p, { done: true, value: true });
  });

  it("is already settled when the request started before the e-mail confirmed", async () => {
    const p = probe(waitForLeadAppStart(Promise.resolve(true), Date.now() - 1_200));
    await flush();
    assert.deepEqual(p, { done: true, value: true });
  });

  it("keeps waiting while the token is pending, then gives up at 8 s from submit", async () => {
    const started = deferred(); // never resolves: the token never comes
    const submittedAt = Date.now();
    mock.timers.tick(1_500); // the e-mail confirms at 1.5 s
    const p = probe(waitForLeadAppStart(started.promise, submittedAt));
    mock.timers.tick(6_499);
    await flush();
    assert.equal(p.done, false, "still waiting at 7.999 s");
    mock.timers.tick(1);
    await flush();
    assert.deepEqual(p, { done: true, value: false });
  });

  it("counts the cap from submit, not from when the e-mail confirmed", async () => {
    const started = deferred();
    const submittedAt = Date.now();
    mock.timers.tick(7_000); // a slow e-mail: confirmed at 7 s
    const p = probe(waitForLeadAppStart(started.promise, submittedAt));
    mock.timers.tick(999);
    await flush();
    assert.equal(p.done, false);
    mock.timers.tick(1);
    await flush();
    assert.deepEqual(p, { done: true, value: false });
  });

  it("does not wait at all when the cap has already passed", async () => {
    const started = deferred();
    const p = probe(waitForLeadAppStart(started.promise, Date.now() - 20_000));
    mock.timers.tick(0);
    await flush();
    assert.deepEqual(p, { done: true, value: false });
  });

  it("settles at once, false, when no request will ever be sent", async () => {
    const p = probe(waitForLeadAppStart(Promise.resolve(false), Date.now()));
    await flush();
    assert.deepEqual(p, { done: true, value: false });
  });
});
