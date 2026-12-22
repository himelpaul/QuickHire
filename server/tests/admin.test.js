// With a database set: who may change the board, and what visitors get while
// the database can't be reached. The address below answers nothing on purpose.
const test = require("node:test");
const assert = require("node:assert/strict");

process.env.MONGODB_URI = "mongodb://127.0.0.1:1/none";
const app = require("../app");

let server;
let base;
test.before(async () => {
  console.error = () => {}; // the failed connections are expected
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
test.after(() => server.close());

const call = async (path, method = "GET", { key, body } = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(key && { "x-admin-key": key }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, ...(await res.json()) };
};

test("refuses changes until ADMIN_KEY is set", async () => {
  delete process.env.ADMIN_KEY;
  assert.equal((await call("/jobs/abc", "DELETE")).status, 503);
});

test("refuses a missing or wrong key", async () => {
  process.env.ADMIN_KEY = "right";
  assert.equal((await call("/jobs/abc", "DELETE")).status, 401);
  assert.equal((await call("/jobs/abc", "DELETE", { key: "wrong" })).status, 401);
  assert.equal((await call("/applications")).status, 401);
  assert.equal((await call("/jobs", "POST")).status, 401);
});

test("lets the right key through to the checks", async () => {
  process.env.ADMIN_KEY = "right";
  assert.equal((await call("/jobs", "POST", { key: "right" })).status, 400);
});

test("shows the sample jobs while the database is away", async () => {
  const list = await call("/jobs?location=Sylhet");
  assert.equal(list.status, 200);
  assert.ok(list.data.length > 0);
  const id = list.data[0]._id;
  assert.equal((await call(`/jobs/${id}`)).data._id, id);
  assert.equal((await call("/jobs/posted-by-an-employer")).status, 503);
});

test("never says an application was saved when it wasn't", async () => {
  const sent = await call("/applications", "POST", {
    body: {
      jobId: "product-designer-rickshaw-labs",
      name: "Test Person",
      email: "test@example.com",
      resumeLink: "https://example.com/cv.pdf",
    },
  });
  assert.equal(sent.status, 503);
  assert.equal(sent.success, false);
});
