import { useState } from "react";
import { FileText, Plus, Pin } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import useNotes from "../hooks/useNotes";
import SearchBar from "../components/SearchBar";
import NotesGrid from "../components/NotesGrid";

export default function Notes() {
    const { getNotes } = useNotes();

    const tags = useSelector((state) => state.tags?.tags || []);

    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState("all");
    const [searchMode, setSearchMode] = useState("content");
    const [selectedTags, setSelectedTags] = useState([]);

    const notes = getNotes();
    const pinnedNotes = notes.filter((note) => note.pinned);

    const displayedNotes = activeTab === "pinned"
        ? pinnedNotes
        : notes;

    const filteredNotes = displayedNotes.filter((note) => {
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

    function clearFilters() {
        setSearch("");
        setSelectedTags([]);
    }

    const hasFilters = search || selectedTags.length > 0;

    return (
        <main className="min-h-screen bg-[var(--color-background)] px-5 py-8 sm:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm font-semibold tracking-wider text-[var(--color-accent)]">
                            YOUR WORKSPACE
                        </p>

                        <h1 className="text-3xl font-bold text-[var(--color-text)]">
                            All Notes
                        </h1>

                        <p className="mt-2 text-sm text-[var(--color-muted)]">
                            All your thoughts, collected in one place.
                        </p>
                    </div>

                    <Link
                        to="/create"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white"
                    >
                        <Plus size={18} />
                        New Note
                    </Link>
                </section>

                {/* Tabs */}
                <section className="mb-6 flex gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab("all")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${activeTab === "all"
                                ? "bg-[var(--color-accent)] text-white"
                                : "bg-[var(--color-surface)] text-[var(--color-muted)]"
                            }`}
                    >
                        <FileText size={16} />
                        All ({notes.length})
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("pinned")}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${activeTab === "pinned"
                                ? "bg-[var(--color-accent)] text-white"
                                : "bg-[var(--color-surface)] text-[var(--color-muted)]"
                            }`}
                    >
                        <Pin size={16} />
                        Pinned ({pinnedNotes.length})
                    </button>
                </section>

                {/* Search */}
                <section className="mb-6">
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
                            Showing {filteredNotes.length} of {displayedNotes.length} notes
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
                </section>

                {/* Notes */}
                {filteredNotes.length > 0 ? (
                    <NotesGrid notes={filteredNotes} />
                ) : (
                    <div className="py-16 text-center">
                        <h2 className="text-lg font-bold text-[var(--color-text)]">
                            {searchMode === "tag"
                                ? "No notes with these tags"
                                : search
                                    ? "No notes found"
                                    : "No notes yet"}
                        </h2>

                        <p className="mt-2 text-sm text-[var(--color-muted)]">
                            Try changing your search or clearing your filters.
                        </p>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-4 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}