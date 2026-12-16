// W215-C2 fixture: user-controlled path confined before use
const path = require("path");
const ROOT = path.join(__dirname, "public");

function serveFile(req, res) {
  const requested = req.query.name || "";
  const resolved = path.resolve(ROOT, requested);
  if (!resolved.startsWith(ROOT + path.sep)) {
    res.status(400).json({ error: "invalid path" });
    return;
  }
  res.sendFile(resolved);
}

module.exports = { serveFile };
