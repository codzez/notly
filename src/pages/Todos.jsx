
import TodoList from "../components/TodoList";

export default function Todos() {
    return (
        <main className="min-h-screen bg-[var(--color-background)] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <p className="text-sm font-medium text-[var(--color-accent)]">
                        YOUR WORKSPACE
                    </p>

                    <h1 className="mt-2 text-2xl font-bold sm:text-3xl text-[var(--color-text)]">
                        Todos
                    </h1>

                    <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Organize your tasks and stay on track.
                    </p>
                </div>

                <TodoList />
            </div>
        </main>
    );
}
