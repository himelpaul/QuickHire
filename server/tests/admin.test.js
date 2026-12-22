// With a database the employer routes need the admin key. These requests are
// all refused before any database call, so no MongoDB is needed to run them.
const test = require("node:test");
const assert = require("node:assert/strict");

process.env.MONGO_URI = "mongodb://127.0.0.1:1/none";
const app = require("../app");

let server;
let base;
test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
test.after(() => server.close());

const status = async (path, method, key) =>
  (await fetch(base + path, { method, headers: key ? { "x-admin-key": key } : {} })).status;

test("refuses changes until ADMIN_KEY is set", async () => {
  delete process.env.ADMIN_KEY;
  assert.equal(await status("/jobs/abc", "DELETE"), 503);
});

test("refuses a missing or wrong key", async () => {
  process.env.ADMIN_KEY = "right";
  assert.equal(await status("/jobs/abc", "DELETE"), 401);
  assert.equal(await status("/jobs/abc", "DELETE", "wrong"), 401);
  assert.equal(await status("/applications", "GET"), 401);
  assert.equal(await status("/jobs", "POST"), 401);
});

test("lets the right key through", async () => {
  process.env.ADMIN_KEY = "right";
  assert.equal(await status("/jobs/abc", "DELETE", "right"), 404);
  assert.equal(await status("/jobs", "POST", "right"), 400);
});
