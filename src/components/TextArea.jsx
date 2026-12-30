import { AlertCircle } from "lucide-react";

export default function Textarea({
    label,
    name,
    placeholder = "Start writing...",
    value,
    onChange,
    rows = 6,
    error,
    maxLength,
    required = false,
    disabled = false
}) {
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-semibold text-[var(--color-text)]"
                >
                    {label}
                </label>
            )}

            <textarea
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                rows={rows}
                maxLength={maxLength}
                required={required}
                disabled={disabled}
                className={`w-full resize-y rounded-lg border bg-[var(--color-background)] px-4 py-3 text-sm leading-6 text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:ring-2 focus:ring-[var(--color-accent)]/10 disabled:cursor-not-allowed disabled:opacity-60 ${error
                        ? "border-red-400 focus:border-red-400"
                        : "border-[var(--color-border)] focus:border-[var(--color-accent)]"
                    }`}
            />

            <div className="mt-2 flex items-center justify-between">
                {error ? (
                    <p className="flex items-center gap-1.5 text-xs text-red-500">
                        <AlertCircle size={14} />
                        {error}
                    </p>
                ) : (
                    <span />
                )}

                {maxLength && (
                    <p className="text-xs text-[var(--color-muted)]">
                        {value.length}/{maxLength}
                    </p>
                )}
            </div>
        </div>
    );
}