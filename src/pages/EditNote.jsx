import { ArrowLeft, Pencil } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import NoteForm from "../components/NoteForm";
import useNotes from "../hooks/useNotes";
import { editNote } from "../store/features/notesSlice";

export default function EditNote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { getNotes } = useNotes();
    const notes = getNotes();

    const note = notes.find((item) => item.id === id);

    if (!note) {
        return (
            <main className="min-h-screen bg-[var(--color-background)] p-6">
                <div className="mx-auto max-w-2xl rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
                    <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">
                        Note not found
                    </h1>

                    <Link
                        to="/notes"
                        className="text-sm font-semibold text-[var(--color-accent)]"
                    >
                        Back to notes
                    </Link>
                </div>
            </main>
        );
    }

    function handleEdit({
        title,
        note: content,
        color,
        headingColor,
        contentColor,
        tags
    }) {
        dispatch(
            editNote({
                id,
                title,
                note: content,
                color,
                headingColor,
                contentColor,
                tags
            })
        );

        navigate("/notes");
    }

    return (
        <main className="min-h-screen bg-[var(--color-background)] px-5 py-8 sm:px-8">
            <div className="mx-auto max-w-3xl">
                <Link
                    to="/notes"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
                >
                    <ArrowLeft size={17} />
                    Back to notes
                </Link>

                <header className="mb-7">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-accent)]">
                        <Pencil size={22} />
                    </div>

                    <p className="mb-2 text-xs font-semibold tracking-widest text-[var(--color-accent)]">
                        MAKE IT BETTER
                    </p>

                    <h1 className="text-3xl font-bold text-[var(--color-text)]">
                        Edit your note
                    </h1>

                    <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Update your thoughts whenever you like.
                    </p>
                </header>

                <NoteForm
                    key={note.id}
                    initialTitle={note.title}
                    initialNote={note.note}
                    initialColor={note.color || "#FFFFFF"}
                    initialHeadingColor={note.headingColor || "#5C5040"}
                    initialContentColor={note.contentColor || "#5C5040"}
                    initialTags={note.tags || []}
                    submitLabel="Save changes"
                    onSubmit={handleEdit}
                />
            </div>
        </main>
    );
}