import { initCourierScene } from './scene.js';

const root = document.documentElement;
const brandLabel = document.getElementById('brand-now');

function setBrand(brand) {
  root.dataset.brand = brand;
  if (brandLabel) brandLabel.textContent = brand === 'glovo' ? 'Glovo' : 'Bolt Food';
}
setBrand('bolt');

const ok = initCourierScene(document.getElementById('bg3d'), { onBrandChange: setBrand });
if (!ok) root.classList.add('no-webgl');

// ---------- scroll progress bar & active nav ----------
const bar = document.getElementById('progress');
const header = document.querySelector('.top');
const navLinks = Array.from(document.querySelectorAll('#nav-links a'));
const trackedSections = navLinks
  .map((a) => ({ a, el: document.querySelector(a.getAttribute('href')) }))
  .filter((x) => x.el);

function updateBar() {
  const max = root.scrollHeight - window.innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  header.classList.toggle('scrolled', window.scrollY > 40);

  const mid = window.innerHeight * 0.45;
  let current = null;
  for (const item of trackedSections) {
    const r = item.el.getBoundingClientRect();
    if (r.top <= mid && r.bottom >= mid) {
      current = item.a;
      break;
    }
  }
  for (const item of trackedSections) {
    item.a.classList.toggle('active', item.a === current);
  }
}
let scrollQueued = false;
function scheduleBar() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    updateBar();
  });
}
window.addEventListener('scroll', scheduleBar, { passive: true });
updateBar();

// ---------- share button ----------
const shareBtn = document.getElementById('share-btn');
if (shareBtn) {
  const shareLabel = shareBtn.querySelector('span');
  const defaultLabel = shareLabel.textContent;
  shareBtn.addEventListener('click', async () => {
    const url = location.href;
    const data = { title: document.title, text: 'Остання миля — 3D-гід кур\'єра Bolt Food і Glovo', url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        shareLabel.textContent = 'Скопійовано!';
        setTimeout(() => { shareLabel.textContent = defaultLabel; }, 2000);
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    const input = document.createElement('input');
    input.value = url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
    shareLabel.textContent = 'Скопійовано!';
    setTimeout(() => { shareLabel.textContent = defaultLabel; }, 2000);
  });
}

// ---------- mobile menu ----------
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  }
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---------- earnings calculator ----------
const fmt = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });
const form = document.getElementById('calc');
const out = {
  income: document.getElementById('r-income'),
  exp: document.getElementById('r-exp'),
  tax: document.getElementById('r-tax'),
  net: document.getElementById('r-net'),
  hour: document.getElementById('r-hour'),
  barNet: document.getElementById('b-net'),
  barExp: document.getElementById('b-exp'),
  barTax: document.getElementById('b-tax'),
  warn: document.getElementById('r-warn'),
};

function num(name) {
  const v = parseFloat(String(form.elements[name].value).replace(',', '.'));
  return Number.isFinite(v) && v > 0 ? v : 0;
}

function calc() {
  const perHour = num('orders');
  const pay = num('pay');
  const tipsPct = num('tips');
  const hours = Math.min(num('hours'), 24);
  const days = Math.min(num('days'), 7);
  const expDay = num('exp');
  const taxPct = Math.min(num('tax'), 100);
  const esv = num('esv');

  const monthDays = (days * 52) / 12;
  const gross = perHour * pay * hours * monthDays;
  const income = gross * (1 + tipsPct / 100);
  const expenses = expDay * monthDays;
  const taxes = income * (taxPct / 100) + (income > 0 ? esv : 0);
  const net = income - expenses - taxes;
  const totalHours = hours * monthDays;

  out.income.textContent = `${fmt.format(income)} ₴`;
  out.exp.textContent = `−${fmt.format(expenses)} ₴`;
  out.tax.textContent = `−${fmt.format(taxes)} ₴`;
  out.net.textContent = `${fmt.format(net)} ₴`;
  out.hour.textContent = totalHours > 0 ? `${fmt.format(net / totalHours)} ₴/год` : '—';
  out.net.classList.toggle('neg', net < 0);
  out.warn.hidden = net >= 0;

  const base = Math.max(income, expenses + taxes, 1);
  out.barNet.style.width = `${(Math.max(net, 0) / base) * 100}%`;
  out.barExp.style.width = `${(expenses / base) * 100}%`;
  out.barTax.style.width = `${(taxes / base) * 100}%`;
}
form.addEventListener('input', calc);
form.addEventListener('submit', (e) => e.preventDefault());
calc();

document.getElementById('year').textContent = String(new Date().getFullYear());
