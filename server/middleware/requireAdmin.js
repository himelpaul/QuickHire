const { createHash, timingSafeEqual } = require("crypto");
const store = require("../store");
const { sendError } = require("../utils/apiResponse");

const digest = (value) => createHash("sha256").update(String(value)).digest();

/**
 * Guards everything that changes a real job board or reads applicants' details.
 * On the sample board there is nothing to protect: no request changes what
 * other visitors see.
 */
const requireAdmin = (req, res, next) => {
  if (store.mode === "sample") return next();

  const key = process.env.ADMIN_KEY;
  if (!key) {
    return sendError(res, 503, "Set ADMIN_KEY on the server to manage jobs");
  }
  if (!timingSafeEqual(digest(req.get("x-admin-key") || ""), digest(key))) {
    return sendError(res, 401, "That admin key isn't right");
  }
  next();
};

module.exports = requireAdmin;
