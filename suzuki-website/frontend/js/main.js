// ===== CONFIG =====
const API_BASE = '/api';

// ===== STATE =====
let currentSlide = 0;
let banners = [];
let sliderInterval = null;
let allCars = [];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  loadSettings();
  loadBanners();
  loadCars();
  loadPromos();
  initContactForm();
  initBackToTop();
  initScrollAnimations();
  initCounters();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link
    updateActiveNavLink();
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

function updateActiveNavLink() {
  const sections = ['home', 'cars', 'promos', 'about', 'contact'];
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        current = id;
      }
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===== SETTINGS =====
async function loadSettings() {
  try {
    const res = await fetch(`${API_BASE}/settings`);
    const settings = await res.json();

    // Update page title
    document.title = `${settings.dealerName} - Dealer Resmi Suzuki`;

    // Update contact info
    updateContactInfo(settings);

    // Update WA button
    const waFloat = document.getElementById('waFloat');
    if (waFloat && settings.whatsapp) {
      waFloat.href = `https://wa.me/${settings.whatsapp}?text=Halo, saya tertarik dengan kendaraan Suzuki. Bisa dibantu?`;
    }

    // Update footer
    updateFooterContact(settings);

    // Update social links
    updateSocialLinks(settings);

    // Update CSS variables
    if (settings.primaryColor) {
      document.documentElement.style.setProperty('--primary', settings.primaryColor);
    }
    if (settings.accentColor) {
      document.documentElement.style.setProperty('--accent', settings.accentColor);
    }
  } catch (err) {
    console.error('Failed to load settings:', err);
  }
}

function updateContactInfo(settings) {
  const contactAddress = document.getElementById('contactAddress');
  const contactPhone = document.getElementById('contactPhone');
  const contactEmail = document.getElementById('contactEmail');
  const contactHours = document.getElementById('contactHours');

  if (contactAddress) {
    contactAddress.querySelector('p').textContent = settings.address || '-';
  }
  if (contactPhone) {
    contactPhone.querySelector('p').textContent = settings.phone || '-';
  }
  if (contactEmail) {
    contactEmail.querySelector('p').textContent = settings.email || '-';
  }
  if (contactHours) {
    contactHours.querySelector('p').textContent = settings.openHours || '-';
  }
}

function updateFooterContact(settings) {
  const footerContact = document.getElementById('footerContact');
  if (!footerContact) return;

  footerContact.innerHTML = `
    <h4>Kontak</h4>
    ${settings.address ? `<div class="footer-contact-item"><i class="fas fa-map-marker-alt"></i><span>${settings.address}</span></div>` : ''}
    ${settings.phone ? `<div class="footer-contact-item"><i class="fas fa-phone"></i><span>${settings.phone}</span></div>` : ''}
    ${settings.email ? `<div class="footer-contact-item"><i class="fas fa-envelope"></i><span>${settings.email}</span></div>` : ''}
    ${settings.openHours ? `<div class="footer-contact-item"><i class="fas fa-clock"></i><span>${settings.openHours}</span></div>` : ''}
  `;
}

function updateSocialLinks(settings) {
  const socialLinks = document.getElementById('socialLinks');
  if (!socialLinks) return;

  let html = '';
  if (settings.instagram) {
    html += `<a href="https://instagram.com/${settings.instagram}" class="social-link" target="_blank" rel="noopener" title="Instagram"><i class="fab fa-instagram"></i></a>`;
  }
  if (settings.facebook) {
    html += `<a href="https://facebook.com/${settings.facebook}" class="social-link" target="_blank" rel="noopener" title="Facebook"><i class="fab fa-facebook-f"></i></a>`;
  }
  if (settings.youtube) {
    html += `<a href="https://youtube.com/${settings.youtube}" class="social-link" target="_blank" rel="noopener" title="YouTube"><i class="fab fa-youtube"></i></a>`;
  }
  if (settings.whatsapp) {
    html += `<a href="https://wa.me/${settings.whatsapp}" class="social-link" target="_blank" rel="noopener" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>`;
  }
  socialLinks.innerHTML = html;
}

// ===== BANNERS / SLIDER =====
async function loadBanners() {
  try {
    const res = await fetch(`${API_BASE}/banners?active=true`);
    banners = await res.json();

    if (banners.length === 0) {
      // Default banner if none
      banners = [{
        id: 'default',
        title: 'Suzuki Mobil Garut',
        subtitle: 'Dealer Resmi Suzuki Terpercaya',
        description: 'Temukan kendaraan Suzuki impian Anda dengan harga terbaik dan layanan prima',
        buttonText: 'Lihat Kendaraan',
        buttonLink: '#cars',
        bgColor: '#1a1a2e',
        textColor: '#ffffff',
        accentColor: '#e8b84b',
        image: ''
      }];
    }

    renderSlider();
    initSliderControls();
    startAutoSlide();
  } catch (err) {
    console.error('Failed to load banners:', err);
    renderDefaultBanner();
  }
}

