
import { createSlice } from "@reduxjs/toolkit";

function loadTodos() {
    try {
        const todos = JSON.parse(localStorage.getItem("todos") || "[]");

        return Array.isArray(todos)
            ? todos.map((todo) => ({
                ...todo,
                color: todo.color || "#FFFFFF"
            }))
            : [];
    } catch {
        return [];
    }
}

const todosSlice = createSlice({
    name: "todos",

    initialState: {
        todos: loadTodos()
    },

    reducers: {
        addTodo: (state, action) => {
            state.todos.push({
                id: crypto.randomUUID(),
                title: action.payload.title,
                description: action.payload.description || "",
                completed: false,
                color: action.payload.color || "#FFFFFF"
            });

            localStorage.setItem("todos", JSON.stringify(state.todos));
        },

        editTodo: (state, action) => {
            const { id, title, description, color } = action.payload;

            const todo = state.todos.find((item) => item.id === id);

            if (todo) {
                todo.title = title;
                todo.description = description || "";
                todo.color = color || "#FFFFFF";
            }

            localStorage.setItem("todos", JSON.stringify(state.todos));
        },

        toggleTodo: (state, action) => {
            const todo = state.todos.find((item) => item.id === action.payload);

            if (todo) {
                todo.completed = !todo.completed;
            }

            localStorage.setItem("todos", JSON.stringify(state.todos));
        },

        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(
                (item) => item.id !== action.payload
            );

            localStorage.setItem("todos", JSON.stringify(state.todos));
        }
    }
});

export const {
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo
} = todosSlice.actions;

export default todosSlice.reducer;
