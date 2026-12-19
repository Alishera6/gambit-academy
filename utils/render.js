// Tiny template helper: reads an HTML file from views/ and fills in placeholders.
//   {{name}}   -> value of vars.name, HTML-escaped (safe for user input)
//   {{{name}}} -> value of vars.name inserted as-is (only for HTML built by us)
const fs = require('fs/promises');
const path = require('path');

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function renderView(res, view, vars = {}, status = 200) {
  const file = path.join(__dirname, '..', 'views', `${view}.html`);
  const template = await fs.readFile(file, 'utf-8');

  // One pass over the template, so inserted values are never re-processed
  const html = template.replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g, (match, rawKey, escKey) => {
    if (rawKey) return vars[rawKey] ?? '';
    return escapeHtml(vars[escKey] ?? '');
  });

  res.status(status).type('html').send(html);
}

module.exports = { renderView, escapeHtml };
