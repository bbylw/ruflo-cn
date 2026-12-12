const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

/* ============ Animated number counters ============ */
function animateCounter(el: CounterEl) {
  el.dataset.done = '1';
  const target = parseInt(el.dataset.counter ?? '0', 10);
  const suffix = el.dataset.suffix ?? '';
  if (reduceMotion) {
    el.textContent = target.toLocaleString() + suffix;
    if (suffix) {
      const s = document.createElement('span');
      s.className = 'suffix';
      el.textContent = target.toLocaleString();
      el.appendChild(s);
      s.textContent = suffix;
    }
    return;
  }
  const duration = 1400;
  const start = performance.now();
  const suffixEl = document.createElement('span');
  suffixEl.className = 'suffix';
  suffixEl.textContent = suffix;
  function tick(now: number) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
    const v = Math.floor(target * eased);
    el.textContent = v.toLocaleString();
    if (suffix) el.appendChild(suffixEl);
    if (t < 1) requestAnimationFrame(tick);
    else {
      el.textContent = target.toLocaleString();
      if (suffix) el.appendChild(suffixEl);
    }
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
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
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
  if (toTop) toTop.hidden = h.scrollTop < 640;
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
