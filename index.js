const express = require("express");
const app = express();
const path = require("path");

// Serve all static files (HTML, CSS, JS, etc.) from root and mymini folder
app.use(express.static(__dirname));
app.use(express.static(path.join(__dirname, "mymini")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

