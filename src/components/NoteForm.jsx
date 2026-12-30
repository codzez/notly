import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
    NotebookPen,
    Save,
    Bold,
    Italic,
    Underline,
    Tags,
    X,
    ChevronDown
} from "lucide-react";

import { sanitizeNoteHtml, hasNoteContent } from "../utils/richText";

const colors = [
    { name: "White", value: "#FFFFFF" },
    { name: "Cream", value: "#F5F0E6" },
    { name: "Yellow", value: "#FFF3C4" },
    { name: "Peach", value: "#FCE1D6" },
    { name: "Pink", value: "#F8DCE8" },
    { name: "Lavender", value: "#E9E2FA" },
    { name: "Blue", value: "#DDEBF7" },
    { name: "Green", value: "#DFEEDB" }
];

const textColors = [
    { name: "Default", value: "#5C5040" },
    { name: "Black", value: "#171717" },
    { name: "White", value: "#FFFFFF" },
    { name: "Red", value: "#DC2626" },
    { name: "Orange", value: "#EA580C" },
    { name: "Yellow", value: "#CA8A04" },
    { name: "Green", value: "#16A34A" },
    { name: "Blue", value: "#2563EB" },
    { name: "Purple", value: "#9333EA" },
    { name: "Pink", value: "#DB2777" }
];

function adjustColorForDarkTheme(color) {
    if (!color || !color.startsWith("#")) return "#343434";

    const hex = color.replace("#", "");

    if (hex.length !== 6) return "#343434";

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return `rgb(${Math.round(r * 0.38)}, ${Math.round(g * 0.38)}, ${Math.round(b * 0.38)})`;
}

