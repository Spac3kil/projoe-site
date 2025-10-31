/* app.js
 - Smooth scroll, reveal-on-scroll, dark mode toggle, contact form handling
*/

(function () {
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        target && target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Theme toggle + persistence
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  function setTheme(isLight) {
    if (isLight) {
      root.classList.add('light');
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem('pj_theme', 'light');
    } else {
      root.classList.remove('light');
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem('pj_theme', 'dark');
    }
  }

  // Initialize theme from localStorage or OS preference
  (function initTheme() {
    const saved = localStorage.getItem('pj_theme');
    if (saved === 'light') setTheme(true);
    else if (saved === 'dark') setTheme(false);
    else {
      // default to prefers-color-scheme
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      setTheme(prefersLight);
    }
  })();

  themeToggle.addEventListener('click', function () {
    const isLight = root.classList.contains('light');
    setTheme(!isLight);
  });

  // Reveal-on-scroll observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

  // Slight mockup hover animation
  const mockup = document.querySelector('.mockup');
  if (mockup) {
    mockup.parentElement.addEventListener('mouseenter', () => {
      mockup.style.transform = 'translateY(-6px) scale(1.01)';
    });
    mockup.parentElement.addEventListener('mouseleave', () => {
      mockup.style.transform = 'translateY(6px) scale(1)';
    });
  }

  // Contact form demo handling
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in name, email and message.');
        return;
      }

      // Demo: show toast-style confirmation (simple)
      alert(`Thanks ${name}! Your message was recorded (demo).`);

      // Reset
      form.reset();
    });
  }

  // Clear form button
  const clearBtn = document.getElementById('clear-form');
  if (clearBtn) clearBtn.addEventListener('click', () => form.reset());

  // small helper: scroll to contact when CTA clicked
  const contactCTA = document.getElementById('contact-cta');
  if (contactCTA) {
    contactCTA.addEventListener('click', () => {
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
