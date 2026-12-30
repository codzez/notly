import { X } from "lucide-react";

export default function Modal({ title, children, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-text)]/30 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="w-full max-w-lg rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 shadow-xl sm:p-6"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                    <h2 className="text-lg font-bold text-[var(--color-text)]">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-secondary)] hover:text-[var(--color-text)]"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Content */}
                <div>{children}</div>
            </div>
        </div>
    );
}