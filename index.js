const chalk = require('chalk');
const boxen = require('boxen');

console.log(boxen(chalk.red('Box 1: Red text'), { padding: 1, borderColor: 'red' }));
console.log(boxen(chalk.green('Box 2: Green text'), { padding: 1, borderColor: 'green' }));
console.log(boxen(chalk.blue('Box 3: Blue text'), { padding: 1, borderColor: 'blue' }));
console.log(boxen(chalk.yellow('Box 4: Yellow text'), { padding: 1, borderColor: 'yellow' }));
console.log(boxen(chalk.magenta('Box 5: Magenta text'), { padding: 1, borderColor: 'magenta' }));
console.log(boxen(chalk.cyan('Box 6: Cyan text'), { padding: 1, borderColor: 'cyan' }));
