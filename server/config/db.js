const mongoose = require("mongoose");

// Serverless functions reuse the same process between requests, so the
// connection is kept and shared instead of opened for every call.
let connecting = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .catch((error) => {
        connecting = null; // let the next request try again
        error.statusCode = 503;
        error.message = "The job database can't be reached right now";
        throw error;
      });
  }

  await connecting;
};

module.exports = connectDB;
