 import { listNote } from "../notes.js"
 export default { 
  command: 'list',
  describe: 'Listing Notes',
  handler(argv) {
    listNote(argv.title)
  }
};