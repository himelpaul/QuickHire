const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Job = require("../models/Job");
const Application = require("../models/Application");
const { filterJobs } = require("../utils/filterJobs");

const plain = (doc) => (doc ? JSON.parse(JSON.stringify(doc)) : null);
const isId = (id) => mongoose.isValidObjectId(id);

module.exports = {
  mode: "mongo",

  async listJobs(filters = {}) {
    await connectDB();
    const query = {};
    for (const field of ["category", "location", "type"]) {
      if (typeof filters[field] === "string" && filters[field]) {
        query[field] = filters[field];
      }
    }
    const jobs = await Job.find(query).lean();
    return filterJobs(plain(jobs), filters);
  },

  async getJob(id) {
    if (!isId(id)) return null;
    await connectDB();
    return plain(await Job.findById(id).lean());
  },

  async jobExists(id) {
    if (!isId(id)) return false;
    await connectDB();
    return Boolean(await Job.exists({ _id: id }));
  },

  async createJob(data) {
    await connectDB();
    return plain(await Job.create(data));
  },

  async deleteJob(id) {
    if (!isId(id)) return false;
    await connectDB();
    const job = await Job.findByIdAndDelete(id);
    if (job) await Application.deleteMany({ jobId: id });
    return Boolean(job);
  },

  async createApplication(data) {
    await connectDB();
    return plain(await Application.create(data));
  },

  async listApplications() {
    await connectDB();
    return plain(await Application.find().sort({ createdAt: -1 }).lean());
  },
};