function renderSlider() {
  const slider = document.getElementById('heroSlider');
  const dotsContainer = document.getElementById('sliderDots');

  slider.innerHTML = '';
  dotsContainer.innerHTML = '';

  banners.forEach((banner, index) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide${index === 0 ? ' active' : ''}`;
    slide.innerHTML = `
      <div class="hero-slide-bg" style="
        background-color: ${banner.bgColor || '#1a1a2e'};
        ${banner.image ? `background-image: url('${banner.image}');` : ''}
      "></div>
      <div class="hero-slide-content">
        <span class="hero-tag" style="background: ${banner.accentColor || '#e8b84b'}; color: ${banner.bgColor || '#1a1a2e'}">
          Suzuki Mobil Garut
        </span>
        <h1 class="hero-title" style="color: ${banner.textColor || '#ffffff'}">${banner.title}</h1>
        <p class="hero-subtitle" style="color: ${banner.accentColor || '#e8b84b'}">${banner.subtitle}</p>
        <p class="hero-desc" style="color: ${banner.textColor || '#ffffff'}; opacity: 0.85">${banner.description}</p>
        <div class="hero-actions">
          <a href="${banner.buttonLink || '#cars'}" class="btn btn-primary" style="background: ${banner.accentColor || '#e8b84b'}; color: ${banner.bgColor || '#1a1a2e'}">
            ${banner.buttonText || 'Lihat Selengkapnya'}
          </a>
          <a href="#contact" class="btn btn-outline">Test Drive</a>
        </div>
      </div>
    `;
    slider.appendChild(slide);

    // Dot
    const dot = document.createElement('button');
    dot.className = `slider-dot${index === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function renderDefaultBanner() {
  const slider = document.getElementById('heroSlider');
  slider.innerHTML = `
    <div class="hero-slide active">
      <div class="hero-slide-bg" style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"></div>
      <div class="hero-slide-content">
        <span class="hero-tag">Suzuki Mobil Garut</span>
        <h1 class="hero-title">Dealer Resmi Suzuki Terpercaya</h1>
        <p class="hero-subtitle">Kendaraan Impian Anda Ada Di Sini</p>
        <p class="hero-desc">Temukan berbagai pilihan kendaraan Suzuki terbaik dengan harga kompetitif dan layanan prima</p>
        <div class="hero-actions">
          <a href="#cars" class="btn btn-primary">Lihat Kendaraan</a>
          <a href="#contact" class="btn btn-outline">Hubungi Kami</a>
        </div>
      </div>
    </div>
  `;
}

function initSliderControls() {
  document.getElementById('sliderPrev').addEventListener('click', () => {
    goToSlide((currentSlide - 1 + banners.length) % banners.length);
    resetAutoSlide();
  });

  document.getElementById('sliderNext').addEventListener('click', () => {
    goToSlide((currentSlide + 1) % banners.length);
    resetAutoSlide();
  });

  // Touch/swipe support
  const slider = document.getElementById('heroSlider');
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToSlide((currentSlide + 1) % banners.length);
      } else {
        goToSlide((currentSlide - 1 + banners.length) % banners.length);
      }
      resetAutoSlide();
    }
  }, { passive: true });
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');

  slides[currentSlide]?.classList.remove('active');
  dots[currentSlide]?.classList.remove('active');

  currentSlide = index;

  slides[currentSlide]?.classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

function startAutoSlide() {
  if (banners.length <= 1) return;
  sliderInterval = setInterval(() => {
    goToSlide((currentSlide + 1) % banners.length);
  }, 5000);
}

function resetAutoSlide() {
  clearInterval(sliderInterval);
  startAutoSlide();
}

// ===== CARS =====
async function loadCars() {
  try {
    const res = await fetch(`${API_BASE}/cars?active=true`);
    allCars = await res.json();
    renderCars(allCars);
    initFilterTabs();
  } catch (err) {
    console.error('Failed to load cars:', err);
    document.getElementById('carsGrid').innerHTML = `
      <div class="loading-placeholder">
        <p>Gagal memuat data kendaraan. Silakan refresh halaman.</p>
      </div>
    `;
  }
}

