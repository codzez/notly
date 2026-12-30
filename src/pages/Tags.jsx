import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    Plus,
    Tag,
    Pencil,
    Trash2,
    X,
    Check,
    Tags as TagsIcon
} from "lucide-react";

import {
    addTag,
    editTag,
    deleteTag
} from "../store/features/tagsSlice";

import ConfirmDialog from "../components/ConfirmDialog";

const defaultColors = [
    "#A8B4EB",
    "#E07A5F",
    "#9BC4A8",
    "#D6A6D6",
    "#E6C27A",
    "#82B9C9",
    "#E89BAA",
    "#A5A5A5"
];

export default function Tags() {
    const dispatch = useDispatch();

    const tags = useSelector((state) => state.tags.tags);
    const notes = useSelector((state) => state.notes.notes);

    const [name, setName] = useState("");
    const [color, setColor] = useState(defaultColors[0]);
    const [editingId, setEditingId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    function resetForm() {
        setName("");
        setColor(defaultColors[0]);
        setEditingId(null);
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!name.trim()) return;

        if (editingId) {
            dispatch(editTag({
                id: editingId,
                name,
                color
            }));
        } else {
            dispatch(addTag({
                name,
                color
            }));
        }

        resetForm();
    }

    function handleEdit(tag) {
        setEditingId(tag.id);
        setName(tag.name);
        setColor(tag.color);
    }

    function handleDelete() {
        if (!deleteTarget) return;

        dispatch(deleteTag(deleteTarget.id));
        setDeleteTarget(null);
    }

    function getNoteCount(tagId) {
        return notes.filter((note) =>
            (note.tags || []).includes(tagId)
        ).length;
    }

    return (
        <div className="mx-auto w-full max-w-5xl p-5 sm:p-8">

            {/* Header */}
            <div className="mb-8">
                <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-accent)]">
                        <TagsIcon size={22} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-[var(--color-text)]">
                            Tags
                        </h1>

                        <p className="text-sm text-[var(--color-muted)]">
                            Organize your notes with custom tags.
                        </p>
                    </div>
                </div>
            </div>

            {/* Create / Edit Form */}
            <form
                onSubmit={handleSubmit}
                className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
                <h2 className="mb-4 text-base font-semibold text-[var(--color-text)]">
                    {editingId ? "Edit tag" : "Create a tag"}
                </h2>

                <div className="flex flex-col gap-4 sm:flex-row">
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter tag name..."
                        maxLength={30}
                        className="min-w-0 flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition focus:border-[var(--color-accent)]"
                    />

                    <button
                        type="submit"
                        disabled={!name.trim()}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {editingId ? <Check size={17} /> : <Plus size={17} />}
                        {editingId ? "Save changes" : "Create tag"}
                    </button>
                </div>

                {/* Color Picker */}
                <div className="mt-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                        Tag color
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        {defaultColors.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setColor(item)}
                                aria-label={`Choose ${item}`}
                                className={`flex h-9 w-9 items-center justify-center rounded-full transition ${color === item
                                        ? "ring-2 ring-[var(--color-text)] ring-offset-2 ring-offset-[var(--color-surface)]"
                                        : "hover:scale-110"
                                    }`}
                                style={{ backgroundColor: item }}
                            >
                                {color === item && (
                                    <Check size={17} className="text-white" />
                                )}
                            </button>
                        ))}

                        <label
                            title="Custom color"
                            className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-background)]"
                        >
                            <input
                                type="color"
                                value={color}
                                onChange={(event) => setColor(event.target.value)}
                                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                            />

                            <span
                                className="h-6 w-6 rounded-full border border-black/10"
                                style={{ backgroundColor: color }}
                            />
                        </label>
                    </div>
                </div>

                {/* Preview */}
                {name.trim() && (
                    <div className="mt-5 flex items-center gap-2">
                        <span className="text-xs text-[var(--color-muted)]">
                            Preview:
                        </span>

                        <span
                            className="rounded-full px-3 py-1 text-xs font-semibold"
                            style={{
                                backgroundColor: `${color}25`,
                                color
                            }}
                        >
                            {name}
                        </span>
                    </div>
                )}

                {editingId && (
                    <button
                        type="button"
                        onClick={resetForm}
                        className="mt-4 flex items-center gap-1 text-xs font-medium text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                    >
                        <X size={14} />
                        Cancel editing
                    </button>
                )}
            </form>

            {/* Tags List */}
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-[var(--color-text)]">
                        Your tags
                    </h2>

                    <span className="text-xs text-[var(--color-muted)]">
                        {tags.length} {tags.length === 1 ? "tag" : "tags"}
                    </span>
                </div>

                {tags.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-14 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-muted)]">
                            <Tag size={23} />
                        </div>

                        <h3 className="font-semibold text-[var(--color-text)]">
                            No tags yet
                        </h3>

                        <p className="mt-1 text-sm text-[var(--color-muted)]">
                            Create your first tag to organize your notes.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                        {tags.map((tag) => (
                            <div
                                key={tag.id}
                                className="flex min-w-0 items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                            >
                                <div
                                    className="h-3 w-3 shrink-0 rounded-full"
                                    style={{ backgroundColor: tag.color }}
                                />

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-[var(--color-text)]">
                                        {tag.name}
                                    </p>

                                    <p className="mt-1 text-xs text-[var(--color-muted)]">
                                        {getNoteCount(tag.id)} notes
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleEdit(tag)}
                                    aria-label={`Edit ${tag.name}`}
                                    className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-secondary)] hover:text-[var(--color-text)]"
                                >
                                    <Pencil size={16} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setDeleteTarget(tag)}
                                    aria-label={`Delete ${tag.name}`}
                                    className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-red-500/10 hover:text-red-500"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Delete Confirmation */}
            {deleteTarget && (
                <ConfirmDialog
                    title={`Delete "${deleteTarget.name}"?`}
                    description="This tag will be removed from your tag list. Notes using it will no longer have this tag."
                    confirmLabel="Delete tag"
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}
        </div>
    );
}