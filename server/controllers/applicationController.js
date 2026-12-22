const store = require("../store");
const { sendSuccess, sendError } = require("../utils/apiResponse");

// POST /api/applications
const createApplication = async (req, res) => {
  const { jobId, name, email, resumeLink, coverNote } = req.body;

  if (!(await store.jobExists(jobId))) {
    return sendError(res, 404, "This job is no longer open");
  }

  const application = await store.createApplication({
    jobId,
    name,
    email,
    resumeLink,
    coverNote,
  });
  sendSuccess(res, 201, "Application sent", application);
};

// GET /api/applications
const getApplications = async (req, res) => {
  const applications = await store.listApplications();
  sendSuccess(res, 200, "Applications retrieved successfully", applications);
};

module.exports = { createApplication, getApplications };
