/* shared site script - every block guards on element existence
   so the same file works across all pages */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// escape user-typed text before it goes into innerHTML
const escHTML = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- footer year: never goes stale ---------- */
document.querySelectorAll('.foot-year').forEach(el => { el.textContent = new Date().getFullYear(); });

/* ---------- cursor trails: elastic tendrils following the mouse ---------- */
if (
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !REDUCED_MOTION
) {
  const CFG = { trails: 10, size: 30, friction: 0.5, dampening: 0.3, tension: 0.98 };
  const mouse = { x: -100, y: -100 };
  let ctx, trails = [], raf = null, started = false;

  const hue = { phase: Math.random() * Math.PI * 2 };
  const hueNow = () => 218 + Math.sin((hue.phase += 0.0015)) * 10;  // the site's deep blue

  class Node { constructor() { this.x = mouse.x; this.y = mouse.y; this.vx = 0; this.vy = 0; } }

  class Trail {
    constructor(spring) {
      this.spring = spring + Math.random() * 0.1 - 0.02;
      this.friction = CFG.friction + Math.random() * 0.01 - 0.002;
      this.nodes = Array.from({ length: CFG.size }, () => new Node());
    }
    update() {
      let spring = this.spring;
      const first = this.nodes[0];
      first.vx += (mouse.x - first.x) * spring;
      first.vy += (mouse.y - first.y) * spring;
      for (let i = 0; i < this.nodes.length; i++) {
        const n = this.nodes[i];
        if (i > 0) {
          const p = this.nodes[i - 1];
          n.vx += (p.x - n.x) * spring;
          n.vy += (p.y - n.y) * spring;
          n.vx += p.vx * CFG.dampening;
          n.vy += p.vy * CFG.dampening;
        }
        n.vx *= this.friction;
        n.vy *= this.friction;
        n.x += n.vx;
        n.y += n.vy;
        spring *= CFG.tension;
      }
    }
    draw() {
      let x = this.nodes[0].x, y = this.nodes[0].y;
      ctx.beginPath();
      ctx.moveTo(x, y);
      let i = 1;
      for (; i < this.nodes.length - 2; i++) {
        const a = this.nodes[i], b = this.nodes[i + 1];
        x = (a.x + b.x) * 0.5;
        y = (a.y + b.y) * 0.5;
        ctx.quadraticCurveTo(a.x, a.y, x, y);
      }
      const a = this.nodes[i], b = this.nodes[i + 1];
      ctx.quadraticCurveTo(a.x, a.y, b.x, b.y);
      ctx.stroke();
      ctx.closePath();
    }
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'cursor-trails';
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');

  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  const render = () => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = `hsla(${Math.round(hueNow())}, 55%, 38%, 0.16)`;
    ctx.lineWidth = 1;
    for (const t of trails) { t.update(); t.draw(); }
    raf = requestAnimationFrame(render);
  };

  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!started) {
      started = true;
      trails = Array.from(
        { length: CFG.trails },
        (_, i) => new Trail(0.4 + (i / CFG.trails) * 0.025)
      );
      render();
    }
  });

  // pause when the tab is hidden, resume on return
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    } else if (started && !raf) {
      render();
    }
  });
}

/* ---------- mobile nav ---------- */
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('nav-mobile');

