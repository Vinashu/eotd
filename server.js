const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");

app.use(express.static(publicDir));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, status: "up" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
