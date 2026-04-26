/* ═══════════════════════════════════════════
   RAKA DEFIAN — PORTFOLIO JS
═══════════════════════════════════════════ */

/* ── DOM READY ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initCounters();
  initSkillBars();
  initPortfolioFilter();
  initContactForm();
  initScrollTop();
  initNavMobile();
  setFooterYear();
});

/* ═══════════════════════════════════════
   NAVBAR — scroll effect & active link
═══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.style.color = 'var(--white)';
      }
    });
  }, { passive: true });
}

/* ═══════════════════════════════════════
   MOBILE NAV
═══════════════════════════════════════ */
function initNavMobile() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const spans = toggle.querySelectorAll('span');

  const openMenu = () => {
    navLinks.classList.add('open');
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    navLinks.classList.remove('open');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) closeMenu();
    else openMenu();
  });

  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on overlay click
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !toggle.contains(e.target)) {
      closeMenu();
    }
  });
}

/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => {
          el.classList.add('visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  let countersStarted = false;

  const startCounters = () => {
    if (countersStarted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      countersStarted = true;
      counters.forEach(counter => animateCounter(counter));
    }
  };

  window.addEventListener('scroll', startCounters, { passive: true });
  // Try on load too
  setTimeout(startCounters, 800);
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();

  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };

  requestAnimationFrame(update);
}

/* ═══════════════════════════════════════
   SKILL BARS
═══════════════════════════════════════ */
function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  let skillsAnimated = false;

  const animateSkills = () => {
    if (skillsAnimated) return;
    const skillsSection = document.querySelector('.skills-list');
    if (!skillsSection) return;

    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      skillsAnimated = true;
      skillFills.forEach((fill, i) => {
        const targetWidth = fill.dataset.width;
        setTimeout(() => {
          fill.style.width = targetWidth + '%';
        }, i * 150);
      });
    }
  };

  window.addEventListener('scroll', animateSkills, { passive: true });
  setTimeout(animateSkills, 1000);
}

/* ═══════════════════════════════════════
   PORTFOLIO FILTER
═══════════════════════════════════════ */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.cat === filter) {
          // Animate in
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95) translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          }, 20);
        } else {
          // Animate out
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });
}

/* ═══════════════════════════════════════
   CONTACT FORM → WHATSAPP
═══════════════════════════════════════ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const WA_NUMBER = '6285722189463';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name) { shakeField('name', 'Nama tidak boleh kosong'); return; }
    if (!email || !isValidEmail(email)) { shakeField('email', 'Email tidak valid'); return; }
    if (!message) { shakeField('message', 'Pesan tidak boleh kosong'); return; }

    // Build WhatsApp message
    const waMessage = [
      `Halo Raka! 👋`,
      ``,
      `Saya ingin menghubungi Anda:`,
      ``,
      `👤 *Nama:* ${name}`,
      `📧 *Email:* ${email}`,
      `💼 *Layanan:* ${subject || 'Belum dipilih'}`,
      ``,
      `📝 *Pesan:*`,
      message,
      ``,
      `_Pesan ini dikirim dari website portfolio Anda._`
    ].join('\n');

    const encoded = encodeURIComponent(waMessage);
    const waURL = `https://wa.me/${WA_NUMBER}?text=${encoded}`;

    // Button loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Membuka WhatsApp...</span>';
    submitBtn.disabled = true;

    setTimeout(() => {
      window.open(waURL, '_blank');

      // Reset button & form
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fab fa-whatsapp"></i> <span>Kirim via WhatsApp</span>';
        submitBtn.disabled = false;
        form.reset();
        showSuccessToast();
      }, 1500);
    }, 500);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeField(fieldId, message) {
  const input = document.getElementById(fieldId);
  const wrap = input.closest('.input-wrap');

  wrap.style.animation = 'none';
  wrap.offsetHeight; // reflow
  wrap.style.animation = 'shake 0.4s ease';

  input.style.borderColor = '#ef4444';
  input.focus();

  // Show error
  let errEl = wrap.parentElement.querySelector('.field-error');
  if (!errEl) {
    errEl = document.createElement('span');
    errEl.className = 'field-error';
    errEl.style.cssText = 'color:#ef4444;font-size:0.78rem;margin-top:4px;display:block';
    wrap.parentElement.appendChild(errEl);
  }
  errEl.textContent = message;

  input.addEventListener('input', () => {
    input.style.borderColor = '';
    if (errEl) errEl.remove();
  }, { once: true });
}

function showSuccessToast() {
  const toast = document.createElement('div');
  toast.innerHTML = '<i class="fab fa-whatsapp"></i> Pesan berhasil dikirim ke WhatsApp!';
  toast.style.cssText = `
    position: fixed;
    bottom: 32px; left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: linear-gradient(135deg, #059669, #10b981);
    color: white;
    padding: 14px 24px;
    border-radius: 12px;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 9999;
    box-shadow: 0 8px 32px rgba(16,185,129,0.4);
    transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.4s ease;
    opacity: 0;
    white-space: nowrap;
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ═══════════════════════════════════════
   SCROLL TO TOP
═══════════════════════════════════════ */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════
   FOOTER YEAR
═══════════════════════════════════════ */
function setFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════
   CSS ANIMATIONS VIA JS (shake)
═══════════════════════════════════════ */
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-5px); }
    80% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);

/* ═══════════════════════════════════════
   SMOOTH HOVER PARALLAX (hero orbs)
═══════════════════════════════════════ */
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const orbs = hero.querySelectorAll('.orb');
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;

    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 18;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  hero.addEventListener('mouseleave', () => {
    hero.querySelectorAll('.orb').forEach(orb => {
      orb.style.transform = '';
    });
  });
}
