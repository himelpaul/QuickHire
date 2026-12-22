const mongoose = require("mongoose");
const { TYPES, CATEGORIES, LOCATIONS } = require("../data/options");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, required: true, enum: LOCATIONS },
    category: { type: String, required: true, enum: CATEGORIES },
    type: { type: String, required: true, enum: TYPES },
    description: { type: String, required: true },
    salary: { type: String, default: "" },
    experience: { type: String, default: "" },
    deadline: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
);

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
