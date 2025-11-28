const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.SERVER_PORT || 4000;
const DATA_FILE = path.join(__dirname, 'data', 'boxes.json');

app.use(cors());
app.use(bodyParser.json());

// Ensure data folder exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');

function readBoxes() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw || '[]');
}

function writeBoxes(boxes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(boxes, null, 2), 'utf8');
}

// Endpoint to get boxes
app.get('/api/boxes', (req, res) => {
  const boxes = readBoxes();
  res.json(boxes);
});

// Endpoint to save a box
app.post('/api/boxes', (req, res) => {
  const box = req.body;
  if (!box) return res.status(400).json({ message: 'Invalid body' });

  const boxes = readBoxes();
  boxes.push(box);
  writeBoxes(boxes);
  res.status(201).json(box);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
