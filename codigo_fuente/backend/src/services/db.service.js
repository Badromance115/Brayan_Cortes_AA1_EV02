const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../data/db.json');

function readDb() {
  const content = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(content);
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

function getNextId(items) {
  if (!items.length) return 1;
  return Math.max(...items.map(item => Number(item.id))) + 1;
}

module.exports = {
  readDb,
  writeDb,
  getNextId
};
