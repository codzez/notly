import { Check, Palette, Sun, Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
    setTheme,
    themePresets
} from "../store/features/themeSlice";

const darkThemePairs = {
    cozy: "darkCozy",
    lavender: "darkLavender",
    ocean: "darkOcean",
    forest: "darkForest",
    rose: "darkRose"
};

const lightThemePairs = Object.fromEntries(
    Object.entries(darkThemePairs).map(([light, dark]) => [dark, light])
);

export default function Settings() {
    const dispatch = useDispatch();

    const currentTheme = useSelector(
        (store) => store.theme.currentTheme
    );

    const isDark = themePresets[currentTheme]?.mode === "dark";

    const themes = Object.entries(themePresets).filter(
        ([, theme]) => theme.mode === (isDark ? "dark" : "light")
    );

    function toggleMode() {
        const pairs = isDark ? lightThemePairs : darkThemePairs;
        const nextTheme = pairs[currentTheme];

        if (nextTheme) {
            dispatch(setTheme(nextTheme));
        }
    }

    return (
        <main className="min-h-screen bg-[var(--color-background)] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl space-y-8">

                {/* Header */}
                <div>
                    <p className="text-sm font-medium text-[var(--color-accent)]">
                        PREFERENCES
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-[var(--color-text)]">
                        Settings
                    </h1>

                    <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Customize your notly experience.
                    </p>
                </div>

                {/* Themes */}
                <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">

                    {/* Heading and theme toggle */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-accent)]">
                                <Palette size={21} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-[var(--color-text)]">
                                    Themes
                                </h2>

                                <p className="text-sm text-[var(--color-muted)]">
                                    Choose a color theme for your workspace.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={toggleMode}
                            aria-label={`Switch to ${isDark ? "light" : "dark"} themes`}
                            className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
                        >
                            {isDark ? (
                                <Moon size={17} />
                            ) : (
                                <Sun size={17} />
                            )}

                            {isDark ? "Dark" : "Light"}

                            <span className="text-[var(--color-muted)]">
                                · Switch
                            </span>
                        </button>
                    </div>

                    {/* Theme previews */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {themes.map(([key, theme]) => {
                            const colors = theme.colors;
                            const isActive = currentTheme === key;

                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => dispatch(setTheme(key))}
                                    aria-pressed={isActive}
                                    className={`overflow-hidden rounded-xl border-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                                        isActive
                                            ? "border-[var(--color-accent)]"
                                            : "border-[var(--color-border)]"
                                    }`}
                                >
                                    {/* Theme preview */}
                                    <div
                                        className="space-y-3 p-4"
                                        style={{
                                            backgroundColor: colors.background
                                        }}
                                    >
                                        <div
                                            className="flex items-center justify-between rounded-lg p-3"
                                            style={{
                                                backgroundColor: colors.surface
                                            }}
                                        >
                                            <div
                                                className="h-2 w-16 rounded-full"
                                                style={{
                                                    backgroundColor: colors.text
                                                }}
                                            />

                                            <div
                                                className="h-5 w-5 rounded-md"
                                                style={{
                                                    backgroundColor: colors.accent
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            {[0, 1].map((item) => (
                                                <div
                                                    key={item}
                                                    className="h-14 rounded-lg"
                                                    style={{
                                                        backgroundColor: colors.surface,
                                                        border: `1px solid ${colors.border}`
                                                    }}
                                                />
                                            ))}
                                        </div>

                                        <div className="flex gap-2">
                                            {[
                                                colors.accent,
                                                colors.secondary,
                                                colors.muted
                                            ].map((color, index) => (
                                                <div
                                                    key={index}
                                                    className="h-3 w-3 rounded-full"
                                                    style={{
                                                        backgroundColor: color
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Theme name */}
                                    <div
                                        className="flex items-center justify-between px-4 py-3"
                                        style={{
                                            backgroundColor: colors.surface
                                        }}
                                    >
                                        <div>
                                            <p
                                                className="text-sm font-semibold"
                                                style={{
                                                    color: colors.text
                                                }}
                                            >
                                                {theme.name}
                                            </p>

                                            <p
                                                className="mt-0.5 text-xs"
                                                style={{
                                                    color: colors.muted
                                                }}
                                            >
                                                {isActive
                                                    ? "Currently active"
                                                    : "Select theme"}
                                            </p>
                                        </div>

                                        {isActive && (
                                            <div
                                                className="flex h-6 w-6 items-center justify-center rounded-full text-white"
                                                style={{
                                                    backgroundColor: colors.accent
                                                }}
                                            >
                                                <Check size={15} />
                                            </div>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </div>
        </main>
    );
}