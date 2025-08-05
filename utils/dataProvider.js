// utils/dataProvider.js
// Utility for data-driven testing

const fs = require('fs');
const path = require('path');

class DataProvider {
  /**
   * Loads JSON data from the data directory
   * @param {string} fileName
   * @returns {Array|Object}
   */
  static loadJSON(fileName) {
    const filePath = path.resolve(__dirname, '../data', fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Data file not found: ${filePath}`);
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
}

module.exports = DataProvider;
