
const allowedTags = new Set([
    "B", "STRONG", "I", "EM", "U", "BR", "P", "DIV"
]);

export function sanitizeNoteHtml(value = "") {
    const input = String(value);

    // Preserve old plain-text notes.
    if (!/<[a-z][\s\S]*>/i.test(input)) {
        return input
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\n/g, "<br>");
    }

    const document = new DOMParser().parseFromString(
        input,
        "text/html"
    );

    function clean(node) {
        return Array.from(node.childNodes).map((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                return child.textContent
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;");
            }

            if (child.nodeType !== Node.ELEMENT_NODE) {
                return "";
            }

            const content = clean(child);

            if (!allowedTags.has(child.tagName)) {
                return content;
            }

            if (child.tagName === "BR") {
                return "<br>";
            }

            return `<${child.tagName.toLowerCase()}>${content}</${child.tagName.toLowerCase()}>`;
        }).join("");
    }

    return clean(document.body);
}

export function hasNoteContent(value = "") {
    const document = new DOMParser().parseFromString(
        String(value),
        "text/html"
    );

    return Boolean(document.body.textContent.trim());
}
