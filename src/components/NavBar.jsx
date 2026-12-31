import { Link, useLocation } from "react-router-dom";
import { Plus, NotebookPen, Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
    const location = useLocation();

    return (
        <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-md">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
                <Link to="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white shadow-sm">
                        <NotebookPen size={21} />
                    </div>

                    <span className="text-xl font-bold tracking-tight text-[var(--color-text)]">
                        notly<span className="text-[var(--color-accent)]">.</span>
                    </span>
                </Link>

                <div className="flex items-center gap-3">
                    <Link
                        to="/create"
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${location.pathname === "/create"
                                ? "bg-[var(--color-accent)] text-white"
                                : "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent)]"
                            }`}
                    >
                        <Plus size={17} />
                        <span className="hidden sm:inline">New note</span>
                    </Link>

                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition hover:bg-[var(--color-secondary)] lg:hidden"
                    >
                        <Menu size={20} />
                    </button>
                </div>
            </nav>
        </header>
    );
}