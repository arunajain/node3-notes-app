 import { removeNote } from "../notes.js"
 export default { 
  command: 'remove',
  describe: 'Removing Notes',
  builder: {
    title: {
      describe: 'title',
      demandOption: true,
      type: 'string'
    }
  },
  handler(argv) {
    removeNote(argv.title)
  }
};