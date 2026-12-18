const fs = require('node:fs');
const path = require('node:path');

module.exports = () => {
  const file = path.resolve(__dirname, '../../industry-map/deliverables/public-map-manifest.json');
  const { width, height, updated } = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    width: width * 2,
    height: height * 2,
    date: new Date(updated).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })
  };
};
