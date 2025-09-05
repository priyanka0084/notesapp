import {React} from 'react';
import './styles/App.css';
import { useState } from 'react';
import NoteForm from './NoteForm.jsx';
import NoteList from './NoteList.jsx';
export default function Notes() {
  const [notes, setNotes] = useState([]);
  const addNote = (note) => {
    setNotes([...notes, note]);
  }
  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  }
  return (
    <div>
      <h1>Notes App</h1>
      <NoteForm addNote={addNote} />
        <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}

