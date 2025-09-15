const { parseDocument } = require('htmlparser2');

/**
 * A wrapper for the htmlparser2 library.
 * @param {string} html - The HTML string to parse.
 * @returns The parsed document object.
 */
module.exports = (html) => parseDocument(html);
