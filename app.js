import chalk from 'chalk';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

// Import command modules
import greetCommand from './commands/greet.js';
import addNotes from './commands/add.js';
import removeNotes from './commands/remove.js';
import listNotes from './commands/list.js';
import readNotes from './commands/read.js';

yargs(hideBin(process.argv))
  .command(greetCommand)
  .command(addNotes)
  .command(removeNotes)
  .command(listNotes)
  .command(readNotes)
  .demandCommand()
  .strict()
  .help()
  .argv;