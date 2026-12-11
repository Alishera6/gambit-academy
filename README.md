# Gambit Academy

## Project description

**Gambit Academy** is an online chess school. The final project will be a backend web application where students can browse courses and lessons, meet coaches, solve daily puzzles and create accounts.

This repository contains **Assignment 1** (Web Technologies 2, Back End): a web server built **only with Node.js built-in modules** (`http`, `fs`, `path`). Express and other npm packages are not used.

## Team

| Full name | Group |
|---|---|
| Duisenbek Alisher | IT-2514 |

## Requirements

- Node.js LTS (tested on v22 and v24)
- No `npm install` needed: the project has no dependencies

## Install and run

```bash
# 1. Unzip the project and open the folder
cd gambit-academy

# 2. Start the server
node server.js
# or
npm start
```

Open http://localhost:3000 in the browser. Stop the server with `Ctrl + C`.

To use another port: `PORT=4000 node server.js` (macOS/Linux) or `$env:PORT=4000; node server.js` (Windows PowerShell).

## Routes

| Method | URL | Response | Status |
|---|---|---|---|
| GET | `/` | Home page (project name, description, team, planned features) | 200 |
| GET | `/about` | Information about the team and the project | 200 |
| GET | `/contact` | Team contacts (email, GitHub) | 200 |
| GET | `/style.css` | Shared stylesheet (`text/css`) | 200 |
| GET | any other URL | 404 page | 404 |
| any method except GET | any URL | Method Not Allowed | 405 |
| - | file cannot be read | Internal Server Error | 500 |

## Project structure

```
gambit-academy/
├── public/
│   └── style.css
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Features

- HTML and CSS are read from files with `fs.readFile` and sent with the correct `Content-Type`
- Every request is logged to the console (time, method, URL)
- Query strings and trailing slashes are ignored (`/about?x=1` and `/about/` open `/about`)
- Only whitelisted URLs are served, so files outside `views/` and `public/` cannot be requested
- Same navigation and dark theme on every page


