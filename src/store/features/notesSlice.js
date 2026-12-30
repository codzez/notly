import { createSlice } from "@reduxjs/toolkit";

function loadNotes() {
    try {
        const notes = JSON.parse(localStorage.getItem("notes") || "[]");

        return Array.isArray(notes)
            ? notes.map((note) => ({
                ...note,
                color: note.color || "#FFFFFF",
                headingColor: note.headingColor || "#5C5040",
                contentColor: note.contentColor || "#5C5040",
                pinned: note.pinned || false,
                tags: Array.isArray(note.tags) ? note.tags : []
            }))
            : [];
    } catch {
        return [];
    }
}

const notesSlice = createSlice({
    name: "notes",

    initialState: {
        notes: loadNotes()
    },

    reducers: {
        addNote: function (state, action) {
            state.notes.push({
                id: crypto.randomUUID(),
                title: action.payload.title,
                note: action.payload.note,
                color: action.payload.color || "#FFFFFF",
                headingColor: action.payload.headingColor || "#5C5040",
                contentColor: action.payload.contentColor || "#5C5040",
                pinned: false,
                tags: action.payload.tags || []
            });

            localStorage.setItem("notes", JSON.stringify(state.notes));
        },

        editNote: function (state, action) {
            const {
                id,
                title,
                note,
                color,
                headingColor,
                contentColor,
                tags
            } = action.payload;

            const existingNote = state.notes.find(
                (item) => item.id === id
            );

            if (existingNote) {
                existingNote.title = title;
                existingNote.note = note;
                existingNote.color = color || existingNote.color || "#FFFFFF";
                existingNote.headingColor = headingColor || existingNote.headingColor || "#5C5040";
                existingNote.contentColor = contentColor || existingNote.contentColor || "#5C5040";

                if (tags !== undefined) {
                    existingNote.tags = tags;
                }
            }

            localStorage.setItem("notes", JSON.stringify(state.notes));
        },

        deleteNote: function (state, action) {
            state.notes = state.notes.filter(
                (item) => item.id !== action.payload
            );

            localStorage.setItem("notes", JSON.stringify(state.notes));
        },

        togglePin: function (state, action) {
            const note = state.notes.find(
                (item) => item.id === action.payload
            );

            if (note) {
                note.pinned = !note.pinned;
            }

            localStorage.setItem("notes", JSON.stringify(state.notes));
        }
    }
});

export const {
    addNote,
    editNote,
    deleteNote,
    togglePin
} = notesSlice.actions;

export default notesSlice.reducer;