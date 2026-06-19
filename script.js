import chalk from 'chalk';

const x = Math.random();
const y = Math.random();
const total = x + y;

console.log(chalk.yellow(`Сумма ${x.toFixed(4)} + ${y.toFixed(4)} = ${total.toFixed(4)}`));
