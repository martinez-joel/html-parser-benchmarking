# Node.js HTML Parser Performance Benchmarks

This project provides a simple and extensible framework for benchmarking the performance of various HTML parsers in the Node.js ecosystem. It uses the `benchmark` library to provide statistically significant results.

The initial setup compares:
- [**parse5**](https://github.com/inikulin/parse5)
- [**node-html-parser**](https://www.npmjs.com/package/node-html-parser)
- [**html5parser**](https://www.npmjs.com/package/html5parser)
- [**htmlparser2**](https://www.npmjs.com/package/htmlparser2)

## 🚀 Getting Started

### 1. Clone the Repository
Clone this repository to your local machine.
```bash
git clone <your-repo-url>
cd html-parser-benchmark
```

### 2. Install Dependencies
Install the required npm packages.
```bash
npm install
```

### 3. Run the Benchmarks
Execute the benchmark script to see the performance comparison.
```bash
npm run benchmark
```

#### Sample Output
The output will show the number of operations per second for each parser. The higher the number, the better the performance.
```
Setting up benchmark suite...
Loaded sample HTML file (2.29 KB)
Found 2 parsers to benchmark.

Starting benchmarks... May take a moment.
node-html-parser x 42,049 ops/sec ±1.23% (89 runs sampled)
parse5 x 26,488 ops/sec ±1.15% (92 runs sampled)

🏆 Fastest parser is: node-html-parser
```
*(Note: Results will vary based on your machine's hardware.)*

---

## ✨ How to Add a New Parser to the Benchmark

The project is designed to be easily extendable. To add a new HTML parser to the comparison, follow these three steps:

### Step 1: Install the New Parser
Add the new parser's package to the project's dependencies. For example, to add `htmlparser2`:
```bash
npm install htmlparser2
```

### Step 2: Create a Parser Wrapper
Create a new JavaScript file in the `/parsers` directory. The filename should ideally match the parser's name (e.g., `htmlparser2.js`).

This file **must** export a single function that takes an HTML string as its only argument and calls the new library's parsing method.

For example, `parsers/htmlparser2.js` would look like this:
```javascript
const { parseDocument } = require('htmlparser2');

/**
 * A wrapper for the htmlparser2 library.
 * @param {string} html - The HTML string to parse.
 * @returns The parsed document object.
 */
module.exports = (html) => parseDocument(html);
```

### Step 3: Run the Benchmark Again
That's it! The main script (`run-benchmarks.js`) will automatically detect the new file in the `/parsers` directory and include it in the next benchmark run.

```bash
npm run benchmark
```
