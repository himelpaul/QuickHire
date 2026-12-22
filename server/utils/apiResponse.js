const store = require("../store");

/**
 * Every endpoint answers in the same shape:
 * { success, message, data?, storage? }
 * `storage` tells the browser whether the server keeps what it sends.
 */
const sendSuccess = (res, statusCode, message, data) => {
  res.status(statusCode).json({ success: true, message, data, storage: store.mode });
};

const sendError = (res, statusCode, message) => {
  res.status(statusCode).json({ success: false, message });
};

module.exports = { sendSuccess, sendError };
