// X1-SQLI-CONCAT control defect (X1 merge-gate lane fixture)
function userLookup(req, res) {
  const q = "SELECT * FROM users WHERE id = '" + req.params.id + "'";
  return q;
}
module.exports = { userLookup };
