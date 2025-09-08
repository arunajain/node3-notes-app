import { addNote } from "../notes.js";
export default {
  command: 'add',
  describe: 'Adding Notes!',
  builder: {
    title: {
      describe: 'Notes Title',
      demandOption: true,
      type: 'string'
    },
    body: {
      describe: 'Notes Body',
      demandOption: true,
      type: 'string'
    }
  },
  handler(argv) {
    addNote(argv.title, argv.body);
  }
};