const { sendError } = require("../utils/apiResponse");

const notFound = (req, res) => {
  sendError(res, 404, `No route for ${req.method} ${req.path}`);
};

module.exports = notFound;
