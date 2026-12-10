// Loads data.js (written for the browser) inside Node, so CI scripts can read it.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

module.exports = function loadData() {
  const file = path.join(__dirname, '..', 'data.js');
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'data.js' }); // throws with line number on syntax errors
  if (!sandbox.window.PORTFOLIO) throw new Error('data.js must define window.PORTFOLIO = { ... }');
  return sandbox.window.PORTFOLIO;
};
