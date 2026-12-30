
import { AlertCircle, RefreshCw, Home } from "lucide-react";

export default function Error() {
    return (
        <main className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-6">
            <div className="w-full max-w-md">

                <header className="mb-8 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">
                        notly.
                    </h1>
                    <span className="rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-medium text-[var(--color-text)]">
                        Error 500
                    </span>
                </header>

                <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center shadow-sm">

                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--color-background)]">
                        <AlertCircle size={38} className="text-[var(--color-accent)]" />
                    </div>

                    <h2 className="mb-3 text-2xl font-bold text-[var(--color-text)]">
                        Oops! Something went wrong.
                    </h2>

                    <p className="mb-8 text-sm leading-6 text-[var(--color-muted)]">
                        We couldn't load this page. Don't worry,
                        your notes are still important to us.
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--color-accent)] active:scale-[0.98]"
                    >
                        <RefreshCw size={18} />
                        Try again
                    </button>

                    <p className="mt-5 text-xs text-[var(--color-muted)]">
                        If the problem persists, try again later.
                    </p>
                </section>

                <footer className="mt-6 flex justify-center">
                    <p className="text-xs text-[var(--color-muted)]">
                        Made for your thoughts, with notly.
                    </p>
                </footer>

            </div>
        </main>
    );
}
