import { configureStore } from "@reduxjs/toolkit";

import notesReducer from "./features/notesSlice";
import todosReducer from "./features/todosSlice";
import themeReducer from "./features/themeSlice";
import sketchesReducer from "./features/sketchesSlice";
import tagsReducer from "./features/tagsSlice";

const store = configureStore({
    reducer: {
        notes: notesReducer,
        todos: todosReducer,
        theme: themeReducer,
        sketches: sketchesReducer,
        tags: tagsReducer
    }
});

export default store;