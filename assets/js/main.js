document.addEventListener('DOMContentLoaded', () => {
  // 1. Glide IntersectionObserver
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    glideEls.forEach((el) => obs.observe(el));
  } else {
    glideEls.forEach((el) => el.classList.add('in-view'));
  }

  // 2. Animated Telemetry Counters
  const counters = document.querySelectorAll('.stat-counter');
  counters.forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let current = 0;
    const steps = 28;
    const inc = target / steps;
    const isFloat = String(target).includes('.');
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        el.textContent = (isFloat ? target.toFixed(1) : Math.round(target)) + suffix;
        clearInterval(timer);
      } else {
        el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
      }
    }, 32);
  });

  // 3. Dynamic Typewriter
  const twEl = document.querySelector('.dynamic-typewriter');
  if (twEl) {
    const words = (twEl.dataset.words || 'Ceramic Wash,Deep Interior,Headlight Clarity').split(',');
    let wi = 0;
    let ci = words[0].length;
    let deleting = false;
    setInterval(() => {
      const current = words[wi];
      if (!deleting) {
        if (ci < current.length) {
          ci++;
          twEl.textContent = current.slice(0, ci);
        } else {
          deleting = true;
        }
      } else {
        if (ci > 0) {
          ci--;
          twEl.textContent = current.slice(0, ci);
        } else {
          deleting = false;
          wi = (wi + 1) % words.length;
        }
      }
    }, 130);
  }

  // 4. Mobile Drawer
  const menuBtn = document.getElementById('hamburgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  // 5. Hero Video Playback Toggle
  const video = document.getElementById('heroVideo');
  const vBtn = document.getElementById('videoToggle');
  if (video && vBtn) {
    vBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        vBtn.textContent = '❚❚';
        vBtn.setAttribute('aria-label', 'Pause background video');
      } else {
        video.pause();
        vBtn.textContent = '▶';
        vBtn.setAttribute('aria-label', 'Play background video');
      }
    });
  }

  // 6. Gallery Filter Rail + Lightbox
  const filterBtns = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach((item) => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalCap = document.getElementById('lightboxCap');
  const modalClose = document.getElementById('lightboxClose');
  if (modal && modalImg && modalCap) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const cap = item.querySelector('.gallery-caption');
        if (!img) return;
        modalImg.src = img.src;
        modalCap.textContent = cap ? cap.textContent : img.alt;
        modal.classList.add('open');
      });
    });
    modalClose?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // 7. Mobile Auto Detailing Booking / Contact Form -> WhatsApp
  const waForm = document.getElementById('bookingWaForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('bkName')?.value || '').trim();
      const vehicle = (document.getElementById('bkVehicle')?.value || '').trim();
      const pkg = document.getElementById('bkPackage')?.value || 'Detailed Wash';
      const addons = Array.from(document.querySelectorAll('input[name="addon"]:checked')).map((el) => el.value).join(', ') || 'None';
      const zip = (document.getElementById('bkZip')?.value || '').trim();
      const access = document.getElementById('bkAccess')?.value || 'Private Driveway';
      const timing = (document.getElementById('bkDate')?.value || '').trim();

      const lines = [
        'Hi Carbon Auto Detailing! I would like to book a mobile detail:',
        name ? `• Name: ${name}` : null,
        vehicle ? `• Vehicle & Size: ${vehicle}` : null,
        `• Service Package: ${pkg}`,
        `• Add-Ons: ${addons}`,
        zip ? `• City / ZIP Code: ${zip}` : null,
        `• Driveway / Access: ${access}`,
        timing ? `• Preferred Window: ${timing}` : null
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/17863168671?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
    });
  }
});
