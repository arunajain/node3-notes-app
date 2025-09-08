 import { readNote } from "../notes.js"
 export default { 
  command: 'read',
  describe: 'Reading Notes',
  builder: {
    title: {
      describe: 'title',
      demandOption: true,
      type: 'string'
    }
  },
  handler(argv) {
    readNote(argv.title)
  }
};