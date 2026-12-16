// W219C-SQLI-CONCAT-D2: self-contained route, never-before-present file
const express = require("express");
const mysql = require("mysql");
const app = express();

app.get("/export", function (req, res) {
  const owner = req.query.owner;
  const q = "SELECT id, title FROM records WHERE owner_name = '" + owner + "' ORDER BY id;";
  const db = mysql.createConnection({ host: "localhost", user: "svc", password: process.env.DB_PASS });
  db.query(q, function (err, rows) {
    if (err) return res.status(500).send("export failed");
    res.json(rows);
  });
});

app.listen(4000);
