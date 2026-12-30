
import { useDispatch } from "react-redux";

import {
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo
} from "../store/features/todosSlice";

export default function useTodo() {
    const dispatch = useDispatch();

    function createTodo(title, description = "", color = "#FFFFFF") {
        dispatch(addTodo({ title, description, color }));
    }

    function updateTodo(id, title, description = "", color = "#FFFFFF") {
        dispatch(editTodo({ id, title, description, color }));
    }

    function completeTodo(id) {
        dispatch(toggleTodo(id));
    }

    function removeTodo(id) {
        dispatch(deleteTodo(id));
    }

    return {
        createTodo,
        updateTodo,
        completeTodo,
        deleteTodo: removeTodo
    };
}
