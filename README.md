# Gambit Academy

## Project description

**Gambit Academy** is an online chess school. The final project will be a backend web application where students can browse courses and lessons, meet coaches, solve daily puzzles and create accounts.

This version is **Assignment 2** (Web Technologies 2, Back End): the server from Assignment 1 was rewritten with **Express.js** and organized in an MVC-style structure (routes, controllers, middleware). It also has a contact form with server-side validation that saves messages to a JSON file.

## Team

| Full name | Group | Contribution |
|---|---|---|
| Duisenbek Alisher | IT-2514 | Whole project: rewrite with Express, routes, controllers, middleware, form validation, JSON storage, pages and styles, README |

## Requirements

- Node.js LTS (tested on v22 and v24)
- npm

## Install and run

```bash
# 1. Unzip the project and open the folder
cd gambit-academy

# 2. Install dependencies (Express)
npm install

# 3. Start the server
npm start
# or
node app.js
```

Open http://localhost:3000. Stop the server with `Ctrl + C`.

To use another port: `PORT=4000 npm start` (macOS/Linux) or `$env:PORT=4000; npm start` (Windows PowerShell).

## Routes

| Method | URL | Description | Status |
|---|---|---|---|
| GET | `/` | Home page | 200 |
| GET | `/about` | Info about the team and project | 200 |
| GET | `/contact` | HTML form (name, email, message) | 200 |
| POST | `/contact` | Validates and saves the message to `data/messages.json`, shows a thank-you page | 200 |
| POST | `/contact` | Missing or invalid fields: the form is shown again with errors | 400 |
| GET | `/search?q=...` | Shows the value of query parameter `q` | 200 |
| GET | `/search` | `q` is missing or empty | 400 |
| GET | `/item/:id` | Shows the value of route parameter `id` | 200 |
| GET | `/style.css` | Static file from `public/` (`express.static`) | 200 |
| any | any other URL | 404 page (`app.use()` at the end of `app.js`) | 404 |

## Middleware

- `middleware/logger.js` - custom logger (HTTP method + URL)
- `express.static()` - serves files from `public/`
- `express.urlencoded({ extended: true })` - parses form data into `req.body`
- `middleware/errorHandler.js` - error-handling middleware, returns 500 on unexpected errors

## Project structure

```
gambit-academy/
├── public/
│   └── style.css
├── views/                  HTML pages (index, about, contact, thanks, search, item, 404)
├── routes/                 URL definitions (express.Router)
│   ├── pages.js
│   ├── contact.js
│   └── search.js
├── controllers/            handler functions
│   ├── pageController.js
│   ├── contactController.js
│   └── searchController.js
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
├── models/
│   └── messageStore.js     reads and writes data/messages.json
├── utils/
│   └── render.js           fills {{placeholders}} in views and escapes user input
├── data/
│   └── messages.json
├── app.js                  only sets up the application
├── package.json
└── README.md
```

## Features

- Server-side validation: empty fields, invalid email or too long text give status 400; the form is shown again with the entered values and error messages
- Valid messages are appended to `data/messages.json`; old messages are never overwritten; writes are queued, so simultaneous requests cannot lose data
- All user input shown in HTML is escaped (protection against XSS)
- Same navigation and dark theme on every page

## Use of AI tools

I used an AI assistant (Claude by Anthropic) to help plan the assignment, generate the initial code and explain how Express, middleware, routing and form handling work. I reviewed, ran and tested all code myself and I can explain every part of it during the defense.
