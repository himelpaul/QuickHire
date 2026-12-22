// Runs the API without the website: `node server/index.js`
const app = require("./app");
const store = require("./store");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT} (storage: ${store.mode})`);
});
