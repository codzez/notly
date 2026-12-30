
import { Check, Pencil, Trash2 } from "lucide-react";

export default function TodoCard({
    todo,
    onToggle,
    onEdit,
    onDelete
}) {
    return (
        <article
            style={{ backgroundColor: todo.color || "#FFFFFF" }}
            className={`flex items-start gap-3 rounded-xl border border-[var(--color-border)] p-4 shadow-sm transition ${todo.completed ? "opacity-75" : ""
                }`}
        >
            <button
                type="button"
                onClick={() => onToggle(todo.id)}
                aria-label={
                    todo.completed
                        ? "Mark as active"
                        : "Mark as completed"
                }
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${todo.completed
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-transparent hover:border-[var(--color-accent)]"
                    }`}
            >
                <Check size={15} strokeWidth={3} />
            </button>

            <div className="min-w-0 flex-1">
                <h3
                    className={`break-words font-semibold text-[var(--color-text)] ${todo.completed
                        ? "text-[var(--color-muted)] line-through"
                        : ""
                        }`}
                >
                    {todo.title}
                </h3>

                {todo.description && (
                    <p
                        className={`mt-1 whitespace-pre-wrap break-words text-sm ${todo.completed
                            ? "text-[var(--color-muted)]"
                            : "text-[var(--color-muted)]"
                            }`}
                    >
                        {todo.description}
                    </p>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <button
                    type="button"
                    onClick={() => onEdit(todo)}
                    aria-label="Edit todo"
                    title="Edit todo"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-muted)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-text)]"
                >
                    <Pencil size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(todo)}
                    aria-label="Delete todo"
                    title="Delete todo"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-muted)] transition hover:bg-red-50 hover:text-red-500"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </article>
    );
}
