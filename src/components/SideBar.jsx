import {
    House,
    NotebookPen,
    Settings,
    Plus,
    X,
    ListTodo,
    PencilRuler,
    Tags
} from "lucide-react";

import { NavLink, Link } from "react-router-dom";

export default function Sidebar({ onClose }) {
    const navItems = [
        { name: "Overview", path: "/", icon: House },
        { name: "All Notes", path: "/notes", icon: NotebookPen },
        { name: "Tags", path: "/tags", icon: Tags },
        { name: "Todos", path: "/todos", icon: ListTodo },
        { name: "Sketches", path: "/sketches", icon: PencilRuler },
        { name: "Settings", path: "/settings", icon: Settings }
    ];

    return (
        <aside className="flex h-full min-h-screen w-64 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-background)] p-4">
            <div className="mb-8 flex items-center justify-between">
                <Link
                    to="/"
                    onClick={onClose}
                    className="text-2xl font-bold tracking-tight text-[var(--color-text)]"
                >
                    notly<span className="text-[var(--color-accent)]">.</span>
                </Link>

                <button
                    onClick={onClose}
                    aria-label="Close sidebar"
                    className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-secondary)] md:hidden"
                >
                    <X size={19} />
                </button>
            </div>

            <Link
                to="/create"
                onClick={onClose}
                className="mb-3 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-95 active:scale-[0.98]"
            >
                <Plus size={18} />
                Create a note
            </Link>

            <Link
                to="/sketches/create"
                onClick={onClose}
                className="mb-7 flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-secondary)] active:scale-[0.98]"
            >
                <PencilRuler size={18} />
                Create a sketch
            </Link>

            <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Workspace
            </div>

            <nav className="flex flex-col gap-1">
                {navItems.map(({ name, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                ? "bg-[var(--color-secondary)] text-[var(--color-text)]"
                                : "text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                            }`
                        }
                    >
                        <Icon size={18} />
                        {name}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="mb-1 text-sm font-semibold text-[var(--color-text)]">
                    A little reminder
                </p>

                <p className="text-xs leading-5 text-[var(--color-muted)]">
                    Every great idea starts with a single note.
                </p>
            </div>
        </aside>
    );
}