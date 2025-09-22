const express = require("express");
const path = require("path");
const db = require("./db/database");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => res.json({ status: "ok", version: "v6.9" }));

const routes = require("./routes/index");
app.use("/api", routes);

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Chowcini v6.9 listening on port ${PORT}`);
});
