import { useState, useEffect } from 'react';
import './App.css';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import type { Note } from './types';

function App() {
  // 1. แก้ไขตรงนี้: โหลดข้อมูลทันทีที่สร้าง State (Lazy Initialization)
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('sticky-notes-data');
    if (saved) {
      return JSON.parse(saved);
    }
    return []; // ถ้าไม่มีข้อมูล ให้เริ่มด้วยอาเรย์ว่าง
  });

  // 2. ลบ useEffect ตัว Load ทิ้งไปเลย (เพราะเราโหลดข้างบนแล้ว)
  // useEffect(() => { ...load... }, []) <-- ลบทิ้ง

  // 3. เหลือไว้แค่ useEffect ตัว Save (ทำงานเมื่อ notes เปลี่ยนแปลง)
  useEffect(() => {
    localStorage.setItem('sticky-notes-data', JSON.stringify(notes));
  }, [notes]);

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
      <NoteForm onAdd={addNote} />
      <hr style={{ margin: '2rem 0', opacity: 0.5 }} />
      <NoteList notes={notes} onDelete={deleteNote} />
    </div>
  );
}

export default App;