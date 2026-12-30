import { Search, Tags, X, Check } from "lucide-react";

export default function SearchBar({
    value,
    onChange,
    mode,
    onModeChange,
    tags = [],
    selectedTags = [],
    onTagsChange
}) {
    function toggleTag(tagId) {
        const updatedTags = selectedTags.includes(tagId)
            ? selectedTags.filter((id) => id !== tagId)
            : [...selectedTags, tagId];

        onTagsChange(updatedTags);
    }

    return (
        <div className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
            {/* Search modes */}
            <div className="mb-3 flex gap-2">
                <button
                    type="button"
                    onClick={() => onModeChange("content")}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${mode === "content"
                            ? "bg-[var(--color-accent)] text-white"
                            : "bg-[var(--color-background)] text-[var(--color-muted)]"
                        }`}
                >
                    <Search size={16} />
                    Content
                </button>

                <button
                    type="button"
                    onClick={() => onModeChange("tag")}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${mode === "tag"
                            ? "bg-[var(--color-accent)] text-white"
                            : "bg-[var(--color-background)] text-[var(--color-muted)]"
                        }`}
                >
                    <Tags size={16} />
                    Tags

                    {selectedTags.length > 0 && (
                        <span className="rounded-full bg-white/20 px-1.5 text-xs">
                            {selectedTags.length}
                        </span>
                    )}
                </button>
            </div>

            {/* Content search */}
            {mode === "content" ? (
                <div className="flex h-12 items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4">
                    <Search
                        size={18}
                        className="shrink-0 text-[var(--color-muted)]"
                    />

                    <input
                        type="text"
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                        placeholder="Search your notes..."
                        className="min-w-0 flex-1 bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-muted)]"
                    />

                    {value && (
                        <button
                            type="button"
                            onClick={() => onChange("")}
                            aria-label="Clear search"
                            className="text-[var(--color-muted)] hover:text-[var(--color-text)]"
                        >
                            <X size={17} />
                        </button>
                    )}
                </div>
            ) : (
                /* Tag selection */
                <div>
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs text-[var(--color-muted)]">
                            Select one or more tags
                        </p>

                        {selectedTags.length > 0 && (
                            <button
                                type="button"
                                onClick={() => onTagsChange([])}
                                className="text-xs font-semibold text-[var(--color-accent)] hover:underline"
                            >
                                Clear selection
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => {
                            const selected = selectedTags.includes(tag.id);

                            return (
                                <button
                                    key={tag.id}
                                    type="button"
                                    onClick={() => toggleTag(tag.id)}
                                    className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition"
                                    style={{
                                        borderColor: selected
                                            ? tag.color
                                            : "var(--color-border)",
                                        backgroundColor: selected
                                            ? `${tag.color}25`
                                            : "transparent",
                                        color: tag.color
                                    }}
                                >
                                    <span
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{
                                            backgroundColor: tag.color
                                        }}
                                    />

                                    {tag.name}

                                    {selected && <Check size={15} />}
                                </button>
                            );
                        })}

                        {tags.length === 0 && (
                            <p className="py-2 text-sm text-[var(--color-muted)]">
                                No tags available. Create one in the Tags page.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}