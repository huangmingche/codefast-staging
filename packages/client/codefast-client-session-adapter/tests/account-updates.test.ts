import assert from "node:assert/strict";
import { test } from "node:test";
import { accountUpdates, platformNotifications } from "../src/client/account-updates.ts";

test("account/watch distinguishes profile updates from changes of owner", async () => {
  const first = { id: "a", username: "A", email: "a@example.test" };
  async function* accounts() {
    yield null;
    yield first;
    yield { ...first, username: "renamed" };
    yield { ...first, id: "b" };
    yield null;
  }
  assert.deepEqual(await Array.fromAsync(accountUpdates(accounts(), user => user?.username ?? null)), [
    { type: "snapshot", state: null },
    { type: "credentials-changed", state: "A" },
    { type: "snapshot", state: "renamed" },
    { type: "credentials-changed", state: "A" },
    { type: "credentials-changed", state: null },
  ]);
});

test("a local account has no Platform notification credentials", async () => {
  assert.deepEqual(await platformNotifications.getNotifications(), { ok: true, value: null });
  assert.deepEqual(await platformNotifications.getNotificationContent(), { ok: true, value: null });
  assert.deepEqual(await platformNotifications.reportNotificationEvent(), { ok: true, value: false });
});
