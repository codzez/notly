
import { useSelector } from "react-redux";

export default function useTodos() {
    const todos = useSelector((store) => store.todos.todos);

    function getTodos(filter = "all") {
        switch (filter) {
            case "active":
                return todos.filter((todo) => !todo.completed);

            case "completed":
                return todos.filter((todo) => todo.completed);

            default:
                return todos;
        }
    }

    const completedCount = todos.filter(
        (todo) => todo.completed
    ).length;

    return {
        todos,
        getTodos,
        totalTodos: todos.length,
        completedCount,
        activeCount: todos.length - completedCount
    };
}
