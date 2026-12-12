const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

type CounterEl = HTMLElement & { dataset: { done?: string; counter?: string; suffix?: string } };

/* ============ Mobile menu ============ */
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open: boolean) {
  if (!navToggle || !mobileMenu) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}

navToggle?.addEventListener('click', () => {
  setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
});
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
// A resize to desktop width must not leave a hidden scroll lock behind.
const desktopQuery = window.matchMedia('(min-width: 768px)');
desktopQuery.addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});

/* ============ Copy buttons on code blocks ============ */
document.querySelectorAll<HTMLElement>('.code-block').forEach((block) => {
  const pre = block.querySelector('pre');
  if (!pre) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-btn';
  button.textContent = '复制';
  button.setAttribute('aria-label', '复制代码');
  button.addEventListener('click', async () => {
    const code = pre.innerText.trimEnd();
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = '已复制';
      button.classList.add('copied');
    } catch {
      button.textContent = '复制失败';
    }
    window.setTimeout(() => {
      button.textContent = '复制';
      button.classList.remove('copied');
    }, 1800);
  });
  block.append(button);
});

/* ============ Spotlight + 3D tilt cards ============ */
document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
  if (!finePointer) return;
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
  if (reduceMotion) {
    el.textContent = target.toLocaleString() + suffix;
    return;
  }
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
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// A jump or a deep link can skip past elements, so reveal those above the fold.
function revealPassed() {
  document.querySelectorAll<HTMLElement>('.reveal:not(.visible)').forEach((el) => {
    if (el.getBoundingClientRect().bottom < 0) {
      el.classList.add('visible');
      const counter = el.querySelector<CounterEl>('[data-counter]');
      if (counter && !counter.dataset.done) animateCounter(counter);
      observer.unobserve(el);
    }
  });
}
window.addEventListener('hashchange', () => window.setTimeout(revealPassed, 80));
window.setTimeout(revealPassed, 500);

/* ============ Scroll progress bar + back to top ============ */
const sp = document.getElementById('scroll-progress');
const toTop = document.getElementById('to-top');
const siteHeader = document.querySelector<HTMLElement>('header.fixed');

function updateScroll() {
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight;
  const pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
  if (sp) sp.style.width = pct + '%';
  if (toTop) {
    toTop.hidden = h.scrollTop < 640;
    toTop.style.setProperty('--p', pct.toFixed(1));
  }
  if (siteHeader) siteHeader.classList.toggle('is-scrolled', h.scrollTop > 24);
}

let scrollTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScroll();
      scrollTicking = false;
    });
  },
  { passive: true },
);
updateScroll();

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

/* ============ Active nav link ============ */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-link')];
const navSections = navLinks
  .map((link) => {
    const id = link.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    return target ? { link, target } : null;
  })
  .filter((item): item is { link: HTMLAnchorElement; target: HTMLElement } => item !== null);

if (navSections.length) {
  const setActive = (active: HTMLElement) => {
    navSections.forEach(({ link, target }) => {
      const on = target === active;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target as HTMLElement);
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.3, 0.6] },
  );
  navSections.forEach(({ target }) => navObserver.observe(target));
}

/* ============ Cursor halo ============ */
const halo = document.getElementById('cursor-halo');
let haloX = window.innerWidth / 2;
let haloY = window.innerHeight / 2;
let curX = haloX;
let curY = haloY;
let haloFrame = 0;

if (halo && finePointer && !reduceMotion) {
  window.addEventListener(
    'mousemove',
    (e) => {
      haloX = e.clientX;
      haloY = e.clientY;
      halo.style.opacity = '1';
      if (!haloFrame) haloFrame = requestAnimationFrame(animateHalo);
    },
    { passive: true },
  );
  window.addEventListener('mouseleave', () => {
    halo.style.opacity = '0';
  });
}

function animateHalo() {
  haloFrame = 0;
  curX += (haloX - curX) * 0.12;
  curY += (haloY - curY) * 0.12;
  if (halo) halo.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
  const still = Math.abs(haloX - curX) < 0.5 && Math.abs(haloY - curY) < 0.5;
  if (!still) haloFrame = requestAnimationFrame(animateHalo);
}

/* ============ Hero constellation network ============ */
type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: 'accent' | 'cyan' };

const canvas = document.getElementById('constellation') as HTMLCanvasElement | null;
if (canvas && !reduceMotion) {
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let raf = 0;
  let onScreen = true;
  const NODES: Node[] = [];
  const NODE_COUNT = window.innerWidth < 768 ? 16 : 40;
  let mouseX = -9999;
  let mouseY = -9999;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas!.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas!.width = Math.round(W * dpr);
    canvas!.height = Math.round(H * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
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
  function render() {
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
  }
  function frame() {
    raf = 0;
    if (!onScreen || document.hidden) return;
    render();
    raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
  }

  const heroSection = canvas.parentElement!;
  heroSection.addEventListener(
    'mousemove',
    (e) => {
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    },
    { passive: true },
  );
  heroSection.addEventListener('mouseleave', () => {
    mouseX = mouseY = -9999;
  });

  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.isIntersecting;
      kick();
    },
    { threshold: 0 },
  ).observe(heroSection);

  document.addEventListener('visibilitychange', kick);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      init();
      kick();
    }, 150);
  });

  resize();
  init();
  kick();
}