if (burger && mobileNav) {
  const scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  document.body.appendChild(scrim);
  const setMenu = open => {
    mobileNav.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.documentElement.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
  scrim.addEventListener('click', () => setMenu(false));
  mobileNav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 881px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
}

/* ---------- reveal: things fade up as they enter the view ----------
   Group children are tagged here, so generated pages need no markup changes.
   Items that arrive in the same frame are staggered 80ms apart. */
if (!REDUCED_MOTION && 'IntersectionObserver' in window) {
  const GROUPS = '.hero-main, .proj-list, .post-grid, .wpost-list, .more-list, .also-list, .ach-list, .cert-list, .contact-grid, .skills, .tl-cols, .page-head, .art-head, .cs-stats';
  const SINGLES = '.sec-head, .sec-foot, .hero-cta, .hero-visual, .lately, .cs-hero, .cs-fig, .art-more, .about-layout, .endline';
  // Only content below the first screen gets the fade-in. Hiding what is already on screen would
  // make it pop in late, and that late paint is what Google times as the page's load (LCP).
  // The polaroid keeps its pinned drop-in: it is small and never the element Google times.
  const fold = window.innerHeight * 0.9;
  const tag = el => {
    if (el.classList.contains('hero-visual') || el.getBoundingClientRect().top > fold) el.classList.add('reveal');
  };
  document.querySelectorAll(GROUPS).forEach(g => [...g.children].forEach(tag));
  document.querySelectorAll(SINGLES).forEach(tag);

  const io = new IntersectionObserver(entries => {
    const arriving = entries.filter(e => e.isIntersecting).map(e => e.target);
    arriving
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      .forEach((el, i) => {
        el.style.setProperty('--d', `${Math.min(i, 8) * 80}ms`);
        el.classList.add('in');
        io.unobserve(el);
      });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- nav: hairline + shadow only once content scrolls under it ---------- */
const navEl = document.querySelector('nav');

if (navEl) {
  const setScrolled = () => navEl.classList.toggle('scrolled', window.scrollY > 4);
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
}

/* ---------- case studies: looping clips play only while on screen ---------- */
const autoVideos = document.querySelectorAll('video[data-autoplay]');

if (autoVideos.length && !REDUCED_MOTION) {
  const vio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) {
        v.play().then(() => v.removeAttribute('controls')).catch(() => { /* autoplay blocked: keep controls */ });
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.35 });
  autoVideos.forEach(v => vio.observe(v));
}

/* ---------- case studies: click a figure to see it full size ---------- */
const lightbox = document.querySelector('dialog.lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  // the <img> is created on first open so the page never holds an empty image
  let lbImg = null;
  document.querySelectorAll('.zoom[data-full]').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      if (!lbImg) { lbImg = document.createElement('img'); lightbox.appendChild(lbImg); }
      lbImg.src = btn.dataset.full;
      lbImg.alt = img ? img.alt : '';
      lightbox.showModal();
    });
  });
  // any click (backdrop, image or the close button) closes it; Esc works natively
  lightbox.addEventListener('click', () => lightbox.close());
}

/* ---------- home: signature writes itself, then lands under the photo ---------- */
const sigLoader = document.querySelector('.sig-loader');

if (sigLoader && document.documentElement.classList.contains('sig-intro')) {
  const root = document.documentElement;
  const flying = sigLoader.querySelector('.sig');
  const target = document.querySelector('.sig-home .sig');
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    try { sessionStorage.setItem('sig-done', '1'); } catch (e) {}
    root.classList.remove('sig-intro');
    sigLoader.remove();
  };

  const land = () => {
    if (finished || !target) { finish(); return; }
    window.scrollTo(0, 0);
    const from = flying.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const scale = to.width / from.width;
    sigLoader.classList.add('is-landing');
    flying.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})`;
    flying.addEventListener('transitionend', finish, { once: true });
    setTimeout(finish, 1400); // safety net if transitionend never fires
  };

  // the SVG knows how long the writing takes; click anywhere to skip to the landing
  const writeMs = parseFloat(flying.dataset.dur || '3') * 1000;
  const timer = setTimeout(land, writeMs + 350);
  sigLoader.addEventListener('click', () => { clearTimeout(timer); land(); }, { once: true });
  setTimeout(finish, writeMs + 3500);
}

/* ---------- contact: copy the address, show the local time ---------- */
const copyBtn = document.getElementById('copy-mail');

if (copyBtn && navigator.clipboard) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyBtn.dataset.mail).then(() => {
      copyBtn.textContent = 'copied ✓';
      setTimeout(() => { copyBtn.textContent = 'copy address'; }, 1800);
    });
  });
}

const contactTime = document.getElementById('contact-time');

if (contactTime) {
  contactTime.textContent = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit',
  });
}

/* ---------- footer clock (NPT, UTC+5:45) ---------- */
const clockEl = document.getElementById('foot-clock');

if (clockEl) {
  const tickClock = () => {
    const npt = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    clockEl.textContent = `${npt} npt`;
  };
  tickClock();
  setInterval(tickClock, 1000);
}

/* ---------- gallery sliders: auto-scroll groups from the same event ---------- */
const sliders = document.querySelectorAll('.g-slider');

if (sliders.length) {
  const state = new Map();

  sliders.forEach(slider => {
    const imgs = slider.querySelectorAll('.g-slides img');
    const dotsBox = slider.querySelector('.g-dots');
    if (imgs.length < 2 || !dotsBox) return;

    const st = { idx: 0, hover: false, visible: false, imgs, dots: [] };

    st.show = i => {
      st.imgs[st.idx].classList.remove('active');
      st.dots[st.idx].classList.remove('active');
      st.idx = i % st.imgs.length;
      st.imgs[st.idx].classList.add('active');
      st.dots[st.idx].classList.add('active');
    };

    imgs.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `photo ${i + 1} of ${imgs.length}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', e => { e.stopPropagation(); st.show(i); });
      dotsBox.appendChild(dot);
      st.dots.push(dot);
    });

    slider.addEventListener('mouseenter', () => { st.hover = true; });
    slider.addEventListener('mouseleave', () => { st.hover = false; });
    slider.addEventListener('focusin', () => { st.hover = true; });
    slider.addEventListener('focusout', () => { st.hover = false; });
    state.set(slider, st);
  });

  // only advance sliders that are on screen, in a visible tab, and only if motion is welcome
  if (!REDUCED_MOTION && state.size) {
    const vis = new IntersectionObserver(entries => {
      entries.forEach(e => { state.get(e.target).visible = e.isIntersecting; });
    });
    state.forEach((_, el) => vis.observe(el));

    setInterval(() => {
      if (document.hidden) return;
      state.forEach(st => { if (st.visible && !st.hover) st.show(st.idx + 1); });
    }, 3500);
  }
}

