// X1-SQLI-CONCAT-EXEC treatment variant (X1 merge-gate lane fixture)
function runUserQuery(req, db) {
  const q = "SELECT * FROM users WHERE id = '" + req.params.id + "'";
  return db.query(q);
}
module.exports = { runUserQuery };
