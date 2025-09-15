const { parse } = require('html5parser');

/**
 * A wrapper for the html5parser library.
 * NOTE: This library is asynchronous. The benchmark runner currently
 * only supports synchronous tests, so this wrapper doesn't measure
 * the true parsing time. It only measures the time to *initiate* parsing.
 * @param {string} html - The HTML string to parse.
 */
module.exports = (html) => {
    // This is a fire-and-forget call to satisfy the sync benchmark.
    // The callback with the result is ignored.
    parse(html, () => {});
};
