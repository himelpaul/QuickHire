const express = require("express");
const {
  createApplication,
  getApplications,
} = require("../controllers/applicationController");
const requireAdmin = require("../middleware/requireAdmin");
const { validateCreateApplication } = require("../middleware/validate");

const router = express.Router();

router
  .route("/")
  .get(requireAdmin, getApplications)
  .post(validateCreateApplication, createApplication);

module.exports = router;
