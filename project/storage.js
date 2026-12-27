import { readFileSync, writeFileSync, existsSync } from 'node:fs';


function saveToJson('./costumers.json', data) {
  const jsonText = JSON.stringify(data, null, 2);
  writeFileSync('./costumers.json', jsonText, 'utf-8');
}

function readFromJson('./costumers.json', fallback = []) {
  if (!existsSync('./costumers.json')) {
    return fallback;
  }

  try {
    const raw = readFileSync('./costumers.json', 'utf-8').trim();
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read JSON:', err.message);
    return fallback;
  }
}