# Notly responsive update

This is the complete Notly project with the requested updates applied.

## What's changed

- Added a working mobile navigation drawer opened from the navbar menu button.
- Kept the collapsible sidebar for larger screens; the mobile drawer closes when a navigation item or backdrop is selected.
- Adjusted the Todos page spacing and heading size for small screens.
- Added **Export .md** to Todos. It exports the full todo list, including completed state and descriptions, as a Markdown file.
- Added comments around the responsive navigation and Markdown export logic.

## Run locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

The original project files and package configuration are included. The `.git` directory and installed dependencies are intentionally omitted; this is a clean source-project ZIP, not a Git-history backup.
