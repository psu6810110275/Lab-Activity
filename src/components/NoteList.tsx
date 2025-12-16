import type { Note } from '../types';

// 1. กำหนด Props: รับ notes เป็น array ของ Note
interface NoteListProps {
  notes: Note[];
  onDelete: (id: number) => void; // (แถม) คงไว้เพื่อให้ลบได้
}

const NoteList = ({ notes, onDelete }: NoteListProps) => {
  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <p>{note.text}</p>
          <button 
            className="delete-btn"
            onClick={() => onDelete(note.id)}
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;