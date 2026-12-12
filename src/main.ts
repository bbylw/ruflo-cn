const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type CounterEl = HTMLElement & { dataset: { done?: string; counter?: string; suffix?: string } };

/* ============ Spotlight + 3D tilt cards ============ */
document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${mx}px`);
    card.style.setProperty('--mouse-y', `${my}px`);
    if (!reduceMotion) {
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((my - cy) / cy) * -3; // max 3deg
      const ry = ((mx - cx) / cx) * 3;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    }
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ============ Animated number counters ============ */
function animateCounter(el: CounterEl) {
  el.dataset.done = '1';
  const target = parseInt(el.dataset.counter ?? '0', 10);
  const suffix = el.dataset.suffix ?? '';
  const duration = 1600;
  const start = performance.now();
  function tick(now: number) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
    const v = Math.floor(target * eased);
    el.textContent = v.toLocaleString() + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString() + suffix;
  }
  requestAnimationFrame(tick);
}

/* ============ Scroll reveal ============ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const counter = entry.target.querySelector<CounterEl>('[data-counter]');
        if (counter && !counter.dataset.done) animateCounter(counter);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* ============ Scroll progress bar ============ */
const sp = document.getElementById('scroll-progress');
function updateScroll() {
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight;
  const pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
  if (sp) sp.style.width = pct + '%';
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

/* ============ Cursor halo ============ */
const halo = document.getElementById('cursor-halo');
let haloX = window.innerWidth / 2;
let haloY = window.innerHeight / 2;
let curX = haloX;
let curY = haloY;
window.addEventListener('mousemove', (e) => {
  haloX = e.clientX;
  haloY = e.clientY;
  if (halo) halo.style.opacity = '1';
});
window.addEventListener('mouseleave', () => {
  if (halo) halo.style.opacity = '0';
});
function animateHalo() {
  curX += (haloX - curX) * 0.12;
  curY += (haloY - curY) * 0.12;
  if (halo) halo.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateHalo);
}
if (!reduceMotion && halo) animateHalo();

/* ============ Hero constellation network ============ */
type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: 'accent' | 'cyan' };

const canvas = document.getElementById('constellation') as HTMLCanvasElement | null;
if (canvas && !reduceMotion) {
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  const NODES: Node[] = [];
  const NODE_COUNT = window.innerWidth < 768 ? 24 : 48;
  let mouseX = -9999;
  let mouseY = -9999;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas!.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas!.width = W * dpr;
    canvas!.height = H * dpr;
    ctx!.scale(dpr, dpr);
  }
  function init() {
    NODES.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      NODES.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 1.2 + Math.random() * 1.6,
        hue: Math.random() < 0.7 ? 'accent' : 'cyan',
      });
    }
  }
  function draw() {
    const c = ctx!;
    c.clearRect(0, 0, W, H);
    for (let i = 0; i < NODES.length; i++) {
      for (let j = i + 1; j < NODES.length; j++) {
        const a = NODES[i];
        const b = NODES[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        const max = 140 * 140;
        if (d2 < max) {
          const o = (1 - d2 / max) * 0.35;
          c.strokeStyle = `rgba(124,106,251,${o})`;
          c.lineWidth = 0.6;
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(b.x, b.y);
          c.stroke();
        }
      }
    }
    for (const n of NODES) {
      const mdx = mouseX - n.x;
      const mdy = mouseY - n.y;
      const md2 = mdx * mdx + mdy * mdy;
      if (md2 < 22500) {
        const f = (1 - md2 / 22500) * 0.04;
        n.vx += mdx * f * 0.01;
        n.vy += mdy * f * 0.01;
      }
      n.x += n.vx;
      n.y += n.vy;
      n.vx *= 0.985;
      n.vy *= 0.985;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      n.x = Math.max(0, Math.min(W, n.x));
      n.y = Math.max(0, Math.min(H, n.y));

      const color = n.hue === 'cyan' ? '94,234,212' : '124,106,251';
      const grd = c.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 6);
      grd.addColorStop(0, `rgba(${color},0.6)`);
      grd.addColorStop(1, `rgba(${color},0)`);
      c.fillStyle = grd;
      c.beginPath();
      c.arc(n.x, n.y, n.r * 6, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = `rgba(${color},0.95)`;
      c.beginPath();
      c.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      c.fill();
    }
    requestAnimationFrame(draw);
  }
  const heroSection = canvas.parentElement!;
  heroSection.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouseX = e.clientX - r.left;
    mouseY = e.clientY - r.top;
  });
  heroSection.addEventListener('mouseleave', () => {
    mouseX = mouseY = -9999;
  });
  window.addEventListener('resize', () => {
    resize();
    init();
  });
  resize();
  init();
  draw();
}
