document.addEventListener('DOMContentLoaded', () => {
  // === NAVBAR SCROLL ===
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
  
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
  });
  
  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // === HERO TOGGLE ===
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const heroDesc = document.getElementById('hero-desc');
  const devDesc = 'Membangun solusi web dengan <strong>Next.js 14 & React</strong>, merancang arsitektur database dengan <strong>MySQL & Normalisasi 3NF</strong>, dan mengembangkan algoritma dengan <strong>Python OOP</strong>. Dari hardware (Arduino) hingga full-stack web system.';
  const comDesc = 'Sebagai <strong>Staf Humas HMPTI</strong>, menjembatani mahasiswa TI dengan sumber daya belajar. Di <strong>AIESEC Future Leaders</strong> (Grup Pentagram), menyusun Future Vision & Call to Action untuk kontribusi teknologi di Indonesia.';
  
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      heroDesc.style.opacity = '0';
      setTimeout(() => {
        heroDesc.innerHTML = btn.dataset.mode === 'dev' ? devDesc : comDesc;
        heroDesc.style.opacity = '1';
      }, 250);
    });
  });

  // === SCROLL REVEAL (IntersectionObserver) ===
  const revealEls = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObs.observe(el));

  // === SKILL BARS ===
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct;
        skillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillFills.forEach(el => skillObs.observe(el));

  // === MODALS ===
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBox = document.getElementById('modal-box');
  
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modal;
      const content = document.getElementById('modal-' + id);
      if (content) {
        modalBox.innerHTML = '<button class="modal-close" onclick="closeModal()">&times;</button>' + content.innerHTML;
        modalOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // === ACTIVE NAV LINK ===
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // Smooth scroll for CTA
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
});

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
  document.body.style.overflow = '';
}
