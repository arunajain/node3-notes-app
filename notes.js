import fs from "fs";
import chalk from "chalk";
import { title } from "process";

export const addNote = (title, body) => {
    const notes = loadNotes();
    const duplicateNote= notes.find((each) => each.title === title );
    
    if(!duplicateNote){
        notes.push({title: title, body, body});
        saveNote(notes);
    }
    else{
        console.log('Notes already taken!');
    }
}

const saveNote = (newNote) => {
    const dataJSON = JSON.stringify(newNote);
    fs.writeFileSync('notes.json', dataJSON);
    console.log('Notes Modified')
}

export const removeNote = title => {
    const notes = loadNotes();
    const newNote = notes.filter((each) => each.title !== title);
    if(notes.length > newNote.length){ 
        console.log(chalk.green.inverse('Notes Removed!'));
        saveNote(newNote);
    }
    else    
        console.log(chalk.red.inverse('No Notes Found!'))
    
}

export const listNote = () => {
    loadNotes().forEach(element => {console.log(chalk.blue.inverse(element.title))})
}

export const readNote = title => {
    const note = loadNotes().find(each => each.title === title);
    note ? console.log(chalk.blue.inverse(`title - ${note.title} & body - ${note.body}`)) : console.log(chalk.red.inverse("No notes found?"));
}

const loadNotes = () => {
    try {
        const dataJSON= fs.readFileSync('notes.json').toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        return [];
    }
}