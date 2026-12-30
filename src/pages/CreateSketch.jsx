import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import SketchEditor from "../components/SketchEditor";
import { addSketch } from "../store/features/sketchesSlice";

export default function CreateSketch() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [scene, setScene] = useState({
        elements: [],
        appState: {},
        files: {}
    });

    function handleSave() {
        if (!title.trim()) return;

        dispatch(
            addSketch({
                id: crypto.randomUUID(),
                title: title.trim(),
                description: description.trim(),
                scene,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
        );

        navigate("/sketches");
    }

    return (
        <main className="p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between">
                <Link
                    to="/sketches"
                    className="flex items-center gap-2 text-[#5C5040]/70 hover:text-[#5C5040]"
                >
                    <ArrowLeft size={18} />
                    Back to sketches
                </Link>

                <button
                    onClick={handleSave}
                    disabled={!title.trim()}
                    className="flex items-center gap-2 rounded-xl bg-[#5C5040] px-5 py-3 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Save size={17} />
                    Save sketch
                </button>
            </div>

            <div className="mb-6 max-w-2xl space-y-3">
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Sketch title..."
                    className="w-full bg-transparent text-3xl font-bold text-[#5C5040] outline-none placeholder:text-[#5C5040]/30"
                />

                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Add a description..."
                    rows={2}
                    className="w-full resize-none rounded-xl border border-[#5C5040]/15 bg-white/60 p-3 text-[#5C5040] outline-none focus:border-[#9267BA]"
                />
            </div>

            <SketchEditor onChange={setScene} />
        </main>
    );
}