/**
 * Arch. — Architecture Portfolio
 * Vanilla JS: scroll effects, reveal, smooth scroll, ripple, parallax
 */

(function () {
  'use strict';

  // ---------- DOM refs ----------
  const header = document.getElementById('header');
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');

  // ---------- Navbar scroll effect ----------
  function updateHeaderOnScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', function () {
    updateHeaderOnScroll();
  }, { passive: true });
  updateHeaderOnScroll();

  // ---------- Mobile menu toggle ----------
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      navList.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', navList.classList.contains('open'));
      document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          navList.classList.remove('open');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // ---------- Smooth scrolling for anchor links ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  const revealOptions = { rootMargin: '0px 0px -80px 0px', threshold: 0.1 };

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, revealOptions);

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Make revealObserver available globally for dynamic content
  window.revealObserver = revealObserver;

  // ---------- Button ripple effect ----------
  document.querySelectorAll('.btn-ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (x - 50) + 'px';
      ripple.style.top = (y - 50) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  });

  // ---------- Parallax (subtle) on hero background ----------
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.15;
      heroBg.style.transform = 'translateY(' + rate + 'px)';
    }, { passive: true });
  }

  // ---------- Active nav link on scroll ----------
  const sections = document.querySelectorAll('section[id]');
  function setActiveNav() {
    const scrollY = window.scrollY;
    sections.forEach(function (section) {
      const id = section.getAttribute('id');
      const top = section.offsetTop - 100;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  // ---------- Project card modal (popup) ----------
  const modal = document.getElementById('project-modal');
  const modalTitle = modal ? modal.querySelector('.modal-title') : null;
  const modalDesc = modal ? modal.querySelector('.modal-desc') : null;
  const modalImage = modal ? modal.querySelector('.modal-image') : null;

  function openProjectModal(card) {
    if (!modal || !card) return;
    const img = card.querySelector('.project-card-image img');
    const titleEl = card.querySelector('.project-card-title');
    const descEl = card.querySelector('.project-card-desc');
    if (modalImage && img) {
      modalImage.src = img.src || '';
      modalImage.alt = img.alt || '';
    }
    if (modalTitle && titleEl) modalTitle.textContent = titleEl.textContent;
    if (modalDesc && descEl) modalDesc.textContent = descEl.textContent;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const card = el.closest('.project-card');
      if (card) openProjectModal(card);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', closeProjectModal);
  });

  if (modal) {
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeProjectModal();
    });
  }

  // Contact methods are handled via direct links (tel:, mailto:, social media URLs)
})();
