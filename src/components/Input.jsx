import { AlertCircle } from "lucide-react";

export default function Input({
    label,
    name,
    type = "text",
    placeholder = "",
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    icon: Icon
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

            <div className="relative">
                {Icon && (
                    <Icon
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
                    />
                )}

                <input
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    className={`w-full rounded-lg border bg-[var(--color-background)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:ring-2 focus:ring-[var(--color-accent)]/10 disabled:cursor-not-allowed disabled:opacity-60 ${Icon ? "pl-10" : ""
                        } ${error
                            ? "border-red-400 focus:border-red-400"
                            : "border-[var(--color-border)] focus:border-[var(--color-accent)]"
                        }`}
                />
            </div>

            {error && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-red-500">
                    <AlertCircle size={14} />
                    {error}
                </p>
            )}
        </div>
    );
}