
import { useEffect } from "react";
import { useSelector } from "react-redux";

import { themePresets } from "../store/features/themeSlice";

export default function ThemeProvider({ children }) {
    const currentTheme = useSelector(
        (store) => store.theme.currentTheme
    );

    useEffect(() => {
        const colors = themePresets[currentTheme]?.colors;

        if (!colors) return;

        const root = document.documentElement;

        root.style.setProperty("--color-background", colors.background);
        root.style.setProperty("--color-surface", colors.surface);
        root.style.setProperty("--color-secondary", colors.secondary);
        root.style.setProperty("--color-text", colors.text);
        root.style.setProperty("--color-muted", colors.muted);
        root.style.setProperty("--color-accent", colors.accent);
        root.style.setProperty("--color-border", colors.border);

        document.body.style.backgroundColor = colors.background;
        document.body.style.color = colors.text;
    }, [currentTheme]);

    return children;
}
