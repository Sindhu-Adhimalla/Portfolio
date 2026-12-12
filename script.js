const $ = (s, c = document) => c.querySelector(s);
const menuToggle = $('#menuToggle'), nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Scroll progress bar
const bar = $('#progress');
addEventListener('scroll', () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
}, { passive: true });

// Reveal on scroll + active nav link
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

const links = [...nav.querySelectorAll('a:not(.nav-cta)')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Project card spotlight
document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
}));

// Hero: self-typing Java card + 3D tilt
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const src = `public class Developer {
  String name  = "Sindhu";
  String focus = "Building & learning";

  void create() {
    solveProblems();
    learnSomethingNew();
    keepBuilding();
  }
}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const paint = s => esc(s)
  .replace(/"[^"]*"/g, m => `<span class="s">${m}</span>`)
  .replace(/\b(public|class|void)\b/g, '<span class="k">$1</span>')
  .replace(/\b(Developer|String)\b/g, '<span class="t">$1</span>');
const code = $('#code');
let i = reduce ? src.length : 0;
(function type() {
  code.innerHTML = paint(src.slice(0, i)) + (i < src.length ? '<span class="cur"></span>' : '');
  if (i < src.length) { i++; setTimeout(type, 28); }
})();

const art = $('#tilt');
if (!reduce) {
  art.addEventListener('pointermove', e => {
    const r = art.getBoundingClientRect();
    art.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
    art.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -10 + 'deg');
  });
  art.addEventListener('pointerleave', () => { art.style.setProperty('--rx', '0deg'); art.style.setProperty('--ry', '0deg'); });
}
