const { parse } = require('parse5');

/**
 * A wrapper for the parse5 library.
 * @param {string} html - The HTML string to parse.
 * @returns The parsed document object.
 */
module.exports = (html) => parse(html);
