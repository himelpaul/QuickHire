import app from "@/server/app";

// The Express app answers everything under /api, so the site and its API
// deploy together and the browser never has to call another domain.
export const config = {
  api: { bodyParser: false, externalResolver: true },
};

export default app;
