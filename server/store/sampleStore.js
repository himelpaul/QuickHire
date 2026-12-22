const { randomUUID } = require("crypto");
const sampleJobs = require("../data/sampleJobs");
const { filterJobs } = require("../utils/filterJobs");
const { withDates } = require("../utils/sampleDates");

const LOCAL_ID = /^local-/;

/**
 * The board without a database. Listings come from server/data/sampleJobs.js.
 *
 * Nothing sent here is kept on the server. New jobs and applications are
 * checked and handed back, and the browser that sent them keeps its own copy.
 */
const currentJobs = () => sampleJobs.map(withDates);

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
