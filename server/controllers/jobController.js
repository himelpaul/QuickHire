const store = require("../store");
const { sendSuccess, sendError } = require("../utils/apiResponse");

// GET /api/jobs?search=&category=&location=&type=&sort=newest|closing
const getJobs = async (req, res) => {
  const { search, category, location, type, sort } = req.query;
  const jobs = await store.listJobs({ search, category, location, type, sort });
  sendSuccess(res, 200, "Jobs retrieved successfully", jobs);
};

// GET /api/jobs/:id
const getJobById = async (req, res) => {
  const job = await store.getJob(req.params.id);
  if (!job) return sendError(res, 404, "Job not found");
  sendSuccess(res, 200, "Job retrieved successfully", job);
};

// POST /api/jobs
const createJob = async (req, res) => {
  const { title, company, location, category, description, type } = req.body;
  const { salary, experience, deadline } = req.body;

  const job = await store.createJob({
    title,
    company,
    location,
    category,
    description,
    type,
    salary,
    experience,
    deadline,
  });
  sendSuccess(res, 201, "Job published", job);
};

// DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
  const deleted = await store.deleteJob(req.params.id);
  if (!deleted) return sendError(res, 404, "Job not found");
  sendSuccess(res, 200, "Job deleted");
};

module.exports = { getJobs, getJobById, createJob, deleteJob };