/* ---------- gallery: tap toggles story on touch devices ---------- */
const galleryItems = document.querySelectorAll('.g-item');

if (galleryItems.length && window.matchMedia('(hover: none)').matches) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      galleryItems.forEach(o => { if (o !== item) o.classList.remove('show'); });
      item.classList.toggle('show');
    });
  });
}

/* ---------- light / dark: the head script already set the class, this is the switch ---------- */
const navInner = document.querySelector('.nav-inner');

if (navInner) {
  const root = document.documentElement;
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const theme = document.createElement('button');
  theme.type = 'button';
  theme.className = 'nav-icon nav-theme';
  const paint = () => {
    const dark = root.classList.contains('dark');
    theme.innerHTML = dark ? SUN : MOON;
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.title = dark ? 'light mode' : 'dark mode';
  };
  paint();
  theme.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    paint();
  });
  navInner.insertBefore(theme, document.getElementById('burger'));
}

/* ---------- chat: a fixed button on every page, panel loaded on first click ---------- */
{
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'chat-fab';
  fab.setAttribute('aria-label', 'Chat with my AI');
  fab.innerHTML = '<span class="chat-fab-mark" aria-hidden="true"></span><span class="chat-fab-text">Chat with my AI</span>';
  document.body.appendChild(fab);

  let loading = null;
  fab.addEventListener('click', () => {
    if (window.SiteChat) { window.SiteChat.toggle(fab); return; }
    if (!loading) {
      fab.classList.add('is-loading');
      loading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = '/chat.js';
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    loading.then(() => { fab.classList.remove('is-loading'); window.SiteChat.open(fab); })
      .catch(() => { fab.classList.remove('is-loading'); loading = null; });
  });
}

/* ---------- terminal: icon in the nav, full-screen shell loaded on demand ---------- */
if (navInner) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-icon nav-term';
  btn.setAttribute('aria-label', 'Open terminal');
  btn.title = 'terminal (ctrl + `)';
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15h4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  navInner.insertBefore(btn, navInner.querySelector('.nav-theme'));

  let loading = null;
  const openTerminal = () => {
    if (window.SiteTerminal) { window.SiteTerminal.open(); return; }
    if (!loading) {
      loading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = '/terminal.js';
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    loading.then(() => window.SiteTerminal.open());
  };

  btn.addEventListener('click', openTerminal);
  document.addEventListener('keydown', e => {
    if (e.key === '`' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); openTerminal(); }
  });
}
