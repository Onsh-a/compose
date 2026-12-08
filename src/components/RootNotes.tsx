type RootNotesProps = {
  notes: string[];
  root: string;
  onChange: (note: string) => void;
};

export default function RootNotes({ notes, root, onChange }: RootNotesProps) {
  return (
    <div className="select-root__items">
      {notes.map((note) => (
        <button
          key={note}
          className={`select-root__item ${note.toLowerCase() === root.toLowerCase() ? "active" : ""}`}
          onClick={() => onChange(note)}
        >
          {note.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
