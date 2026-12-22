const { connectDB, unavailable } = require("../config/db");
const sampleJobs = require("../data/sampleJobs");
const Application = require("../models/Application");
const Job = require("../models/Job");
const { filterJobs } = require("../utils/filterJobs");
const { withDates } = require("../utils/sampleDates");
const sampleStore = require("./sampleStore");

const plain = (doc) => JSON.parse(JSON.stringify(doc));

/** Adds the sample jobs that aren't in the database and leaves the rest alone. */
async function addSampleJobs() {
  await connectDB();
  const result = await Job.bulkWrite(
    sampleJobs.map(({ _id, ...job }) => ({
      updateOne: { filter: { _id }, update: { $setOnInsert: job }, upsert: true },
    })),
    { ordered: false },
  );
  return result.upsertedCount;
}

// A new database starts with the sample jobs, so there is nothing to set up.
let filled = null;
const fillEmptyBoard = async () => {
  if (await Job.exists({})) return;
  await addSampleJobs();
};

async function query(work) {
  try {
    await connectDB();
    filled ??= fillEmptyBoard().catch((error) => {
      filled = null;
      throw error;
    });
    await filled;
    return await work();
  } catch (error) {
    throw error.statusCode ? error : unavailable(error);
  }
}

module.exports = {
  mode: "mongo",
  addSampleJobs,

  // A free database can be asleep. Visitors then get the sample jobs instead
  // of an error, while anything that has to be saved is refused with a 503.
  async listJobs(filters = {}) {
    try {
      const jobs = await query(() => Job.find().lean());
      return filterJobs(plain(jobs).map(withDates), filters);
    } catch (error) {
      console.error(error);
      return sampleStore.listJobs(filters);
    }
  },

  async getJob(id) {
    try {
      const job = await query(() => Job.findById(String(id)).lean());
      return job && withDates(plain(job));
    } catch (error) {
      const sample = await sampleStore.getJob(id);
      if (!sample) throw error;
      console.error(error);
      return sample;
    }
  },

  jobExists: async (id) =>
    Boolean(await query(() => Job.exists({ _id: String(id) }))),

  createJob: async (data) => plain(await query(() => Job.create(data))),

  deleteJob: (id) =>
    query(async () => {
      const job = await Job.findByIdAndDelete(String(id));
      if (job) await Application.deleteMany({ jobId: job._id });
      return Boolean(job);
    }),

  createApplication: async (data) =>
    plain(await query(() => Application.create(data))),

  listApplications: async () =>
    plain(await query(() => Application.find().sort({ createdAt: -1 }).lean())),
};
