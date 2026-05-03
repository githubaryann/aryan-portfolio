/* =============================================
   PORTFOLIO — script.js
   ============================================= */

// ── Custom Cursor ──────────────────────────────
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trail
function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trail.style.left = trailX + 'px';
  trail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.addEventListener('mousedown', () => {
  cursor.classList.add('clicking');
  trail.classList.add('clicking');
});
document.addEventListener('mouseup', () => {
  cursor.classList.remove('clicking');
  trail.classList.remove('clicking');
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  trail.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  trail.style.opacity = '1';
});

// ── Nav scroll effect ──────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Active nav link ────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href').includes(current)
      ? 'var(--accent)'
      : '';
  });
}
window.addEventListener('scroll', updateActiveNav);

// ── Counter animation ──────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  let count = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(timer); }
    el.textContent = Math.floor(count);
  }, 35);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-count]').forEach(el => counterObserver.observe(el));

// ── Scroll reveal ──────────────────────────────
const revealEls = document.querySelectorAll(
  '.skill-category, .project-card, .timeline-item, .edu-card, .about-text, .about-card, .contact-text, .contact-form-wrapper'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ── Smooth anchor scroll ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Cursor hover on interactive elements ──────
const interactiveEls = document.querySelectorAll('a, button, input, textarea, .skill-tag, .project-card');
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursor.style.background = 'transparent';
    cursor.style.border = '2px solid var(--accent)';
    trail.style.borderColor = 'rgba(0,255,157,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.background = 'var(--accent)';
    cursor.style.border = 'none';
    trail.style.borderColor = 'rgba(0,255,157,0.4)';
  });
});

// ── Contact form ───────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary');
    btn.innerHTML = `<span>Sending...</span>`;
    btn.disabled = true;

    setTimeout(() => {
      form.innerHTML = `
        <div class="form-success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          Message sent! I'll get back to you soon.
        </div>
      `;
    }, 1400);
  });
}

// ── Typing effect for hero tag ─────────────────
const heroTag = document.querySelector('.hero-tag span:nth-child(2)');
if (heroTag) {
  const text = heroTag.textContent;
  heroTag.textContent = '';
  let i = 0;
  setTimeout(() => {
    const typer = setInterval(() => {
      heroTag.textContent += text[i++];
      if (i >= text.length) clearInterval(typer);
    }, 40);
  }, 500);
}

// ── Parallax on hero ───────────────────────────
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
  if (heroVisual) heroVisual.style.transform = `translateY(${scrolled * 0.08}px)`;
});

// ── Tilt effect on project cards ───────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) perspective(600px) rotateY(0) rotateX(0)';
  });
});

console.log('%c[ ARYAN SAGAR SINGH ]', 'color: #00ff9d; font-size: 20px; font-family: monospace; font-weight: bold;');
console.log('%cFull-Stack Developer · AI Enthusiast · Open to opportunities', 'color: #64748b; font-family: monospace;');
