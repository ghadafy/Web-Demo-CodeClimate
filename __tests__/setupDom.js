
const fs = require('fs');
const path = require('path');

beforeAll(() => {
  const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
  document.documentElement.innerHTML = html.toString();
  require('../public/app.js');
});
