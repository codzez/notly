import { LoaderCircle } from "lucide-react";

export default function Button({
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    type = "button",
    onClick,
    className = ""
}) {
    const variants = {
        primary: "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent)]",
        secondary: "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-background)]",
        danger: "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent)]"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
        >
            {loading && (
                <LoaderCircle size={17} className="animate-spin" />
            )}

            {children}
        </button>
    );
}