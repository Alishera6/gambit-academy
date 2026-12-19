const path = require('path');

const view = (name) => path.join(__dirname, '..', 'views', name);

function home(req, res) {
  res.sendFile(view('index.html'));
}

function about(req, res) {
  res.sendFile(view('about.html'));
}

// Used with app.use() at the end of app.js for all unknown URLs
function notFound(req, res) {
  res.status(404).sendFile(view('404.html'));
}

module.exports = { home, about, notFound };
