
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, PencilRuler } from "lucide-react";

import { deleteSketch } from "../store/features/sketchesSlice";
import ConfirmDialog from "../components/ConfirmDialog";

export default function Sketches() {
    const dispatch = useDispatch();
    const sketches = useSelector((store) => store.sketches.sketches);

    const [selectedSketch, setSelectedSketch] = useState(null);

    function handleDelete() {
        if (!selectedSketch) return;

        dispatch(deleteSketch(selectedSketch.id));
        setSelectedSketch(null);
    }

    return (
        <main className="p-6 md:p-10">
            <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#5C5040]">
                        Sketches
                    </h1>
                    <p className="mt-2 text-[#5C5040]/60">
                        Your ideas, drawn your way.
                    </p>
                </div>

                <Link
                    to="/sketches/create"
                    className="flex items-center gap-2 rounded-xl bg-[#5C5040] px-4 py-3 text-white hover:opacity-90 transition"
                >
                    <Plus size={18} />
                    <span>New sketch</span>
                </Link>
            </div>

            {sketches.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <PencilRuler
                        size={48}
                        className="mb-4 text-[#5C5040]/30"
                    />

                    <h2 className="text-xl font-semibold text-[#5C5040]">
                        No sketches yet
                    </h2>

                    <p className="mt-2 text-[#5C5040]/60">
                        Create your first sketch and bring your ideas to life.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {sketches.map((sketch) => (
                        <article
                            key={sketch.id}
                            className="rounded-2xl border border-[#5C5040]/10 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-4 flex items-start justify-between gap-3">
                                <div>
                                    <h2 className="font-semibold text-lg text-[#5C5040]">
                                        {sketch.title}
                                    </h2>

                                    <p className="mt-1 text-sm text-[#5C5040]/60 line-clamp-2">
                                        {sketch.description || "No description"}
                                    </p>
                                </div>

                                <PencilRuler
                                    size={20}
                                    className="shrink-0 text-[#9267BA]"
                                />
                            </div>

                            <div className="flex items-center justify-between border-t border-[#5C5040]/10 pt-4">
                                <Link
                                    to={`/sketches/${sketch.id}/edit`}
                                    className="flex items-center gap-2 text-sm font-medium text-[#9267BA] hover:underline"
                                >
                                    <Pencil size={15} />
                                    Open sketch
                                </Link>

                                <button
                                    onClick={() => setSelectedSketch(sketch)}
                                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                    aria-label="Delete sketch"
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {selectedSketch && (
                <ConfirmDialog
                    title="Delete sketch?"
                    description={`Are you sure you want to delete "${selectedSketch.title}"? This action cannot be undone.`}
                    confirmLabel="Delete sketch"
                    cancelLabel="Keep sketch"
                    onConfirm={handleDelete}
                    onCancel={() => setSelectedSketch(null)}
                />
            )}
        </main>
    );
}
