/**
 * Kannan Radhakrishnan M - Main Portfolio Scripts
 * Zyrolix Cyber Theme: Interactive Constellation Canvas,
 * HUD Preloader, Spotlight Cursor Tracking, Code Terminal Widget,
 * Typewriter Motion, 3D Tilt, and Chatbot Integration.
 */

// ========================================================
// 1. INTERACTIVE CONSTELLATION NETWORK CANVAS
// ========================================================
function initCyberCanvas() {
  const canvas = document.getElementById('cyber-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 32 : 68;
  const connectDistance = isMobile ? 85 : 125;
  const mouseDistance = isMobile ? 100 : 150;

  const mouse = { x: -9999, y: -9999 };
  let isHovering = false;

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    isHovering = true;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
    isHovering = false;
  }, { passive: true });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }, { passive: true });

  const colors = [
    { r: 0, g: 245, b: 255 },   // Cyan
    { r: 139, g: 92, b: 246 },  // Violet
    { r: 59, g: 130, b: 246 }   // Blue
  ];

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() > 0.5 ? 0 : width);
      this.y = initial ? Math.random() * height : Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.75;
      this.vy = (Math.random() - 0.5) * 0.75;
      this.radius = Math.random() * 1.6 + 0.8;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse gentle repulsion
      if (isHovering) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouseDistance && dist > 0) {
          const force = (mouseDistance - dist) / mouseDistance;
          this.x += (dx / dist) * force * 1.5;
          this.y += (dy / dist) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.5)`;
      ctx.fill();
    }
  }

  const particles = Array.from({ length: particleCount }, () => new Particle());

  let animId = null;
  let isPaused = false;

  document.addEventListener('visibilitychange', () => {
    isPaused = document.hidden;
    if (!isPaused) requestAnimationFrame(render);
  });

  function render() {
    if (isPaused) return;

    ctx.clearRect(0, 0, width, height);

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < connectDistance) {
          const alpha = (1 - dist / connectDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Connect to mouse cursor
      if (isHovering) {
        const dx = p1.x - mouse.x;
        const dy = p1.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouseDistance) {
          const alpha = (1 - dist / mouseDistance) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(render);
  }

  render();
}

// ========================================================
// 2. HIGH-TECH HUD PRELOADER WITH REALTIME 0-100% COUNTER
// ========================================================
function initPageEntrance() {
  const pageLoader = document.getElementById('page-loader');
  const percentEl = document.getElementById('loader-percent');
  const barFill = document.getElementById('loader-bar-fill');
  const logEl = document.getElementById('loader-log');

  const bootLogs = [
    'INITIALIZING NEURAL NET...',
    'SYNCHRONIZING GRAPHICS ENGINE...',
    'COMPILING COMPONENT MATRIX...',
    'CONNECTING SECURE PROTOCOLS...',
    'SYSTEM READY: KANNAN_RADHAKRISHNAN'
  ];

  let currentPercent = 0;
  let logIndex = 0;

  const countInterval = setInterval(() => {
    currentPercent += Math.floor(Math.random() * 5) + 3;
    if (currentPercent > 100) currentPercent = 100;

    if (percentEl) {
      percentEl.textContent = currentPercent.toString().padStart(2, '0');
    }
    if (barFill) {
      barFill.style.width = `${currentPercent}%`;
    }

    const nextLogIdx = Math.min(
      Math.floor((currentPercent / 100) * bootLogs.length),
      bootLogs.length - 1
    );
    if (nextLogIdx !== logIndex && logEl) {
      logIndex = nextLogIdx;
      logEl.textContent = bootLogs[logIndex];
    }

    if (currentPercent >= 100) {
      clearInterval(countInterval);
      setTimeout(finishLoader, 250);
    }
  }, 24);

  function finishLoader() {
    if (document.body.classList.contains('loaded')) return;
    document.body.classList.add('loaded');

    if (pageLoader) {
      setTimeout(() => {
        pageLoader.setAttribute('aria-hidden', 'true');
        pageLoader.style.display = 'none';
      }, 750);
    }

    // Trigger typewriter sequence on entrance
    setTimeout(initTypewriterEffect, 200);
  }

  // Fallback safety timeout
  setTimeout(() => {
    if (!document.body.classList.contains('loaded')) {
      finishLoader();
    }
  }, 1600);
}

// ========================================================
// 3. TYPEWRITER EFFECT (EYEBROW & BADGES)
// ========================================================
function initTypewriterEffect() {
  const elements = document.querySelectorAll('.typewriter-text');
  elements.forEach((el) => {
    const fullText = el.getAttribute('data-text') || el.textContent.trim();
    if (!fullText) return;

    el.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    el.parentNode.insertBefore(cursor, el.nextSibling);

    let charIdx = 0;
    function typeChar() {
      if (charIdx < fullText.length) {
        el.textContent += fullText.charAt(charIdx);
        charIdx++;
        const speed = 35 + Math.random() * 30;
        setTimeout(typeChar, speed);
      } else {
        setTimeout(() => {
          cursor.style.transition = 'opacity 0.6s ease';
          cursor.style.opacity = '0';
          setTimeout(() => cursor.remove(), 600);
        }, 2500);
      }
    }
    typeChar();
  });
}

// ========================================================
// 4. COMMAND-LINE ROLE CYCLER ($ PROMPT)
// ========================================================
const roleElement = document.querySelector('#typed-role');
const roles = [
  'Building useful digital experiences',
  'Exploring full-stack engineering',
  'Architecting intelligent AI workflows',
  'Engineering high-impact storefronts'
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  if (!roleElement) return;

  const role = roles[roleIndex];
  roleElement.textContent = role.slice(0, characterIndex);

  if (!deleting && characterIndex < role.length) {
    characterIndex += 1;
    window.setTimeout(typeRole, 60);
    return;
  }

  if (!deleting) {
    deleting = true;
    window.setTimeout(typeRole, 1800);
    return;
  }

  if (characterIndex > 0) {
    characterIndex -= 1;
    window.setTimeout(typeRole, 30);
    return;
  }

  deleting = false;
  roleIndex = (roleIndex + 1) % roles.length;
  window.setTimeout(typeRole, 260);
}

// ========================================================
// 5. SPOTLIGHT CURSOR LIGHTING ON CARDS
// ========================================================
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card, .project-card, .glass-panel');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// ========================================================
// 6. DEVELOPER CODE TERMINAL WIDGET COPY BUTTON
// ========================================================
function initTerminalCopy() {
  const copyBtn = document.getElementById('copy-code-btn');
  const codeEl = document.querySelector('.hero-terminal code');

  if (copyBtn && codeEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        copyBtn.classList.add('copied');
        setTimeout(() => copyBtn.classList.remove('copied'), 2000);
      } catch (err) {
        console.warn('Clipboard copy failed:', err);
      }
    });
  }
}

// ========================================================
// 7. SCROLL REVEAL OBSERVER & HEADER BLUR EFFECT
// ========================================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealElements.forEach((el) => revealObserver.observe(el));

const header = document.querySelector('header');
const scrollProgress = document.getElementById('scroll-progress');

function onScroll() {
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  header?.classList.toggle('scrolled', scrollY > 24);

  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

// ========================================================
// 8. BUTTERY SMOOTH CURSOR GLOW FOLLOWER
// ========================================================
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;
    requestAnimationFrame(animateCursorGlow);
  }
  requestAnimationFrame(animateCursorGlow);
}

// ========================================================
// 9. 3D TILT EFFECT ON CARDS
// ========================================================
function initTiltEffects() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const tiltElements = document.querySelectorAll('.project-card, .skill-card, .about-card, .portrait-frame');

  tiltElements.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5.5;
      const rotateY = ((x - centerX) / centerX) * 5.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// ========================================================
// 10. MOBILE MENU & BURGER DRAWER
// ========================================================
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');

if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

document.querySelectorAll('header a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    burger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ========================================================
// 11. PROJECT ACTION TRIGGERS & AI CHATBOT HOOKS
// ========================================================
function initProjectActions() {
  document.querySelectorAll('.btn-ask-ai').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectName = btn.getAttribute('data-ask-project') || 'your projects';
      if (typeof window.openKrmChatWithQuery === 'function') {
        window.openKrmChatWithQuery(`Tell me about ${projectName}`);
      } else {
        const toggle = document.getElementById('krm-chat-toggle');
        toggle?.click();
      }
    });
  });

  document.querySelectorAll('.btn-trigger-chat').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.openKrmChatWithQuery === 'function') {
        window.openKrmChatWithQuery('Tell me about the KRM AI Portfolio & Intelligent Assistant project');
      } else {
        const toggle = document.getElementById('krm-chat-toggle');
        toggle?.click();
      }
    });
  });
}

// ========================================================
// INITIALIZE ON LOAD
// ========================================================
initCyberCanvas();
initPageEntrance();
typeRole();
initSpotlightCards();
initTerminalCopy();
initTiltEffects();
initProjectActions();
onScroll();
