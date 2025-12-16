import { useState } from 'react';
import './App.css';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
// 1. Import Note interface
import type { Note } from './types';

function App() {
  // 2. ประกาศ State แบบกำหนด Type (Note[])
  const [notes, setNotes] = useState<Note[]>([]);

  // 3. ฟังก์ชัน addNote (รับ text เป็น string ตามโจทย์)
  const addNote = (text: string) => {
    const newNote: Note = {
      id: Date.now(),
      text: text,
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app-container">
      <h1>📌 Sticky Notes</h1>
      {/* ส่งฟังก์ชัน addNote ลงไป */}
      <NoteForm onAdd={addNote} />
      
      <hr style={{ margin: '2rem 0', opacity: 0.5 }} />
      
      {/* ส่งข้อมูล notes ลงไป */}
      <NoteList notes={notes} onDelete={deleteNote} />
    </div>
  );
}

export default App;