import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import SketchEditor from "../components/SketchEditor";
import { updateSketch } from "../store/features/sketchesSlice";

export default function EditSketch() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const sketch = useSelector((store) =>
        store.sketches.sketches.find((item) => item.id === id)
    );

    const [title, setTitle] = useState(sketch?.title || "");
    const [description, setDescription] = useState(
        sketch?.description || ""
    );
    const [scene, setScene] = useState(sketch?.scene || {
        elements: [],
        appState: {},
        files: {}
    });

    if (!sketch) {
        return (
            <main className="p-10">
                <h1 className="text-2xl font-bold text-[#5C5040]">
                    Sketch not found
                </h1>

                <Link
                    to="/sketches"
                    className="mt-4 inline-block text-[#9267BA] hover:underline"
                >
                    Back to sketches
                </Link>
            </main>
        );
    }

    function handleSave() {
        if (!title.trim()) return;

        dispatch(
            updateSketch({
                id,
                title: title.trim(),
                description: description.trim(),
                scene,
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
                    Save changes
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

            <SketchEditor
                key={sketch.id}
                initialData={scene}
                onChange={setScene}
            />
        </main>
    );
}