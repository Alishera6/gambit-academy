const { renderView, escapeHtml } = require('../utils/render');

// GET /search?q=...  - shows the value of the query parameter q
function search(req, res, next) {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  if (!q) {
    const result = '<div class="alert alert-error" role="alert">Query parameter <code>q</code> is required, for example <code>/search?q=sicilian</code>.</div>';
    return renderView(res, 'search', { query: '', result }, 400).catch(next);
  }

  const result = `<div class="card"><h3>You searched for</h3><p>${escapeHtml(q)}</p></div>`;
  renderView(res, 'search', { query: q, result }).catch(next);
}

// GET /item/:id  - shows the value of the route parameter id
function item(req, res, next) {
  renderView(res, 'item', { id: req.params.id }).catch(next);
}

module.exports = { search, item };
