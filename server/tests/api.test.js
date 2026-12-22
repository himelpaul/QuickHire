const test = require("node:test");
const assert = require("node:assert/strict");

delete process.env.MONGODB_URI;
const app = require("../app");

let server;
let base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
test.after(() => server.close());

const call = async (path, method = "GET", body) => {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, ...(await res.json()) };
};

const job = {
  title: "Test role",
  company: "Test company",
  location: "Dhaka",
  category: "Design",
  type: "Full time",
  description: "Something to do.",
};
const application = {
  jobId: "product-designer-rickshaw-labs",
  name: "Test Person",
  email: "test@example.com",
  resumeLink: "https://example.com/cv.pdf",
};

test("lists every job, newest first", async () => {
  const { status, data } = await call("/jobs");
  assert.equal(status, 200);
  assert.ok(data.length >= 10);
  const dates = data.map((j) => j.createdAt);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.ok(data.every((j) => new Date(j.deadline) > new Date()));
});

test("sorts by closing date", async () => {
  const { data } = await call("/jobs?sort=closing");
  const dates = data.map((j) => j.deadline);
  assert.deepEqual(dates, [...dates].sort());
});

test("searches and filters together", async () => {
  const { data } = await call("/jobs?search=developer&location=Dhaka&category=Technology");
  assert.deepEqual(data.map((j) => j._id), ["frontend-developer-tuntuni-pay"]);
  assert.equal((await call("/jobs?search=DHANSHIRI")).data.length, 2);
  assert.equal((await call("/jobs?type=Internship")).data.length, 1);
});

test("treats special characters and odd filters as plain input", async () => {
  assert.equal((await call("/jobs?search=c%2B%2B(")).data.length, 0);
  assert.equal((await call("/jobs?category[$ne]=Design")).status, 200);
  assert.equal((await call("/jobs?category=Design&category=Sales")).status, 200);
});

test("returns one job, or 404", async () => {
  assert.equal((await call("/jobs/qa-intern-tuntuni-pay")).data.title, "QA Intern");
  assert.equal((await call("/jobs/nope")).status, 404);
  assert.equal((await call("/nope")).status, 404);
});

test("checks a new job field by field", async () => {
  const bad = await call("/jobs", "POST", { ...job, title: " ", location: "Mars", deadline: "2020-01-01" });
  assert.equal(bad.status, 400);
  assert.deepEqual(Object.keys(bad.errors).sort(), ["deadline", "location", "title"]);
  const good = await call("/jobs", "POST", job);
  assert.equal(good.status, 201);
  assert.match(good.data._id, /^local-/);
  assert.equal((await call("/jobs", "POST")).status, 400);
});

test("a posted job never reaches other visitors on the sample board", async () => {
  await call("/jobs", "POST", job);
  assert.equal((await call("/jobs?search=Test+role")).data.length, 0);
});

test("checks an application", async () => {
  assert.equal((await call("/applications", "POST", application)).status, 201);
  const bad = await call("/applications", "POST", { ...application, email: "x", resumeLink: "javascript:alert(1)" });
  assert.deepEqual(Object.keys(bad.errors).sort(), ["email", "resumeLink"]);
  assert.equal((await call("/applications", "POST", { ...application, jobId: "gone" })).status, 404);
  assert.deepEqual((await call("/applications")).data, []);
});
