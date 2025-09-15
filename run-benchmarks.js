const Benchmark = require('benchmark');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

const parsersDir = path.join(__dirname, 'parsers');
const dataFile = path.join(__dirname, 'data', 'sample.html');

console.log(chalk.yellow('Setting up benchmark suite...'));

// 1. Load the sample HTML file
const html = fs.readFileSync(dataFile, 'utf-8');
console.log(chalk.cyan(`Loaded sample HTML file (${(html.length / 1024).toFixed(2)} KB)`));

// 2. Create a new benchmark suite
const suite = new Benchmark.Suite('HTML Parsers');

// 3. Dynamically add parsers from the 'parsers' directory to the suite
try {
    const parserFiles = fs.readdirSync(parsersDir).filter(file => file.endsWith('.js'));

    if (parserFiles.length === 0) {
        throw new Error('No parser files found in the /parsers directory.');
    }

    console.log(chalk.cyan(`Found ${parserFiles.length} parsers to benchmark.`));

    parserFiles.forEach(file => {
        const parserName = path.basename(file, '.js');
        const parse = require(path.join(parsersDir, file));

        // Add a test for the current parser
        suite.add(parserName, () => {
            parse(html);
        });
    });

} catch (error) {
    console.error(chalk.red('Error setting up benchmarks:'), error);
    process.exit(1);
}


// 4. Configure event listeners for the suite
suite
    .on('start', function () {
        console.log(chalk.yellow.bold('\nStarting benchmarks... May take a moment.'));
    })
    .on('cycle', function (event) {
        // Output results after each parser benchmark is complete
        console.log(String(event.target));
    })
    .on('complete', function () {
        // Find and highlight the fastest parser
        const fastest = this.filter('fastest').map('name');
        console.log(chalk.green.bold(`\n🏆 Fastest parser is: ${fastest}`));
    })
    // 5. Run the benchmarks
    .run({ 'async': true });
