import { useDispatch } from "react-redux";
import {
    addNote,
    editNote,
    deleteNote as deleteNoteAction
} from "../store/features/notesSlice";

export default function useNote() {
    const dispatch = useDispatch();

    function createNote(title, note, color, headingColor, contentColor, tags = []) {
        dispatch(addNote({
            title,
            note,
            color,
            headingColor,
            contentColor,
            tags
        }));
    }

    function updateNote(id, title, note, color, headingColor, contentColor, tags) {
        dispatch(editNote({
            id,
            title,
            note,
            color,
            headingColor,
            contentColor,
            tags
        }));
    }

    function removeNote(id) {
        dispatch(deleteNoteAction(id));
    }

    return {
        createNote,
        updateNote,
        deleteNote: removeNote
    };
}