export default function NoteForm({
    onSubmit,
    initialTitle = "",
    initialNote = "",
    initialColor = "#FFFFFF",
    initialHeadingColor = "#5C5040",
    initialContentColor = "#5C5040",
    initialTags = [],
    submitLabel = "Save note"
}) {
    const editorRef = useRef(null);

    const currentTheme = useSelector(
        (store) => store.theme.currentTheme
    );

    const availableTags = useSelector(
        (store) => store.tags?.tags || []
    );

    const isDark = currentTheme.startsWith("dark");

    const [title, setTitle] = useState(initialTitle);
    const [note, setNote] = useState(initialNote);
    const [color, setColor] = useState(initialColor);
    const [headingColor, setHeadingColor] = useState(initialHeadingColor);
    const [contentColor, setContentColor] = useState(initialContentColor);
    const [selectedTags, setSelectedTags] = useState(initialTags);
    const [tagMenuOpen, setTagMenuOpen] = useState(false);

    const [activeFormats, setActiveFormats] = useState({
        bold: false,
        italic: false,
        underline: false
    });

    const previewColor = isDark
        ? adjustColorForDarkTheme(color)
        : color;

    function updateFormats() {
        setActiveFormats({
            bold: document.queryCommandState("bold"),
            italic: document.queryCommandState("italic"),
            underline: document.queryCommandState("underline")
        });
    }

    function formatText(format) {
        editorRef.current?.focus();

        document.execCommand(format, false, null);

        setNote(editorRef.current?.innerHTML || "");
        updateFormats();
    }

    function toggleTag(tagId) {
        setSelectedTags((previous) =>
            previous.includes(tagId)
                ? previous.filter((id) => id !== tagId)
                : [...previous, tagId]
        );
    }

    function handleSubmit(event) {
        event.preventDefault();

        const formattedNote = sanitizeNoteHtml(
            editorRef.current?.innerHTML || ""
        );

        if (!title.trim() || !hasNoteContent(formattedNote)) {
            return;
        }

        onSubmit({
            title: title.trim(),
            note: formattedNote,
            color,
            headingColor,
            contentColor,
            tags: selectedTags
        });
    }

    const toolbarButtons = [
        { name: "bold", label: "Bold", icon: Bold },
        { name: "italic", label: "Italic", icon: Italic },
        { name: "underline", label: "Underline", icon: Underline }
    ];

    const colorPickers = [
        {
            label: "Note",
            value: color,
            change: setColor,
            options: colors
        },
        {
            label: "Heading",
            value: headingColor,
            change: setHeadingColor,
            options: textColors
        },
        {
            label: "Content",
            value: contentColor,
            change: setContentColor,
            options: textColors
        }
    ];

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-6"
        >
            <div className="mb-6 flex items-center gap-3 border-b border-[var(--color-border)] pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-background)] text-[var(--color-accent)]">
                    <NotebookPen size={20} />
                </div>

                <div>
                    <h2 className="font-bold text-[var(--color-text)]">
                        Create a note
                    </h2>

                    <p className="text-xs text-[var(--color-muted)]">
                        Capture what's on your mind.
                    </p>
                </div>
            </div>

            {/* Title */}
            <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-[var(--color-text)]">
                    Title
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Give your note a title..."
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10"
                    style={{ color: headingColor }}
                    required
                />
            </div>

            {/* Tags */}
            <div className="mb-5">
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]">
                    <Tags size={16} />
                    Tags
                </label>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setTagMenuOpen((previous) => !previous)}
                        className="flex w-full items-center justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
                    >
                        <span>
                            {selectedTags.length > 0
                                ? `${selectedTags.length} tags selected`
                                : "Select tags..."}
                        </span>

                        <ChevronDown
                            size={17}
                            className={`transition ${tagMenuOpen ? "rotate-180" : ""}`}
                        />
                    </button>

                    {tagMenuOpen && (
                        <div className="absolute z-20 mt-2 max-h-52 w-full overflow-y-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-lg">
                            {availableTags.length > 0 ? (
                                availableTags.map((tag) => {
                                    const selected = selectedTags.includes(tag.id);

                                    return (
                                        <button
                                            key={tag.id}
                                            type="button"
                                            onClick={() => toggleTag(tag.id)}
                                            className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm transition ${selected
                                                    ? "bg-[var(--color-secondary)]"
                                                    : "hover:bg-[var(--color-background)]"
                                                }`}
                                        >
                                            <span className="flex items-center gap-2 text-[var(--color-text)]">
                                                <span
                                                    className="h-3 w-3 rounded-full"
                                                    style={{
                                                        backgroundColor: tag.color
                                                    }}
                                                />
                                                {tag.name}
                                            </span>

                                            {selected && (
                                                <span className="text-xs font-semibold text-[var(--color-accent)]">
                                                    Selected
                                                </span>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <p className="px-3 py-4 text-center text-xs text-[var(--color-muted)]">
                                    No tags created yet.
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {selectedTags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {selectedTags.map((tagId) => {
                            const tag = availableTags.find(
                                (item) => item.id === tagId
                            );

                            if (!tag) return null;

                            return (
                                <span
                                    key={tag.id}
                                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
                                    style={{
                                        backgroundColor: tag.color,
                                        color: "#27211D"
                                    }}
                                >
                                    {tag.name}

                                    <button
                                        type="button"
                                        onClick={() => toggleTag(tag.id)}
                                        aria-label={`Remove ${tag.name}`}
                                    >
                                        <X size={13} />
                                    </button>
                                </span>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Note editor */}
            <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-[var(--color-text)]">
                    Your thoughts
                </label>

                <div className="flex items-center gap-1 rounded-t-lg border border-[var(--color-border)] bg-[var(--color-background)] p-2">
                    {toolbarButtons.map((button) => {
                        const Icon = button.icon;

                        return (
                            <button
                                key={button.name}
                                type="button"
                                title={button.label}
                                aria-label={button.label}
                                aria-pressed={activeFormats[button.name]}
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => formatText(button.name)}
                                className={`flex h-9 w-9 items-center justify-center rounded-md transition ${activeFormats[button.name]
                                        ? "bg-[var(--color-accent)] text-white"
                                        : "text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                                    }`}
                            >
                                <Icon size={17} />
                            </button>
                        );
                    })}
                </div>

                <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    role="textbox"
                    aria-label="Your note"
                    aria-multiline="true"
                    data-placeholder="Start writing..."
                    onInput={(event) => setNote(event.currentTarget.innerHTML)}
                    onMouseUp={updateFormats}
                    onKeyUp={updateFormats}
                    onBlur={() => {
                        setNote(editorRef.current?.innerHTML || "");
                    }}
                    onPaste={(event) => {
                        event.preventDefault();

                        const text = event.clipboardData.getData("text/plain");

                        document.execCommand("insertText", false, text);

                        setNote(editorRef.current?.innerHTML || "");
                    }}
                    dangerouslySetInnerHTML={{
                        __html: sanitizeNoteHtml(initialNote)
                    }}
                    className="min-h-[220px] w-full rounded-b-lg border border-t-0 border-[var(--color-border)] px-4 py-3 text-sm leading-7 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10 empty:before:pointer-events-none empty:before:text-[var(--color-muted)] empty:before:content-[attr(data-placeholder)]"
                    style={{
                        backgroundColor: previewColor,
                        color: contentColor
                    }}
                />
            </div>

            {/* Color pickers */}
            <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                {colorPickers.map((picker) => (
                    <div key={picker.label} className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[var(--color-text)]">
                            {picker.label}
                        </span>

                        <div className="flex flex-wrap items-center gap-1.5">
                            {picker.options.map((item) => {
                                const displayColor =
                                    isDark && picker.label === "Note"
                                        ? adjustColorForDarkTheme(item.value)
                                        : item.value;

                                return (
                                    <button
                                        key={item.value}
                                        type="button"
                                        title={item.name}
                                        aria-label={`${item.name} ${picker.label} color`}
                                        aria-pressed={picker.value === item.value}
                                        onClick={() => picker.change(item.value)}
                                        className={`h-5 w-5 rounded-full border transition hover:scale-125 ${picker.value === item.value
                                                ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/30"
                                                : "border-[var(--color-border)]"
                                            }`}
                                        style={{ backgroundColor: displayColor }}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Submit */}
            <div className="flex justify-end">
                <button
                    type="submit"
                    className="flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
                >
                    <Save size={17} />
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}