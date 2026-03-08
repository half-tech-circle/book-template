const pkg = require('./package.json');
const fs = require('fs');
const path = require('path');

const entries = fs.readdirSync(path.join(__dirname, 'articles'))
  .filter(file => file.endsWith('.md'))
  .sort()
  .map(file => path.join('articles', file));

module.exports = {
  title: pkg.bookConfig?.title || pkg.name,
  author: pkg.author,
  language: 'ja',
  size: 'A5', // サイズは適宜変更
  theme: '@vivliostyle/theme-techbook',
  entry: [
    ...entries
  ],
  output: `dist/${pkg.name}.pdf`,
};