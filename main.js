const lines = [
  'Building something worth visiting...',
  'Python · FastAPI · PostgreSQL · Docker',
  'Git · Django · Redis · aiogram',
  'SQLAlchemy · Flask · SQLite · Linux',
  'Available for hire. Soon.',
];
let li = 0, ci = 0, del = false;
const el = document.getElementById('typed');
function tick() {
  const line = lines[li];
  if (!del) {
    el.textContent = line.slice(0, ++ci);
    if (ci === line.length) { del = true; return setTimeout(tick, 2000); }
    setTimeout(tick, 50 + Math.random() * 25);
  } else {
    el.textContent = line.slice(0, --ci);
    if (ci === 0) { del = false; li = (li + 1) % lines.length; return setTimeout(tick, 350); }
    setTimeout(tick, 20);
  }
}
setTimeout(tick, 900);
