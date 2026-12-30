import { useState } from "react";
import { ArrowLeft, Pencil, FileText, Trash2, Pin } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import useNotes from "../hooks/useNotes";
import useNote from "../hooks/useNote";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import { sanitizeNoteHtml } from "../utils/richText";

function adjustColorForDarkTheme(color) {
    if (!color || !color.startsWith("#")) return "#343434";

    const hex = color.replace("#", "");

    if (hex.length !== 6) return "#343434";

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    const factor = 0.38;

    return `rgb(${Math.round(r * factor)}, ${Math.round(g * factor)}, ${Math.round(b * factor)})`;
}

export default function NoteDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { getNotes, toggleNotePin } = useNotes();
    const { deleteNote } = useNote();

    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const currentTheme = useSelector(
        (store) => store.theme.currentTheme
    );

    const isDark = currentTheme.startsWith("dark");

    const notes = getNotes();
    const note = notes.find((item) => item.id === id);

    function handleDelete() {
        deleteNote(id);
        navigate("/notes");
    }

    if (!note) {
        return (
            <main className="min-h-screen bg-[var(--color-background)] px-5 py-8 sm:px-8">
                <div className="mx-auto max-w-3xl">
                    <EmptyState
                        title="Note not found"
                        description="This note doesn't exist or may have been removed."
                        actionLabel="Back to notes"
                        actionPath="/notes"
                    />
                </div>
            </main>
        );
    }

    const noteColor = isDark
        ? adjustColorForDarkTheme(note.color || "#FFFFFF")
        : note.color || "#FFFFFF";

    const headingColor = note.headingColor || "#5C5040";
    const contentColor = note.contentColor || "#5C5040";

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

                <article
                    className="rounded-xl border border-[var(--color-border)] p-6 shadow-sm transition-colors sm:p-9"
                    style={{ backgroundColor: noteColor }}
                >
                    <div className="mb-7 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-text)]/10 pb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)]/70 text-[var(--color-accent)]">
                                <FileText size={21} />
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                                    Your note
                                </p>

                                <p className="mt-1 text-xs text-[var(--color-muted)]">
                                    notly collection
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => toggleNotePin(id)}
                                title={note.pinned ? "Unpin note" : "Pin note"}
                                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors duration-200 ${note.pinned
                                        ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white hover:opacity-80"
                                        : "border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-text)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
                                    }`}
                            >
                                <Pin
                                    size={15}
                                    className={note.pinned ? "fill-current" : ""}
                                />
                                {note.pinned ? "Unpin" : "Pin"}
                            </button>

                            <Link
                                to={`/notes/${id}/edit`}
                                className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-3 py-2 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
                            >
                                <Pencil size={15} />
                                Edit
                            </Link>

                            <button
                                type="button"
                                onClick={() => setShowDeleteDialog(true)}
                                className="flex items-center gap-2 rounded-lg border border-red-300 bg-[var(--color-surface)]/70 px-3 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
                            >
                                <Trash2 size={15} />
                                Delete
                            </button>
                        </div>
                    </div>

                    <h1
                        className="mb-6 break-words text-2xl font-bold leading-tight sm:text-3xl"
                        style={{ color: headingColor }}
                    >
                        {note.title}
                    </h1>

                    <div
                        className="break-words text-sm leading-8 sm:text-base [&_p]:mb-3 [&_div]:mb-1"
                        style={{ color: contentColor }}
                        dangerouslySetInnerHTML={{
                            __html: sanitizeNoteHtml(note.note)
                        }}
                    />
                </article>

                <p className="mt-6 text-center text-xs text-[var(--color-muted)]">
                    Made for your thoughts, with notly.
                </p>
            </div>

            {showDeleteDialog && (
                <ConfirmDialog
                    title="Delete this note?"
                    description={`Are you sure you want to delete "${note.title}"? This action cannot be undone.`}
                    confirmLabel="Delete note"
                    cancelLabel="Keep note"
                    onConfirm={handleDelete}
                    onCancel={() => setShowDeleteDialog(false)}
                />
            )}
        </main>
    );
}