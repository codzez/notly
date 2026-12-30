import { createSlice } from "@reduxjs/toolkit";

const loadSketches = () => {
    try {
        return JSON.parse(localStorage.getItem("notly-sketches")) || [];
    } catch {
        return [];
    }
};

const sketchesSlice = createSlice({
    name: "sketches",
    initialState: {
        sketches: loadSketches()
    },
    reducers: {
        addSketch: (state, action) => {
            state.sketches.push(action.payload);
            localStorage.setItem(
                "notly-sketches",
                JSON.stringify(state.sketches)
            );
        },

        updateSketch: (state, action) => {
            const index = state.sketches.findIndex(
                (sketch) => sketch.id === action.payload.id
            );

            if (index !== -1) {
                state.sketches[index] = {
                    ...state.sketches[index],
                    ...action.payload
                };
            }

            localStorage.setItem(
                "notly-sketches",
                JSON.stringify(state.sketches)
            );
        },

        deleteSketch: (state, action) => {
            state.sketches = state.sketches.filter(
                (sketch) => sketch.id !== action.payload
            );

            localStorage.setItem(
                "notly-sketches",
                JSON.stringify(state.sketches)
            );
        }
    }
});

export const {
    addSketch,
    updateSketch,
    deleteSketch
} = sketchesSlice.actions;

export default sketchesSlice.reducer;