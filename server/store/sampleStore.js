const { randomUUID } = require("crypto");
const sampleJobs = require("../data/sampleJobs");
const { filterJobs } = require("../utils/filterJobs");

const DAY = 24 * 60 * 60 * 1000;
const LOCAL_ID = /^local-/;

/**
 * The board without a database. Listings come from server/data/sampleJobs.js,
 * with dates counted back from today so nothing on the board looks expired.
 *
 * Nothing sent here is kept on the server. New jobs and applications are
 * checked and handed back, and the browser that sent them keeps its own copy.
 */
function currentJobs() {
  const today = new Date();
  today.setUTCHours(3, 0, 0, 0);

  return sampleJobs.map(({ postedDaysAgo, closesInDays, ...job }) => ({
    ...job,
    createdAt: new Date(today.getTime() - postedDaysAgo * DAY).toISOString(),
    deadline: new Date(today.getTime() + closesInDays * DAY).toISOString(),
  }));
}

const stamp = (data) => ({
  ...data,
  _id: `local-${randomUUID()}`,
  createdAt: new Date().toISOString(),
});

module.exports = {
  mode: "sample",
  listJobs: async (filters) => filterJobs(currentJobs(), filters),
  getJob: async (id) => currentJobs().find((job) => job._id === id) || null,
  // Jobs posted in someone's browser are unknown here but still open to apply to.
  jobExists: async (id) =>
    LOCAL_ID.test(id) || sampleJobs.some((job) => job._id === id),
  createJob: async (data) => stamp(data),
  deleteJob: async (id) =>
    LOCAL_ID.test(id) || sampleJobs.some((job) => job._id === id),
  createApplication: async (data) => stamp(data),
  listApplications: async () => [],
};
