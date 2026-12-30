
import { NotebookPen } from "lucide-react";

export default function Loading() {
    return (
        <main className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-6">
            <div className="w-full max-w-sm text-center">

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-sm">
                    <NotebookPen
                        size={34}
                        className="text-[var(--color-accent)] animate-pulse"
                    />
                </div>

                <h1 className="text-2xl font-bold text-[var(--color-text)] mb-2">
                    notly.
                </h1>

                <p className="text-sm text-[var(--color-muted)] mb-7">
                    Getting your thoughts ready...
                </p>

                <div className="mx-auto h-1.5 w-40 overflow-hidden rounded-full bg-[var(--color-secondary)]">
                    <div className="h-full w-1/2 rounded-full bg-[var(--color-accent)] animate-loading" />
                </div>

                <p className="mt-5 text-xs text-[var(--color-muted)]">
                    A little patience, please.
                </p>

            </div>
        </main>
    );
}
