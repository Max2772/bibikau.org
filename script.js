const skills = [
  'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Git', 'Django', 'Redis',
  'aiogram', 'SQLAlchemy', 'Flask', 'SQLite', 'Linux', 'Nginx', 'REST API',
];

const projects = [
  {
    title: 'YieldVisor', kind: 'WEB APP', tech: 'Django · PostgreSQL · PostgreSQL',
    desc: 'Investment platform for building and tracking a portfolio across stocks, crypto and Steam assets in one dashboard.',
    links: [
      { label: 'yieldvisor.bibikau.org', href: 'https://yieldvisor.bibikau.org' },
      { label: 'GitHub', href: 'https://github.com/Max2772/YieldVisor' },
    ],
  },
  {
    title: 'InvestAPI', kind: 'REST API', tech: 'FastAPI · Redis · Docker',
    desc: 'REST API that tracks live prices for stock quotes, Steam items and cryptocurrencies through one unified interface.',
    links: [
      { label: 'api.bibikau.org', href: 'https://api.bibikau.org' },
      { label: 'GitHub', href: 'https://github.com/Max2772/InvestAPI' },
    ],
  },
  {
    title: 'InvestingAPIBot', kind: 'TELEGRAM BOT', tech: 'aiogram · SQLAlchemy · SQLite',
    desc: 'Telegram bot that monitors your investments and delivers real-time price alerts straight to your chat.',
    links: [
      { label: '@InvestingAPIBot', href: 'https://t.me/InvestingAPIBot' },
      { label: 'GitHub', href: 'https://github.com/Max2772/InvestingAPIBot' },
    ],
  },
  {
    title: 'SkinsRadar', kind: 'DESKTOP APP', tech: 'Flet · SQLite · Parsing',
    desc: 'Flet desktop app that parses and monitors CS2 skin prices in real time, flagging the best market opportunities.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Max2772/SkinsRadar' },
    ],
  },
];

const contacts = [
  { label: 'github', value: 'github.com/Max2772', href: 'https://github.com/Max2772' },
  { label: 'email', value: 'max@bibikau.org', href: 'mailto:max@bibikau.org' },
  { label: 'linkedin', value: 'linkedin.com/in/maxbibikau', href: 'https://www.linkedin.com/in/maxbibikau/' },
];


const el = (tag, attrs = {}, html) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (html != null) node.innerHTML = html;
  return node;
};

function renderSkills() {
  const list = document.getElementById('skills');
  for (const skill of skills) list.appendChild(el('li', { class: 'chip' }, skill));
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  for (const p of projects) {
    const links = p.links.map((l) =>
      `<a class="link" href="${l.href}" target="_blank" rel="noopener">${l.label} <span class="link__arrow">↗</span></a>`
    ).join('');

    grid.appendChild(el('article', { class: 'card' }, `
      <div class="card__head">
        <div class="card__id">
          <span class="card__name">${p.title}</span>
        </div>
        <span class="card__kind">${p.kind}</span>
      </div>
      <p class="card__desc">${p.desc}</p>
      <div class="card__tech">${p.tech}</div>
      <div class="card__links">${links}</div>
    `));
  }
}

function renderContacts() {
  const wrap = document.getElementById('contact-list');
  for (const c of contacts) {
    wrap.appendChild(el('a', {
      class: 'contact__row', href: c.href, target: '_blank', rel: 'noopener',
    }, `
      <span class="contact__label">${c.label}</span>
      <span class="contact__value">${c.value}</span>
      <span class="contact__arrow">↗</span>
    `));
  }
}

renderSkills();
renderProjects();
renderContacts();
