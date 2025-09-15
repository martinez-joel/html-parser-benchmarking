const { parse } = require('node-html-parser');

/**
 * A wrapper for the node-html-parser library.
 * @param {string} html - The HTML string to parse.
 * @returns The parsed document root object.
 */
module.exports = (html) => parse(html);
