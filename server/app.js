const express = require("express");

const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

// The Express app on its own, without a listener. `pages/api/[...path].ts`
// mounts it inside Next.js and `server/index.js` runs it as a separate API.
const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "50kb" }));

app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
