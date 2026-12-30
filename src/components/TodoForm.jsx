
import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

const colors = [
    "#FFFFFF",
    "#FCE8E6",
    "#FDECC8",
    "#E2F0CB",
    "#DDEBF7",
    "#E8DFF5",
    "#F5DDEB"
];

export default function TodoForm({
    initialData = null,
    onSubmit,
    onCancel
}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("#FFFFFF");

    const isEditing = Boolean(initialData);

    useEffect(() => {
        setTitle(initialData?.title || "");
        setDescription(initialData?.description || "");
        setColor(initialData?.color || "#FFFFFF");
    }, [initialData]);

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            color
        });

        setTitle("");
        setDescription("");
        setColor("#FFFFFF");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm"
        >
            <div className="flex items-center justify-between">
                <h2 className="font-semibold text-[var(--color-text)]">
                    {isEditing ? "Edit Todo" : "Create a Todo"}
                </h2>

                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        aria-label="Close form"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-muted)] transition hover:bg-[var(--color-background)]"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-[var(--color-text)]">
                    Task title
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="What needs to be done?"
                    required
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-[var(--color-text)]">
                    Description
                </label>

                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Add some details..."
                    rows={3}
                    className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
                />
            </div>

            {/* Color picker */}
            <div>
                <label className="mb-3 block text-sm font-medium text-[var(--color-text)]">
                    Todo color
                </label>

                <div className="flex flex-wrap gap-3">
                    {colors.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setColor(item)}
                            aria-label={`Select color ${item}`}
                            aria-pressed={color === item}
                            className={`h-8 w-8 rounded-full border border-[var(--color-border)] transition ${color === item
                                    ? "ring-2 ring-[var(--color-accent)] ring-offset-2"
                                    : "hover:scale-110"
                                }`}
                            style={{ backgroundColor: item }}
                        />
                    ))}
                </div>
            </div>

            <div className="flex justify-end gap-2">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-background)]"
                    >
                        Cancel
                    </button>
                )}

                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isEditing ? <Save size={16} /> : <Plus size={16} />}
                    {isEditing ? "Save Changes" : "Add Todo"}
                </button>
            </div>
        </form>
    );
}
