const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
const clearBtn = document.getElementById("clear-btn");
const copyHtmlBtn = document.getElementById("copy-html-btn");

const sampleMarkdown = `# Welcome to MarkNote

Type **Markdown** on the left to see it rendered live on the right!

## Supported Syntax
- **Bold text** and *italic text*
- Inline \`code snippets\`
- [Links](https://github.com)

> "Simplicity is the ultimate sophistication."

### Try editing this text!`;

function parseMarkdown(md) {
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  html = html
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/^&gt; (.*$)/gim, "<blockquote>$1</blockquote>")
    .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/gim, "<em>$1</em>")
    .replace(/`(.*?)`/gim, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>')
    .replace(/^\- (.*$)/gim, "<ul><li>$1</li></ul>")
    .replace(/<\/ul>\n<ul>/gim, "\n")
    .replace(/\n{2,}/g, "</p><p>");

  return `<p>${html}</p>`
    .replace(/<p><(h[1-3]|ul|blockquote)>/g, "<$1>")
    .replace(/<\/(h[1-3]|ul|blockquote)><\/p>/g, "</$1>");
}

function updatePreview() {
  preview.innerHTML = parseMarkdown(editor.value);
}

editor.addEventListener("input", updatePreview);

clearBtn.addEventListener("click", () => {
  editor.value = "";
  updatePreview();
  editor.focus();
});

copyHtmlBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(preview.innerHTML);
  copyHtmlBtn.textContent = "Copied!";
  setTimeout(() => (copyHtmlBtn.textContent = "Copy HTML"), 1500);
});

editor.value = sampleMarkdown;
updatePreview();
