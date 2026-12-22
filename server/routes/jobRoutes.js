const express = require("express");
const {
  getJobs,
  getJobById,
  createJob,
  deleteJob,
} = require("../controllers/jobController");
const requireAdmin = require("../middleware/requireAdmin");
const { validateCreateJob } = require("../middleware/validate");

const router = express.Router();

router.route("/").get(getJobs).post(requireAdmin, validateCreateJob, createJob);
router.route("/:id").get(getJobById).delete(requireAdmin, deleteJob);

module.exports = router;
