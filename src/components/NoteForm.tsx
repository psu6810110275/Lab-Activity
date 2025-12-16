import { useState } from 'react';

// 1. กำหนด Interface สำหรับ Props
interface NoteFormProps {
  onAdd: (text: string) => void;
}

// 2. รับ Props เข้ามาโดยระบุ Type
const NoteForm = ({ onAdd }: NoteFormProps) => {
  const [text, setText] = useState<string>('');

  // 3. จัดการ onSubmit (ระบุ Type เป็น React.FormEvent)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        type="text"
        placeholder="เขียนสิ่งที่ต้องทำ..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">เพิ่มโน้ต</button>
    </form>
  );
};

export default NoteForm ;