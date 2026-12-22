// MongoDB when MONGO_URI is set, otherwise the sample board in server/data.
module.exports = process.env.MONGO_URI
  ? require("./mongoStore")
  : require("./sampleStore");
