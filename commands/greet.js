export default {
  command: 'greet',
  describe: 'Greet a user',
  builder: {
    name: {
      describe: 'User name',
      demandOption: true,
      type: 'string'
    }
  },
  handler(argv) {
    console.log(`Hello, ${argv.name}!`);
  }
};