import { createSlice } from "@reduxjs/toolkit";

function loadTags() {
    try {
        const tags = JSON.parse(localStorage.getItem("tags") || "[]");
        return Array.isArray(tags) ? tags : [];
    } catch {
        return [];
    }
}

const tagsSlice = createSlice({
    name: "tags",

    initialState: {
        tags: loadTags()
    },

    reducers: {
        addTag: function (state, action) {
            const { name, color } = action.payload;

            const trimmedName = name.trim();

            if (!trimmedName) return;

            const alreadyExists = state.tags.some(
                (tag) => tag.name.toLowerCase() === trimmedName.toLowerCase()
            );

            if (alreadyExists) return;

            state.tags.push({
                id: crypto.randomUUID(),
                name: trimmedName,
                color: color || "#A8B4EB"
            });

            localStorage.setItem("tags", JSON.stringify(state.tags));
        },

        editTag: function (state, action) {
            const { id, name, color } = action.payload;

            const tag = state.tags.find((item) => item.id === id);

            if (!tag) return;

            const trimmedName = name.trim();

            if (!trimmedName) return;

            const duplicate = state.tags.some(
                (item) =>
                    item.id !== id &&
                    item.name.toLowerCase() === trimmedName.toLowerCase()
            );

            if (duplicate) return;

            tag.name = trimmedName;
            tag.color = color || tag.color;

            localStorage.setItem("tags", JSON.stringify(state.tags));
        },

        deleteTag: function (state, action) {
            state.tags = state.tags.filter(
                (tag) => tag.id !== action.payload
            );

            localStorage.setItem("tags", JSON.stringify(state.tags));
        }
    }
});

export const {
    addTag,
    editTag,
    deleteTag
} = tagsSlice.actions;

export default tagsSlice.reducer;