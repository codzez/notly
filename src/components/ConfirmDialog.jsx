import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-text)]/30 p-4 backdrop-blur-sm"
            onClick={onCancel}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                className="w-full max-w-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Icon and close */}
                <div className="mb-5 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-accent)]">
                        <AlertTriangle size={21} />
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        aria-label="Close dialog"
                        className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-background)]"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Content */}
                <h2 className="mb-2 text-lg font-bold text-[var(--color-text)]">
                    {title}
                </h2>

                <p className="mb-6 text-sm leading-6 text-[var(--color-muted)]">
                    {description}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-background)]"
                    >
                        {cancelLabel}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="flex-1 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent)] active:scale-[0.98]"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}