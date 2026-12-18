# MarkNote 📝

**MarkNote** is a lightweight, zero-dependency live Markdown previewer built entirely with vanilla HTML5, CSS3, and JavaScript. Designed with a clean dark-mode split-pane interface, it converts raw Markdown syntax into formatted HTML in real time without relying on external parsing libraries like `marked` or `Showdown`.

---

## Table of Contents
- [Features](#features)
- [Supported Markdown Syntax](#supported-markdown-syntax)
- [How It Works](#how-it-works)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Limitations & Future Improvements](#limitations--future-improvements)
- [Tech Stack](#tech-stack)

---

## Features
- **Real-Time Split Workspace:** Side-by-side editor and live preview panes update instantaneously on every `input` event.
- **Custom Regex Parser:** Built from scratch using JavaScript regular expressions—zero external packages or CDN dependencies required.
- **HTML Sanitization:** Escapes raw `<`, `>`, and `&` characters before parsing to prevent unintended HTML injection.
- **One-Click HTML Export:** Copies the generated HTML markup directly to your system clipboard using the native Clipboard API.
- **Responsive Design:** Automatically stacks the editor and preview panes vertically on screens narrower than `768px`.

---

## Supported Markdown Syntax

| Element | Markdown Syntax | Rendered Output |
| :--- | :--- | :--- |
| **Heading 1** | `# Title` | `<h1>Title</h1>` |
| **Heading 2** | `## Subtitle` | `<h2>Subtitle</h2>` |
| **Heading 3** | `### Section` | `<h3>Section</h3>` |
| **Bold** | `**bold text**` | `<strong>bold text</strong>` |
| **Italic** | `*italic text*` | `<em>italic text</em>` |
| **Inline Code** | `` `const x = 10;` `` | `<code>const x = 10;</code>` |
| **Link** | `[GitHub](https://github.com)` | `<a href="https://github.com">GitHub</a>` |
| **Blockquote** | `> Quote text` | `<blockquote>Quote text</blockquote>` |
| **Unordered List** | `- List item` | `<ul><li>List item</li></ul>` |

---

[click to view](https://minshida-latheef.github.io/marks-note-web/)

---

## Project Structure
```text
mark-note/
├── index.html   # Split-pane layout, header controls, and workspace containers
├── style.css    # Dark-mode styling, CSS Grid layout, and typography rules
├── script.js    # Custom Markdown-to-HTML regex parser and clipboard logic
└── README.md    # Project documentation