function renderCars(cars) {
  const grid = document.getElementById('carsGrid');

  if (cars.length === 0) {
    grid.innerHTML = `
      <div class="loading-placeholder">
        <i class="fas fa-car" style="font-size: 3rem; color: var(--gray-300); margin-bottom: 16px;"></i>
        <p>Tidak ada kendaraan yang tersedia saat ini.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = cars.map((car, i) => `
    <div class="car-card fade-in fade-in-delay-${(i % 4) + 1}" onclick="openCarModal('${car.id}')">
      <div class="car-card-image">
        ${car.image 
          ? `<img src="${car.image}" alt="${car.name}" loading="lazy" />`
          : `<i class="fas fa-car car-placeholder-icon"></i>`
        }
        ${car.badge ? `<span class="car-badge" style="background: ${car.badgeColor || '#e74c3c'}">${car.badge}</span>` : ''}
        <span class="car-type-tag">${car.type}</span>
      </div>
      <div class="car-card-body">
        <h3 class="car-name">${car.name}</h3>
        <p class="car-desc">${car.description}</p>
        <div class="car-features">
          ${car.features.slice(0, 3).map(f => `<span class="car-feature-tag">${f}</span>`).join('')}
        </div>
        <div class="car-card-footer">
          <div>
            <span class="car-price-label">Mulai dari</span>
            <span class="car-price">${car.price}</span>
          </div>
          <span class="car-cta">Detail <i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
    </div>
  `).join('');

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('.car-card.fade-in').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
}

function initFilterTabs() {
  const tabs = document.querySelectorAll('.filter-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      if (filter === 'all') {
        renderCars(allCars);
      } else {
        renderCars(allCars.filter(c => c.type === filter));
      }
    });
  });
}

// ===== CAR MODAL =====
function openCarModal(carId) {
  const car = allCars.find(c => c.id === carId);
  if (!car) return;

  const modal = document.getElementById('carModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-car-image">
      ${car.image 
        ? `<img src="${car.image}" alt="${car.name}" />`
        : `<i class="fas fa-car" style="font-size: 6rem; color: rgba(255,255,255,0.2)"></i>`
      }
    </div>
    <div class="modal-car-body">
      <div class="modal-car-header">
        <h2 class="modal-car-name">${car.name}</h2>
        <span class="modal-car-type">${car.type}</span>
      </div>
      <div class="modal-car-price">${car.price}</div>
      <p class="modal-car-desc">${car.description}</p>
      <div class="modal-car-features">
        ${car.features.map(f => `
          <span class="modal-feature-tag">
            <i class="fas fa-check"></i> ${f}
          </span>
        `).join('')}
      </div>
      <div class="modal-actions">
        <a href="#contact" class="btn btn-primary" onclick="closeCarModal()">
          <i class="fas fa-phone"></i> Hubungi Sales
        </a>
        <a href="https://wa.me/?text=Halo, saya tertarik dengan ${encodeURIComponent(car.name)} seharga ${encodeURIComponent(car.price)}" 
           class="btn btn-outline" 
           style="background: #25d366; color: white; border: none;"
           target="_blank" rel="noopener">
          <i class="fab fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCarModal() {
  const modal = document.getElementById('carModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeCarModal);
document.getElementById('carModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeCarModal();
});

// ===== PROMOS =====
async function loadPromos() {
  try {
    const res = await fetch(`${API_BASE}/promos?active=true`);
    const promos = await res.json();
    renderPromos(promos);
    renderPromoTicker(promos);
  } catch (err) {
    console.error('Failed to load promos:', err);
  }
}

function renderPromos(promos) {
  const grid = document.getElementById('promosGrid');

  if (promos.length === 0) {
    grid.innerHTML = `<p style="text-align: center; color: var(--gray-500); grid-column: 1/-1; padding: 40px;">Tidak ada promo aktif saat ini.</p>`;
    return;
  }

  grid.innerHTML = promos.map((promo, i) => `
    <div class="promo-card fade-in fade-in-delay-${(i % 3) + 1}">
      ${promo.badge ? `<span class="promo-badge" style="background: ${promo.badgeColor || '#e74c3c'}">${promo.badge}</span>` : ''}
      <div class="promo-discount">${promo.discount}</div>
      <h3 class="promo-title">${promo.title}</h3>
      <p class="promo-desc">${promo.description}</p>
      ${promo.validUntil ? `
        <div class="promo-valid">
          <i class="fas fa-calendar-alt"></i>
          Berlaku hingga: ${formatDate(promo.validUntil)}
        </div>
      ` : ''}
      <a href="#contact" class="promo-cta">
        <i class="fab fa-whatsapp"></i> Klaim Promo Ini
      </a>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.promo-card.fade-in').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
}

function renderPromoTicker(promos) {
  const ticker = document.getElementById('tickerContent');
  if (!ticker || promos.length === 0) return;

  const items = promos.map(p => `<span class="ticker-item">${p.title}: ${p.discount}</span>`).join('');
  // Duplicate for seamless loop
  ticker.innerHTML = items + items;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const phone = data.get('phone');
    const email = data.get('email');
    const interest = data.get('interest');
    const message = data.get('message');

    // Get WA number from settings
    try {
      const res = await fetch(`${API_BASE}/settings`);
      const settings = await res.json();
      const waNumber = settings.whatsapp || '6281234567890';

      const text = `Halo Suzuki Mobil Garut!

Nama: ${name}
No. HP: ${phone}
${email ? `Email: ${email}` : ''}
${interest ? `Tertarik dengan: ${interest}` : ''}
${message ? `Pesan: ${message}` : ''}

Mohon informasi lebih lanjut. Terima kasih!`;

      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
      form.reset();
    } catch (err) {
      // Fallback
      const text = `Halo! Nama saya ${name}, nomor HP ${phone}. ${message || 'Saya tertarik dengan kendaraan Suzuki.'}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    }
  });
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.why-card, .about-card, .contact-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// ===== COUNTERS =====
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
