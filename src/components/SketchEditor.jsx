import { useCallback } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

const EMPTY_SCENE = {
    elements: [],
    appState: {
        viewBackgroundColor: "#ffffff",
        gridSize: null
    },
    files: {}
};

export default function SketchEditor({ initialData, onChange }) {
    const handleChange = useCallback(
        (elements, appState, files) => {
            onChange?.({
                elements,
                appState: {
                    viewBackgroundColor: appState.viewBackgroundColor,
                    gridSize: appState.gridSize,
                    zoom: appState.zoom,
                    scrollX: appState.scrollX,
                    scrollY: appState.scrollY
                },
                files
            });
        },
        [onChange]
    );

    return (
        <div className="w-full h-[650px] overflow-hidden rounded-2xl border border-[#5C5040]/15">
            <Excalidraw
                initialData={initialData || EMPTY_SCENE}
                onChange={handleChange}
            />
        </div>
    );
}