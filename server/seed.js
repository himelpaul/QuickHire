// Puts back any sample job that was taken down: `npm run seed`
const mongoose = require("mongoose");
const { addSampleJobs } = require("./store/mongoStore");

addSampleJobs()
  .then((added) => console.log(`Sample jobs added: ${added}`))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
