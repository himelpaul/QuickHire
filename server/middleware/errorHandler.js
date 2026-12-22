/**
 * Last stop for every error. Problems the client can fix keep their message;
 * anything unexpected is logged and answered without internal details.
 */
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  if (res.headersSent) return next(err);
  if (statusCode >= 500) console.error(err);

  let message = err.message;
  if (err.type === "entity.parse.failed") message = "The request isn't valid JSON";
  if (statusCode === 500) message = "Something went wrong on our side";

  res.status(statusCode).json({ success: false, message });
};

module.exports = errorHandler;
