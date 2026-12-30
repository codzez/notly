import { ArrowLeft, NotebookPen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import NoteForm from "../components/NoteForm";
import useNote from "../hooks/useNote";

export default function CreateNote() {
    const { createNote } = useNote();
    const navigate = useNavigate();

    function handleCreate({
        title,
        note,
        color,
        headingColor,
        contentColor,
        tags
    }) {
        createNote(
            title,
            note,
            color,
            headingColor,
            contentColor,
            tags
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
                        <NotebookPen size={23} />
                    </div>

                    <p className="mb-2 text-xs font-semibold tracking-widest text-[var(--color-accent)]">
                        YOUR PERSONAL SPACE
                    </p>

                    <h1 className="text-3xl font-bold text-[var(--color-text)]">
                        Create a note
                    </h1>

                    <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Put your thoughts into words.
                    </p>
                </header>

                <NoteForm onSubmit={handleCreate} />

                <p className="mt-5 text-center text-xs text-[var(--color-muted)]">
                    Every thought deserves a place.
                </p>
            </div>
        </main>
    );
}