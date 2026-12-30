import { Link } from "react-router-dom";
import NoteCard from "./NoteCard";

export default function NotesGrid({ notes }) {
    if (!notes || notes.length === 0) {
        return <p>No notes yet.</p>;
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {notes.map((note) => (
                <Link
                    key={note.id}
                    to={`/notes/${note.id}`}
                    className="block"
                >
                    <NoteCard
                        id={note.id}
                        title={note.title}
                        note={note.note}
                        color={note.color}
                        headingColor={note.headingColor}
                        contentColor={note.contentColor}
                        pinned={note.pinned}
                    />
                </Link>
            ))}
        </div>
    );
}