// Gambit Academy - Assignment 2
// app.js only sets up the application: middleware, routes, 404 and error handling.
const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const pagesRouter = require('./routes/pages');
const contactRouter = require('./routes/contact');
const searchRouter = require('./routes/search');
const { notFound } = require('./controllers/pageController');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

// ---- Middleware (order matters) ----
app.use(logger); // custom: logs method + URL
app.use(express.static(path.join(__dirname, 'public'))); // built-in: /style.css
app.use(express.urlencoded({ extended: true })); // built-in: form data -> req.body

// ---- Routes ----
app.use('/', pagesRouter);
app.use('/contact', contactRouter);
app.use('/', searchRouter);

// ---- 404 for unknown routes (must be after all routes) ----
app.use(notFound);

// ---- Error handler (must be last) ----
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Gambit Academy is running on http://localhost:${PORT}`);
});
