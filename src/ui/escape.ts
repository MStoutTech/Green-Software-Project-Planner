export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderItemText(s: string): string {
  return escapeHtml(s).replace(/`([^`]*)`/g, "<code>$1</code>");
}
