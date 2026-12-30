import { createSlice } from "@reduxjs/toolkit";

export const themePresets = {
    // LIGHT THEMES

    cozy: {
        name: "Cozy Paper",
        mode: "light",
        colors: {
            background: "#F5F0E6",
            surface: "#FFFFFF",
            secondary: "#E9DFCE",
            text: "#5C5040",
            muted: "#958777",
            accent: "#E07A5F",
            border: "#E5DCCB"
        }
    },

    lavender: {
        name: "Soft Lavender",
        mode: "light",
        colors: {
            background: "#F2EFF8",
            surface: "#FFFFFF",
            secondary: "#E5DDF1",
            text: "#514663",
            muted: "#9285A5",
            accent: "#9673C8",
            border: "#DDD3EB"
        }
    },

    ocean: {
        name: "Ocean Breeze",
        mode: "light",
        colors: {
            background: "#EAF3F6",
            surface: "#FFFFFF",
            secondary: "#D7E8ED",
            text: "#36535E",
            muted: "#78939D",
            accent: "#4C9BAF",
            border: "#D1E2E7"
        }
    },

    forest: {
        name: "Sage Forest",
        mode: "light",
        colors: {
            background: "#EFF2E9",
            surface: "#FFFFFF",
            secondary: "#DFE7D5",
            text: "#465440",
            muted: "#89947F",
            accent: "#789568",
            border: "#D9E1CF"
        }
    },

    rose: {
        name: "Rose Garden",
        mode: "light",
        colors: {
            background: "#F8EEF0",
            surface: "#FFFFFF",
            secondary: "#F0DDE2",
            text: "#624650",
            muted: "#A08791",
            accent: "#D47F98",
            border: "#EBD7DE"
        }
    },

    // DARK THEMES

    darkCozy: {
        name: "Midnight Cocoa",
        mode: "dark",
        colors: {
            background: "#211F1B",
            surface: "#2D2924",
            secondary: "#40382F",
            text: "#F1E6D6",
            muted: "#B0A18F",
            accent: "#E08A70",
            border: "#484036"
        }
    },

    darkLavender: {
        name: "Dark Lavender",
        mode: "dark",
        colors: {
            background: "#211D2B",
            surface: "#2E283B",
            secondary: "#40364F",
            text: "#EEE5FA",
            muted: "#B1A2C5",
            accent: "#B18AE8",
            border: "#49405A"
        }
    },

    darkOcean: {
        name: "Deep Ocean",
        mode: "dark",
        colors: {
            background: "#18262D",
            surface: "#22343D",
            secondary: "#304A55",
            text: "#E1F0F3",
            muted: "#9AB5BE",
            accent: "#61B9CF",
            border: "#3A525D"
        }
    },

    darkForest: {
        name: "Dark Forest",
        mode: "dark",
        colors: {
            background: "#20271F",
            surface: "#2C352A",
            secondary: "#3C4938",
            text: "#E7F0DF",
            muted: "#A9B79E",
            accent: "#9ABF80",
            border: "#465440"
        }
    },

    darkRose: {
        name: "Midnight Rose",
        mode: "dark",
        colors: {
            background: "#2A2028",
            surface: "#392B35",
            secondary: "#4D3946",
            text: "#F6E7EE",
            muted: "#C0A0B0",
            accent: "#E58EAD",
            border: "#594352"
        }
    }
};

function loadTheme() {
    try {
        const savedTheme = localStorage.getItem("theme");

        return savedTheme && themePresets[savedTheme]
            ? savedTheme
            : "cozy";
    } catch {
        return "cozy";
    }
}

const themeSlice = createSlice({
    name: "theme",

    initialState: {
        currentTheme: loadTheme()
    },

    reducers: {
        setTheme: (state, action) => {
            if (themePresets[action.payload]) {
                state.currentTheme = action.payload;
                localStorage.setItem("theme", action.payload);
            }
        }
    }
});

export const { setTheme } = themeSlice.actions;

export default themeSlice.reducer;