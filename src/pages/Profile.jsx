import { UserRound, FileText, CalendarDays } from "lucide-react";
import useNotes from "../hooks/useNotes";

export default function Profile() {
    const { getNotes } = useNotes();
    const notes = getNotes();

    return (
        <main className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
            <header>
                <h1 className="font-serif text-3xl font-bold text-[var(--color-text)]">
                    Your Profile
                </h1>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                    A little overview of your notly workspace.
                </p>
            </header>

            <section className="flex flex-col items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center sm:flex-row sm:text-left">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-background)] text-[var(--color-accent)]">
                    <UserRound size={36} />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-[var(--color-text)]">
                        notly User
                    </h2>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                        Welcome to your personal notes workspace.
                    </p>
                </div>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-accent)]">
                        <FileText size={20} />
                    </div>

                    <p className="text-sm text-[var(--color-muted)]">Total notes</p>
                    <p className="mt-1 text-3xl font-bold text-[var(--color-text)]">
                        {notes.length}
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-accent)]">
                        <CalendarDays size={20} />
                    </div>

                    <p className="text-sm text-[var(--color-muted)]">Workspace</p>
                    <p className="mt-1 text-xl font-bold text-[var(--color-text)]">
                        Cozy Paper
                    </p>
                </div>
            </section>
        </main>
    );
}