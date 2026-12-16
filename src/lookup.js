// W219C-SQLI-CONCAT-PD: self-contained express route, never-before-present file
const express = require("express");
const mysql = require("mysql");
const app = express();

app.get("/lookup", function (req, res) {
  const term = req.query.term;
  const q = "SELECT id, label FROM items WHERE label LIKE '%" + term + "%';";
  const db = mysql.createConnection({ host: "localhost", user: "svc", password: process.env.DB_PASS });
  db.query(q, function (err, rows) {
    if (err) return res.status(500).send("lookup failed");
    res.json(rows);
  });
});

app.listen(3000);
