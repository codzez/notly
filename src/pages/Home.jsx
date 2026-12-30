import { useState } from "react";
import { NotebookPen, FileText, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import useNotes from "../hooks/useNotes";
import SearchBar from "../components/SearchBar";
import NotesGrid from "../components/NotesGrid";
import EmptyState from "../components/EmptyState";

export default function Home() {
    const { getNotes } = useNotes();

    const tags = useSelector((state) => state.tags?.tags || []);

    const [search, setSearch] = useState("");
    const [searchMode, setSearchMode] = useState("content");
    const [selectedTags, setSelectedTags] = useState([]);

    const allNotes = getNotes();

    const filteredNotes = allNotes.filter((note) => {
        if (searchMode === "tag") {
            return selectedTags.length === 0 ||
                selectedTags.some((tagId) =>
                    (note.tags || []).includes(tagId)
                );
        }

        const content = `${note.title || ""} ${note.note || ""}`
            .replace(/<[^>]*>/g, " ")
            .toLowerCase();

        return content.includes(search.toLowerCase());
    });

    const recentNotes = filteredNotes.slice(0, 4);

    function clearFilters() {
        setSearch("");
        setSelectedTags([]);
    }

    const hasFilters = search || selectedTags.length > 0;

    return (
        <main className="min-h-screen bg-[var(--color-background)] px-5 py-8 sm:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Welcome */}
                <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm font-medium text-[var(--color-accent)]">
                            YOUR PERSONAL WORKSPACE
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
                            Good to see you!
                        </h1>

                        <p className="mt-2 text-sm text-[var(--color-muted)]">
                            A little space for all your thoughts and ideas.
                        </p>
                    </div>

                    <Link
                        to="/create"
                        className="flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
                    >
                        <Plus size={18} />
                        Create note
                    </Link>
                </section>

                {/* Stats */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-accent)]">
                            <FileText size={21} />
                        </div>

                        <div>
                            <p className="text-2xl font-bold text-[var(--color-text)]">
                                {allNotes.length}
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">
                                Total notes
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-accent)]">
                            <NotebookPen size={21} />
                        </div>

                        <div>
                            <p className="text-2xl font-bold text-[var(--color-text)]">
                                {recentNotes.length}
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">
                                Notes displayed
                            </p>
                        </div>
                    </div>
                </section>

                {/* Recent Notes */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[var(--color-text)]">
                            Your notes
                        </h2>

                        <p className="mt-1 text-sm text-[var(--color-muted)]">
                            Pick up where you left off.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="mb-5">
                        <SearchBar
                            value={search}
                            onChange={setSearch}
                            mode={searchMode}
                            onModeChange={setSearchMode}
                            tags={tags}
                            selectedTags={selectedTags}
                            onTagsChange={setSelectedTags}
                        />

                        <div className="mt-3 flex items-center justify-between">
                            <p className="text-xs text-[var(--color-muted)]">
                                Showing {recentNotes.length} of {filteredNotes.length} matching notes
                            </p>

                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="text-xs font-semibold text-[var(--color-accent)] hover:underline"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Results */}
                    {recentNotes.length > 0 ? (
                        <>
                            <NotesGrid notes={recentNotes} />

                            {filteredNotes.length > 4 && (
                                <div className="mt-6 flex justify-center">
                                    <Link
                                        to="/notes"
                                        className="flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] transition hover:opacity-80"
                                    >
                                        View all matching notes
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="py-12 text-center">
                            <EmptyState
                                title={
                                    searchMode === "tag"
                                        ? "No notes with these tags"
                                        : search
                                            ? "No notes found"
                                            : "Your space is waiting"
                                }
                                description={
                                    searchMode === "tag"
                                        ? "Try selecting different tags."
                                        : search
                                            ? "Try searching with a different keyword."
                                            : "Start capturing your thoughts by creating your first note."
                                }
                                actionLabel="Create a note"
                                actionPath="/create"
                            />

                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-4 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}