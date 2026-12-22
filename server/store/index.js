// MongoDB when MONGODB_URI is set, otherwise the sample board in server/data.
module.exports = process.env.MONGODB_URI
  ? require("./mongoStore")
  : require("./sampleStore");
