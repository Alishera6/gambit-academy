// Storage for contact messages in data/messages.json.
// Every new message is appended to the existing array, so old messages are kept.
const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE = path.join(DATA_DIR, 'messages.json');

// Writes are queued one after another, so two simultaneous requests
// cannot overwrite each other's data.
let queue = Promise.resolve();

async function readAll() {
  try {
    const raw = await fs.readFile(FILE, 'utf-8');
    if (!raw.trim()) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error('messages.json must contain an array');
    return data;
  } catch (err) {
    if (err.code === 'ENOENT') return []; // file does not exist yet
    throw err; // corrupted file: fail loudly instead of erasing old messages
  }
}

function addMessage({ name, email, message }) {
  const task = queue.then(async () => {
    const all = await readAll();
    const saved = {
      id: all.length ? all[all.length - 1].id + 1 : 1,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    };
    all.push(saved);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(all, null, 2) + '\n', 'utf-8');
    return saved;
  });
  queue = task.catch(() => {}); // an error must not block the next writes
  return task;
}

module.exports = { readAll, addMessage };
