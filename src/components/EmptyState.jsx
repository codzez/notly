import { NotebookPen, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyState({
    title = "Nothing here yet",
    description = "Your ideas deserve a place. Start writing your first note!",
    actionLabel = "Create a note",
    actionPath = "/create"
}) {
    return (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-background)] px-6 py-10 text-center">

            {/* Icon */}
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-secondary)] text-[var(--color-accent)]">
                <NotebookPen size={28} strokeWidth={1.6} />
            </div>

            {/* Content */}
            <h2 className="mb-2 text-xl font-bold text-[var(--color-text)]">
                {title}
            </h2>

            <p className="mb-6 max-w-xs text-sm leading-6 text-[var(--color-muted)]">
                {description}
            </p>

            {/* Action */}
            <Link
                to={actionPath}
                className="flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent)] active:scale-[0.98]"
            >
                <Plus size={17} />
                {actionLabel}
            </Link>
        </div>
    );
}