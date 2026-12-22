const mongoose = require("mongoose");
const { TYPES, CATEGORIES, LOCATIONS } = require("../data/options");

const jobSchema = new mongoose.Schema(
  {
    // Text, so sample jobs keep the readable ids they have in server/data.
    _id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, required: true, enum: LOCATIONS },
    category: { type: String, required: true, enum: CATEGORIES },
    type: { type: String, required: true, enum: TYPES },
    description: { type: String, required: true },
    salary: { type: String, default: "" },
    experience: { type: String, default: "" },
    deadline: { type: Date, default: null },
    // Only on sample jobs, see utils/sampleDates.js.
    postedDaysAgo: Number,
    closesInDays: Number,
  },
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false },
);

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
