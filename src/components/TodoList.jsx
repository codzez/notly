
import { useState } from "react";
import { Plus, ListTodo, Download } from "lucide-react";

import TodoCard from "./TodoCard";
import TodoForm from "./TodoForm";
import ConfirmDialog from "./ConfirmDialog";

import useTodos from "../hooks/useTodos";
import useTodo from "../hooks/useTodo";

export default function TodoList() {
    const [filter, setFilter] = useState("all");
    const [showForm, setShowForm] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const [selectedTodo, setSelectedTodo] = useState(null);

    const {
        getTodos,
        totalTodos,
        completedCount,
        activeCount
    } = useTodos();

    const {
        createTodo,
        updateTodo,
        completeTodo,
        deleteTodo
    } = useTodo();

    const filteredTodos = getTodos(filter);

    // Export the complete todo collection (not just the currently selected filter).
    function exportTodosAsMarkdown() {
        const escapeMarkdown = (value = "") => String(value)
            .replace(/\\/g, "\\\\")
            .replace(/([`*_{}\[\]()#+.!|>~-])/g, "\\$1");

        const markdown = [
            "# Notly Todos",
            "",
            `- Total: ${totalTodos}`,
            `- Completed: ${completedCount}`,
            `- Remaining: ${activeCount}`,
            "",
            ...getTodos("all").flatMap((todo) => [
                `- [${todo.completed ? "x" : " "}] ${escapeMarkdown(todo.title)}`,
                ...(todo.description ? [`  ${escapeMarkdown(todo.description).replace(/\n/g, "\n  ")}`] : []),
                ""
            ])
        ].join("\n");

        const file = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = url;
        link.download = `notly-todos-${new Date().toISOString().slice(0, 10)}.md`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    function handleSubmit({ title, description, color }) {
        if (editingTodo) {
            updateTodo(editingTodo.id, title, description, color);
        } else {
            createTodo(title, description, color);
        }

        setShowForm(false);
        setEditingTodo(null);
    }

    function handleEdit(todo) {
        setEditingTodo(todo);
        setShowForm(true);
    }

    function handleDelete() {
        if (!selectedTodo) return;

        deleteTodo(selectedTodo.id);
        setSelectedTodo(null);
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-[var(--color-text)]">
                        Your Todos
                    </h2>

                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                        Keep track of what needs to get done.
                    </p>
                </div>

                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <button
                        type="button"
                        onClick={exportTodosAsMarkdown}
                        disabled={totalTodos === 0}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Download size={16} />
                        Export .md
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setEditingTodo(null);
                            setShowForm(!showForm);
                        }}
                        className="flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
                    >
                        <Plus size={17} />
                        Add Todo
                    </button>
                </div>
            </div>

            {/* Progress */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--color-text)]">
                        Completion Progress
                    </span>

                    <span className="text-sm font-semibold text-[var(--color-accent)]">
                        {totalTodos === 0
                            ? 0
                            : Math.round(
                                (completedCount / totalTodos) * 100
                            )}%
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[var(--color-secondary)]">
                    <div
                        className="h-full rounded-full bg-[var(--color-accent)] transition-all"
                        style={{
                            width: `${totalTodos === 0
                                ? 0
                                : (completedCount / totalTodos) * 100
                                }%`
                        }}
                    />
                </div>

                <div className="mt-3 flex justify-between text-xs text-[var(--color-muted)]">
                    <span>{completedCount} completed</span>
                    <span>{activeCount} remaining</span>
                </div>
            </div>

            {/* Form */}
            {showForm && (
                <TodoForm
                    initialData={editingTodo}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingTodo(null);
                    }}
                />
            )}

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
                {[
                    { label: "All", value: "all", count: totalTodos },
                    { label: "Active", value: "active", count: activeCount },
                    {
                        label: "Completed",
                        value: "completed",
                        count: completedCount
                    }
                ].map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => setFilter(item.value)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${filter === item.value
                            ? "bg-[var(--color-accent)] text-white"
                            : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:bg-[var(--color-background)]"
                            }`}
                    >
                        {item.label} ({item.count})
                    </button>
                ))}
            </div>

            {/* Todo cards */}
            {filteredTodos.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {filteredTodos.map((todo) => (
                        <TodoCard
                            key={todo.id}
                            todo={todo}
                            onToggle={completeTodo}
                            onEdit={handleEdit}
                            onDelete={setSelectedTodo}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/60 px-5 py-12 text-center">
                    <ListTodo
                        size={32}
                        className="mx-auto text-[var(--color-muted)]"
                    />

                    <h3 className="mt-3 font-semibold text-[var(--color-text)]">
                        {filter === "completed"
                            ? "No completed tasks"
                            : filter === "active"
                                ? "No active tasks"
                                : "No todos yet"}
                    </h3>

                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                        {filter === "all"
                            ? "Add your first task to get started."
                            : "Try another filter or add a new task."}
                    </p>
                </div>
            )}

            {/* Delete confirmation */}
            {selectedTodo && (
                <ConfirmDialog
                    title="Delete this todo?"
                    description={`Are you sure you want to delete "${selectedTodo.title}"? This action cannot be undone.`}
                    confirmLabel="Delete todo"
                    cancelLabel="Keep todo"
                    onConfirm={handleDelete}
                    onCancel={() => setSelectedTodo(null)}
                />
            )}
        </div>
    );
}
