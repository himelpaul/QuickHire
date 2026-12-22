const { body, validationResult } = require("express-validator");
const { TYPES, CATEGORIES, LOCATIONS } = require("../data/options");

/** Answers 400 with one message per field, so forms can show each in place. */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const fields = {};
  for (const error of errors.array()) fields[error.path] ??= error.msg;

  return res.status(400).json({
    success: false,
    message: Object.values(fields).join(". "),
    errors: fields,
  });
};

const required = (field, label, max) =>
  body(field)
    .isString()
    .withMessage(`${label} is required`)
    .bail()
    .trim()
    .notEmpty()
    .withMessage(`${label} is required`)
    .bail()
    .isLength({ max })
    .withMessage(`${label} can be ${max} characters at most`);

const optional = (field, label, max) =>
  body(field)
    .optional({ values: "falsy" })
    .isString()
    .withMessage(`${label} must be text`)
    .bail()
    .trim()
    .isLength({ max })
    .withMessage(`${label} can be ${max} characters at most`);

const validateCreateJob = [
  required("title", "Job title", 100),
  required("company", "Company", 80),
  body("location").isIn(LOCATIONS).withMessage("Pick a location"),
  body("category").isIn(CATEGORIES).withMessage("Pick a category"),
  body("type").isIn(TYPES).withMessage("Pick a job type"),
  required("description", "Description", 6000),
  optional("salary", "Salary", 60),
  optional("experience", "Experience", 60),
  body("deadline")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Deadline must be a date")
    .bail()
    .custom((value) => new Date(value) > new Date(Date.now() - 86400000))
    .withMessage("Deadline can't be in the past"),
  handleValidationErrors,
];

const validateCreateApplication = [
  required("jobId", "Job", 80),
  required("name", "Name", 100),
  body("email").trim().isEmail().withMessage("Enter a valid email address"),
  body("resumeLink")
    .trim()
    .isURL({ protocols: ["http", "https"], require_protocol: true })
    .withMessage("Enter a full link, starting with https://"),
  optional("coverNote", "Cover note", 2000),
  handleValidationErrors,
];

module.exports = { validateCreateJob, validateCreateApplication };
