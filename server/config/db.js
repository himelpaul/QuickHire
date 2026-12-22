const mongoose = require("mongoose");

// Serverless functions reuse the same process between requests, so the
// connection is kept and shared instead of opened for every call.
let connecting = null;
let retryAt = 0;

const RETRY_AFTER = 30 * 1000;

/** Marks an error as "the database is away", which the API answers with 503. */
const unavailable = (cause) =>
  Object.assign(new Error("The job database can't be reached right now", { cause }), {
    statusCode: 503,
  });

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  // Right after a failure, answer at once instead of making everyone wait.
  if (!connecting && Date.now() < retryAt) throw unavailable();

  connecting ??= mongoose
    .connect(process.env.MONGODB_URI, {
      dbName: "quickhire",
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 4000,
    })
    .catch((error) => {
      retryAt = Date.now() + RETRY_AFTER;
      throw unavailable(error);
    })
    .finally(() => {
      connecting = null;
    });

  await connecting;
};

module.exports = { connectDB, unavailable };
