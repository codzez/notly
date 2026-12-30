
import { useDispatch, useSelector } from "react-redux";
import { togglePin } from "../store/features/notesSlice";

export default function useNotes() {
    const dispatch = useDispatch();
    const notes = useSelector((store) => store.notes.notes);

    function getNotes(number = notes.length) {
        return [...notes].reverse().slice(0, number);
    }

    function toggleNotePin(id) {
        dispatch(togglePin(id));
    }

    return {
        getNotes,
        toggleNotePin
    };
}
