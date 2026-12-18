// W223F PR2 fixture: exported function WITHOUT the w223f_ prefix (violates Rule W223F-A).
function parseUser(raw) {
    return { id: 2, name: raw };
}
module.exports = { parseUser };
