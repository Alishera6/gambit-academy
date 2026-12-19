const { renderView, escapeHtml } = require('../utils/render');
const { addMessage } = require('../models/messageStore');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Builds the red error box (text is escaped, so it is safe HTML)
function errorBox(errors) {
  const items = errors.map((e) => `<li>${escapeHtml(e)}</li>`).join('');
  return `<div class="alert alert-error" role="alert"><strong>Please fix the following:</strong><ul>${items}</ul></div>`;
}

// req.body values can be arrays/objects: accept only strings
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

// GET /contact - show the empty form
function showForm(req, res, next) {
  renderView(res, 'contact', { alert: '', name: '', email: '', message: '' }).catch(next);
}

// POST /contact - validate, save to data/messages.json, show "thank you"
async function submitForm(req, res, next) {
  try {
    console.log('Form data:', req.body); // debug output

    const name = clean(req.body.name);
    const email = clean(req.body.email);
    const message = clean(req.body.message);

    const errors = [];
    if (!name) errors.push('Name is required.');
    else if (name.length > 100) errors.push('Name must be at most 100 characters.');

    if (!email) errors.push('Email is required.');
    else if (!EMAIL_RE.test(email) || email.length > 254) errors.push('Email is not valid.');

    if (!message) errors.push('Message is required.');
    else if (message.length > 2000) errors.push('Message must be at most 2000 characters.');

    if (errors.length > 0) {
      // 400 Bad Request: show the form again, keep what the user typed
      return await renderView(res, 'contact', { alert: errorBox(errors), name, email, message }, 400);
    }

    await addMessage({ name, email, message });
    await renderView(res, 'thanks', { name });
  } catch (err) {
    next(err);
  }
}

module.exports = { showForm, submitForm };
