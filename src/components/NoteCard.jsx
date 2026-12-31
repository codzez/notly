import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Pin, Trash2, Pencil } from "lucide-react";
import { useSelector } from "react-redux";

import ConfirmDialog from "./ConfirmDialog";
import useNote from "../hooks/useNote";
import useNotes from "../hooks/useNotes";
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

export default function NoteCard({
    id,
    title,
    note,
    color = "#FFFFFF",
    headingColor = "#5C5040",
    contentColor = "#5C5040",
    pinned = false,
    tags: noteTags
}) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const navigate = useNavigate();
    const { deleteNote } = useNote();
    const { toggleNotePin } = useNotes();

    const currentTheme = useSelector(
        (store) => store.theme.currentTheme
    );

    const availableTags = useSelector(
        (store) => store.tags?.tags || []
    );

    const storedNote = useSelector((store) =>
        store.notes.notes.find((item) => item.id === id)
    );

    const tagIds = Array.isArray(noteTags)
        ? noteTags
        : storedNote?.tags || [];

    const displayedTags = availableTags.filter((tag) =>
        tagIds.includes(tag.id)
    );

    const isDark = currentTheme.startsWith("dark");

    const noteColor = isDark
        ? adjustColorForDarkTheme(color)
        : color;

    function handleDelete() {
        deleteNote(id);
        setShowDeleteDialog(false);
    }

    function handleEdit(event) {
        event.preventDefault();
        event.stopPropagation();
        navigate(`/notes/${id}`);
    }

    const actionButton =
        "flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] transition-colors duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white";

    return (
        <>
            <article
                className="group relative flex min-h-48 flex-col rounded-xl border border-[var(--color-border)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                style={{
                    backgroundColor: noteColor
                }}
            >
                {/* Actions */}
                <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => toggleNotePin(id)}
                        title={pinned ? "Unpin note" : "Pin note"}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${pinned
                                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                                : actionButton
                            }`}
                    >
                        <Pin
                            size={17}
                            className={pinned ? "fill-current" : ""}
                        />
                    </button>

                    <button
                        type="button"
                        onClick={handleEdit}
                        title="Edit note"
                        className={actionButton}
                    >
                        <Pencil size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={(event) => {
                            // Prevent the parent note link from opening.
                            event.preventDefault();
                            event.stopPropagation();
                            setShowDeleteDialog(true);
                        }}
                        title="Delete note"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] transition-colors hover:border-red-400 hover:bg-red-500 hover:text-white"
                    >
                        <Trash2 size={17} />
                    </button>
                </div>

                {/* Icon */}
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-surface)]/70 text-[var(--color-accent)]">
                    <FileText size={18} />
                </div>

                {/* Content */}
                <div className="flex-1">
                    <h2
                        className="mb-2 line-clamp-1 pr-32 text-base font-bold"
                        style={{ color: headingColor }}
                    >
                        {title}
                    </h2>

                    <div
                        className="line-clamp-4 break-words text-sm leading-5"
                        style={{ color: contentColor }}
                        dangerouslySetInnerHTML={{
                            __html: sanitizeNoteHtml(note)
                        }}
                    />
                </div>

                {/* Tags */}
                {displayedTags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {displayedTags.map((tag) => (
                            <span
                                key={tag.id}
                                className="inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                                style={{
                                    backgroundColor: `${tag.color}25`,
                                    color: tag.color
                                }}
                            >
                                <span
                                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: tag.color }}
                                />

                                <span className="truncate">
                                    {tag.name}
                                </span>
                            </span>
                        ))}
                    </div>
                )}

                {/* Bottom accent */}
                <div className="mt-4 h-1 w-8 rounded-full bg-[var(--color-accent)] opacity-50 transition-all group-hover:w-14 group-hover:opacity-100" />
            </article>

            {showDeleteDialog && (
                <ConfirmDialog
                    title="Delete this note?"
                    description={`Are you sure you want to delete "${title}"? This action cannot be undone.`}
                    confirmLabel="Delete note"
                    cancelLabel="Keep note"
                    onConfirm={handleDelete}
                    onCancel={() => setShowDeleteDialog(false)}
                />
            )}
        </>
    );
}