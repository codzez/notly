import { FileQuestion, ArrowLeft, House } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <main className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-6">
            <div className="w-full max-w-md text-center">

                {/* Brand */}
                <header className="mb-10">
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">
                        notly.
                    </h1>
                </header>

                {/* Icon */}
                <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
                    <FileQuestion
                        size={44}
                        strokeWidth={1.5}
                        className="text-[var(--color-accent)]"
                    />
                </div>

                {/* Content */}
                <p className="mb-2 text-sm font-semibold tracking-widest text-[var(--color-accent)]">
                    ERROR 404
                </p>

                <h2 className="mb-3 text-3xl font-bold text-[var(--color-text)]">
                    Lost your page?
                </h2>

                <p className="mb-8 text-sm leading-6 text-[var(--color-muted)]">
                    Looks like this page wandered off. It might have been
                    moved, deleted, or never existed.
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                        onClick={() => navigate("/")}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--color-accent)] active:scale-[0.98]"
                    >
                        <House size={18} />
                        Back to home
                    </button>

                    <button
                        onClick={() => navigate(-1)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-background)] active:scale-[0.98]"
                    >
                        <ArrowLeft size={18} />
                        Go back
                    </button>
                </div>

                {/* Footer */}
                <p className="mt-10 text-xs text-[var(--color-muted)]">
                    Made for your thoughts, with notly.
                </p>
            </div>
        </main>
    );
}