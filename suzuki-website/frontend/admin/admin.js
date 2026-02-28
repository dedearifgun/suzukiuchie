// ===== CONFIG =====
const API = '/api';

// ===== STATE =====
let currentSection = 'dashboard';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  loadSection('dashboard');
});

// ===== SIDEBAR =====
function initSidebar() {
  const navItems = document.querySelectorAll('.nav-item[data-section]');
  const menuToggle = document.getElementById('menuToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const sidebar = document.getElementById('sidebar');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = item.dataset.section;
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      loadSection(section);

      // Close sidebar on mobile
      if (window.innerWidth < 768) {
        sidebar.classList.remove('open');
      }
    });
  });

  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  sidebarClose.addEventListener('click', () => {
    sidebar.classList.remove('open');
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 768 && 
        !sidebar.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });
}

// ===== SECTION LOADER =====
function loadSection(section) {
  currentSection = section;
  const content = document.getElementById('mainContent');
  const title = document.getElementById('topbarTitle');

  const titles = {
    dashboard: 'Dashboard',
    banners: 'Banner / Slider',
    promos: 'Promo & Harga',
    cars: 'Kendaraan',
    settings: 'Pengaturan'
  };

  title.textContent = titles[section] || section;
  content.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Memuat...</p></div>`;

  switch (section) {
    case 'dashboard': loadDashboard(); break;
    case 'banners': loadBannersSection(); break;
    case 'promos': loadPromosSection(); break;
    case 'cars': loadCarsSection(); break;
    case 'settings': loadSettingsSection(); break;
  }
}

// ===== DASHBOARD =====
async function loadDashboard() {
  try {
    const [bannersRes, promosRes, carsRes, settingsRes] = await Promise.all([
      fetch(`${API}/banners`),
      fetch(`${API}/promos`),
      fetch(`${API}/cars`),
      fetch(`${API}/settings`)
    ]);

    const banners = await bannersRes.json();
    const promos = await promosRes.json();
    const cars = await carsRes.json();
    const settings = await settingsRes.json();

    document.getElementById('mainContent').innerHTML = `
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon yellow"><i class="fas fa-images"></i></div>
          <div class="stat-info">
            <h3>${banners.length}</h3>
            <p>Total Banner</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><i class="fas fa-tags"></i></div>
          <div class="stat-info">
            <h3>${promos.filter(p => p.active).length}</h3>
            <p>Promo Aktif</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon blue"><i class="fas fa-car"></i></div>
          <div class="stat-info">
            <h3>${cars.filter(c => c.active).length}</h3>
            <p>Kendaraan Aktif</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon red"><i class="fas fa-cog"></i></div>
          <div class="stat-info">
            <h3>1</h3>
            <p>Pengaturan</p>
          </div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Banner Terbaru</span>
            <button class="btn btn-sm btn-primary" onclick="loadSection('banners')">Kelola</button>
          </div>
          <div class="card-body">
            ${banners.slice(0, 3).map(b => `
              <div style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--gray-100);">
                <div class="thumb" style="background: ${b.bgColor || '#1a1a2e'}">
                  ${b.image ? `<img src="${b.image}" alt="${b.title}" />` : `<i class="fas fa-image"></i>`}
                </div>
                <div style="flex: 1; min-width: 0;">
                  <div style="font-weight: 600; font-size: 0.875rem; color: var(--primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${b.title}</div>
                  <div style="font-size: 0.75rem; color: var(--gray-500);">${b.active ? '<span style="color: var(--success)">● Aktif</span>' : '<span style="color: var(--danger)">● Nonaktif</span>'}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">Promo Aktif</span>
            <button class="btn btn-sm btn-primary" onclick="loadSection('promos')">Kelola</button>
          </div>
          <div class="card-body">
            ${promos.filter(p => p.active).slice(0, 3).map(p => `
              <div style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--gray-100);">
                <span class="badge" style="background: ${p.badgeColor || '#e74c3c'}20; color: ${p.badgeColor || '#e74c3c'}; flex-shrink: 0;">${p.badge || 'PROMO'}</span>
                <div style="flex: 1; min-width: 0;">
                  <div style="font-weight: 600; font-size: 0.875rem; color: var(--primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.title}</div>
                  <div style="font-size: 0.75rem; color: var(--gray-500);">${p.discount}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-top: 20px;">
        <div class="card-header">
          <span class="card-title">Info Dealer</span>
          <button class="btn btn-sm btn-outline" onclick="loadSection('settings')">Edit</button>
        </div>
        <div class="card-body">
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;">
            <div>
              <div style="font-size: 0.75rem; color: var(--gray-500); font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Nama Dealer</div>
              <div style="font-weight: 600; color: var(--primary);">${settings.dealerName || '-'}</div>
            </div>
            <div>
              <div style="font-size: 0.75rem; color: var(--gray-500); font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Telepon</div>
              <div style="font-weight: 600; color: var(--primary);">${settings.phone || '-'}</div>
            </div>
            <div>
              <div style="font-size: 0.75rem; color: var(--gray-500); font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">WhatsApp</div>
              <div style="font-weight: 600; color: var(--primary);">${settings.whatsapp || '-'}</div>
            </div>
            <div>
              <div style="font-size: 0.75rem; color: var(--gray-500); font-weight: 600; text-transform: uppercase; margin-bottom: 4px;">Email</div>
              <div style="font-weight: 600; color: var(--primary);">${settings.email || '-'}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    showError('Gagal memuat dashboard');
  }
}

// ===== BANNERS SECTION =====
async function loadBannersSection() {
  try {
    const res = await fetch(`${API}/banners`);
    const banners = await res.json();

    document.getElementById('mainContent').innerHTML = `
      <div class="section-header">
        <h2>Banner / Slider</h2>
        <button class="btn btn-primary" onclick="openBannerForm()">
          <i class="fas fa-plus"></i> Tambah Banner
        </button>
      </div>

      <div class="card">
        <div class="table-wrapper">
          ${banners.length === 0 ? `
            <div class="empty-state">
              <i class="fas fa-images"></i>
              <p>Belum ada banner. Tambahkan banner pertama Anda.</p>
              <button class="btn btn-primary" onclick="openBannerForm()">Tambah Banner</button>
            </div>
          ` : `
            <table>
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Judul</th>
                  <th>Subtitle</th>
                  <th>Status</th>
                  <th>Urutan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${banners.map(b => `
                  <tr>
                    <td>
                      <div class="thumb" style="background: ${b.bgColor || '#1a1a2e'}">
                        ${b.image ? `<img src="${b.image}" alt="${b.title}" />` : `<i class="fas fa-image"></i>`}
                      </div>
                    </td>
                    <td><strong>${b.title}</strong></td>
                    <td style="color: var(--gray-500); font-size: 0.8rem;">${b.subtitle || '-'}</td>
                    <td>
                      <span class="badge ${b.active ? 'badge-success' : 'badge-danger'}">
                        ${b.active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td>${b.order}</td>
                    <td>
                      <div class="table-actions">
                        <button class="btn btn-sm btn-outline btn-icon" onclick="openBannerForm('${b.id}')" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-icon" onclick="deleteBanner('${b.id}')" title="Hapus">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;
  } catch (err) {
    showError('Gagal memuat banner');
  }
}

async function openBannerForm(id = null) {
  let banner = null;
  if (id) {
    const res = await fetch(`${API}/banners/${id}`);
    banner = await res.json();
  }

  openModal(id ? 'Edit Banner' : 'Tambah Banner', `
    <form id="bannerForm" onsubmit="saveBanner(event, '${id || ''}')">
      <div class="banner-preview" id="bannerPreview" style="background: ${banner?.bgColor || '#1a1a2e'}; color: ${banner?.textColor || '#ffffff'}">
        <div class="banner-preview-title">${banner?.title || 'Judul Banner'}</div>
        <div class="banner-preview-subtitle" style="color: ${banner?.accentColor || '#e8b84b'}">${banner?.subtitle || 'Subtitle Banner'}</div>
      </div>

      <div class="form-group">
        <label>Judul Banner *</label>
        <input type="text" name="title" value="${banner?.title || ''}" required placeholder="Contoh: Suzuki Ertiga Hybrid" 
          oninput="document.getElementById('bannerPreview').querySelector('.banner-preview-title').textContent = this.value || 'Judul Banner'" />
      </div>

      <div class="form-group">
        <label>Subtitle</label>
        <input type="text" name="subtitle" value="${banner?.subtitle || ''}" placeholder="Contoh: Efisiensi Terbaik untuk Keluarga"
          oninput="document.getElementById('bannerPreview').querySelector('.banner-preview-subtitle').textContent = this.value || 'Subtitle Banner'" />
      </div>

      <div class="form-group">
        <label>Deskripsi</label>
        <textarea name="description" placeholder="Deskripsi singkat banner...">${banner?.description || ''}</textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Teks Tombol</label>
          <input type="text" name="buttonText" value="${banner?.buttonText || 'Lihat Selengkapnya'}" />
        </div>
        <div class="form-group">
          <label>Link Tombol</label>
          <input type="text" name="buttonLink" value="${banner?.buttonLink || '#cars'}" placeholder="#cars" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Warna Background</label>
          <input type="color" name="bgColor" value="${banner?.bgColor || '#1a1a2e'}"
            oninput="document.getElementById('bannerPreview').style.background = this.value" />
        </div>
        <div class="form-group">
          <label>Warna Teks</label>
          <input type="color" name="textColor" value="${banner?.textColor || '#ffffff'}"
            oninput="document.getElementById('bannerPreview').style.color = this.value" />
        </div>
      </div>

      <div class="form-group">
        <label>Warna Aksen</label>
        <input type="color" name="accentColor" value="${banner?.accentColor || '#e8b84b'}"
          oninput="document.getElementById('bannerPreview').querySelector('.banner-preview-subtitle').style.color = this.value" />
      </div>

      <div class="form-group">
        <label>Gambar Banner (opsional)</label>
        <input type="file" name="image" accept="image/*" onchange="previewImage(this, 'bannerImgPreview')" />
        <p class="form-hint">Format: JPG, PNG, WebP. Maks 5MB. Gambar akan menjadi background banner.</p>
        <div class="image-preview" id="bannerImgPreview">
          ${banner?.image 
            ? `<img src="${banner.image}" alt="Preview" />`
            : `<div class="image-preview-placeholder"><i class="fas fa-image"></i><p>Belum ada gambar</p></div>`
          }
        </div>
      </div>

      <div class="form-group">
        <label class="toggle-switch">
          <input type="checkbox" name="active" ${banner?.active !== false ? 'checked' : ''} />
          <span>Banner Aktif</span>
        </label>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">
          <i class="fas fa-save"></i> Simpan
        </button>
      </div>
    </form>
  `);
}

async function saveBanner(e, id) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  formData.set('active', form.querySelector('[name="active"]').checked ? 'true' : 'false');

  try {
    const url = id ? `${API}/banners/${id}` : `${API}/banners`;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, { method, body: formData });

    if (!res.ok) throw new Error('Failed to save');
    
    closeModal();
    showToast(id ? 'Banner berhasil diperbarui' : 'Banner berhasil ditambahkan', 'success');
    loadBannersSection();
  } catch (err) {
    showToast('Gagal menyimpan banner', 'error');
  }
}

async function deleteBanner(id) {
  if (!confirm('Yakin ingin menghapus banner ini?')) return;
  try {
    await fetch(`${API}/banners/${id}`, { method: 'DELETE' });
    showToast('Banner berhasil dihapus', 'success');
    loadBannersSection();
  } catch (err) {
    showToast('Gagal menghapus banner', 'error');
  }
}

// ===== PROMOS SECTION =====
async function loadPromosSection() {
  try {
    const res = await fetch(`${API}/promos`);
    const promos = await res.json();

    document.getElementById('mainContent').innerHTML = `
      <div class="section-header">
        <h2>Promo & Harga</h2>
        <button class="btn btn-primary" onclick="openPromoForm()">
          <i class="fas fa-plus"></i> Tambah Promo
        </button>
      </div>

      <div class="card">
        <div class="table-wrapper">
          ${promos.length === 0 ? `
            <div class="empty-state">
              <i class="fas fa-tags"></i>
              <p>Belum ada promo. Tambahkan promo pertama Anda.</p>
              <button class="btn btn-primary" onclick="openPromoForm()">Tambah Promo</button>
            </div>
          ` : `
            <table>
              <thead>
                <tr>
                  <th>Badge</th>
                  <th>Judul</th>
                  <th>Diskon</th>
                  <th>Berlaku Hingga</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${promos.map(p => `
                  <tr>
                    <td>
                      ${p.badge ? `<span class="badge" style="background: ${p.badgeColor || '#e74c3c'}20; color: ${p.badgeColor || '#e74c3c'}">${p.badge}</span>` : '-'}
                    </td>
                    <td><strong>${p.title}</strong></td>
                    <td style="font-weight: 700; color: var(--primary);">${p.discount}</td>
                    <td style="font-size: 0.8rem; color: var(--gray-500);">${p.validUntil ? formatDate(p.validUntil) : '-'}</td>
                    <td>
                      <span class="badge ${p.active ? 'badge-success' : 'badge-danger'}">
                        ${p.active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td>
                      <div class="table-actions">
                        <button class="btn btn-sm btn-outline btn-icon" onclick="openPromoForm('${p.id}')" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-icon" onclick="deletePromo('${p.id}')" title="Hapus">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;
  } catch (err) {
    showError('Gagal memuat promo');
  }
}

async function openPromoForm(id = null) {
  let promo = null;
  if (id) {
    const res = await fetch(`${API}/promos/${id}`);
    promo = await res.json();
  }

  openModal(id ? 'Edit Promo' : 'Tambah Promo', `
    <form id="promoForm" onsubmit="savePromo(event, '${id || ''}')">
      <div class="form-group">
        <label>Judul Promo *</label>
        <input type="text" name="title" value="${promo?.title || ''}" required placeholder="Contoh: Promo Lebaran 2024" />
      </div>

      <div class="form-group">
        <label>Deskripsi</label>
        <textarea name="description" placeholder="Deskripsi promo...">${promo?.description || ''}</textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Teks Diskon *</label>
          <input type="text" name="discount" value="${promo?.discount || ''}" required placeholder="Contoh: DP Ringan / 0% Bunga" />
        </div>
        <div class="form-group">
          <label>Berlaku Hingga</label>
          <input type="date" name="validUntil" value="${promo?.validUntil || ''}" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Teks Badge</label>
          <input type="text" name="badge" value="${promo?.badge || ''}" placeholder="Contoh: HOT / NEW / PROMO" />
        </div>
        <div class="form-group">
          <label>Warna Badge</label>
          <input type="color" name="badgeColor" value="${promo?.badgeColor || '#e74c3c'}" />
        </div>
      </div>

      <div class="form-group">
        <label class="toggle-switch">
          <input type="checkbox" name="active" ${promo?.active !== false ? 'checked' : ''} />
          <span>Promo Aktif</span>
        </label>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">
          <i class="fas fa-save"></i> Simpan
        </button>
      </div>
    </form>
  `);
}

async function savePromo(e, id) {
  e.preventDefault();
  const form = e.target;
  const data = {
    title: form.title.value,
    description: form.description.value,
    discount: form.discount.value,
    validUntil: form.validUntil.value,
    badge: form.badge.value,
    badgeColor: form.badgeColor.value,
    active: form.querySelector('[name="active"]').checked
  };

  try {
    const url = id ? `${API}/promos/${id}` : `${API}/promos`;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error('Failed');
    
    closeModal();
    showToast(id ? 'Promo berhasil diperbarui' : 'Promo berhasil ditambahkan', 'success');
    loadPromosSection();
  } catch (err) {
    showToast('Gagal menyimpan promo', 'error');
  }
}

async function deletePromo(id) {
  if (!confirm('Yakin ingin menghapus promo ini?')) return;
  try {
    await fetch(`${API}/promos/${id}`, { method: 'DELETE' });
    showToast('Promo berhasil dihapus', 'success');
    loadPromosSection();
  } catch (err) {
    showToast('Gagal menghapus promo', 'error');
  }
}

// ===== CARS SECTION =====
async function loadCarsSection() {
  try {
    const res = await fetch(`${API}/cars`);
    const cars = await res.json();

    document.getElementById('mainContent').innerHTML = `
      <div class="section-header">
        <h2>Kendaraan</h2>
        <button class="btn btn-primary" onclick="openCarForm()">
          <i class="fas fa-plus"></i> Tambah Kendaraan
        </button>
      </div>

      <div class="card">
        <div class="table-wrapper">
          ${cars.length === 0 ? `
            <div class="empty-state">
              <i class="fas fa-car"></i>
              <p>Belum ada kendaraan. Tambahkan kendaraan pertama Anda.</p>
              <button class="btn btn-primary" onclick="openCarForm()">Tambah Kendaraan</button>
            </div>
          ` : `
            <table>
              <thead>
                <tr>
                  <th>Foto</th>
                  <th>Nama</th>
                  <th>Tipe</th>
                  <th>Harga</th>
                  <th>Badge</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${cars.map(c => `
                  <tr>
                    <td>
                      <div class="thumb" style="background: #1a1a2e">
                        ${c.image ? `<img src="${c.image}" alt="${c.name}" />` : `<i class="fas fa-car" style="color: rgba(255,255,255,0.3)"></i>`}
                      </div>
                    </td>
                    <td><strong>${c.name}</strong></td>
                    <td><span class="badge badge-info">${c.type}</span></td>
                    <td style="font-weight: 700; color: var(--primary); font-size: 0.85rem;">${c.price}</td>
                    <td>
                      ${c.badge ? `<span class="badge" style="background: ${c.badgeColor || '#e74c3c'}20; color: ${c.badgeColor || '#e74c3c'}">${c.badge}</span>` : '-'}
                    </td>
                    <td>
                      <span class="badge ${c.active ? 'badge-success' : 'badge-danger'}">
                        ${c.active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td>
                      <div class="table-actions">
                        <button class="btn btn-sm btn-outline btn-icon" onclick="openCarForm('${c.id}')" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-icon" onclick="deleteCar('${c.id}')" title="Hapus">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;
  } catch (err) {
    showError('Gagal memuat kendaraan');
  }
}

async function openCarForm(id = null) {
  let car = null;
  if (id) {
    const res = await fetch(`${API}/cars/${id}`);
    car = await res.json();
  }

  openModal(id ? 'Edit Kendaraan' : 'Tambah Kendaraan', `
    <form id="carForm" onsubmit="saveCar(event, '${id || ''}')">
      <div class="form-row">
        <div class="form-group">
          <label>Nama Kendaraan *</label>
          <input type="text" name="name" value="${car?.name || ''}" required placeholder="Contoh: Suzuki Ertiga" />
        </div>
        <div class="form-group">
          <label>Tipe *</label>
          <select name="type" required>
            <option value="">Pilih tipe...</option>
            ${['MPV', 'SUV', 'Hatchback', 'City Car', 'Off-Road', 'Sedan', 'Pickup'].map(t => 
              `<option value="${t}" ${car?.type === t ? 'selected' : ''}>${t}</option>`
            ).join('')}
          </select>
        </div>
      </div>

      <div class="form-group">
        <label>Deskripsi</label>
        <textarea name="description" placeholder="Deskripsi singkat kendaraan...">${car?.description || ''}</textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Harga (teks) *</label>
          <input type="text" name="price" value="${car?.price || ''}" required placeholder="Contoh: Rp 265.000.000" />
        </div>
        <div class="form-group">
          <label>Harga (angka)</label>
          <input type="number" name="priceNumber" value="${car?.priceNumber || ''}" placeholder="265000000" />
        </div>
      </div>

      <div class="form-group">
        <label>Fitur (pisahkan dengan koma)</label>
        <input type="text" name="features" value="${car?.features?.join(', ') || ''}" placeholder="7 Penumpang, Hybrid Engine, Auto AC" />
        <p class="form-hint">Contoh: 7 Penumpang, Hybrid Engine, Auto AC, Touchscreen Audio</p>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Teks Badge</label>
          <input type="text" name="badge" value="${car?.badge || ''}" placeholder="Contoh: TERLARIS / NEW" />
        </div>
        <div class="form-group">
          <label>Warna Badge</label>
          <input type="color" name="badgeColor" value="${car?.badgeColor || '#e74c3c'}" />
        </div>
      </div>

      <div class="form-group">
        <label>Foto Kendaraan</label>
        <input type="file" name="image" accept="image/*" onchange="previewImage(this, 'carImgPreview')" />
        <p class="form-hint">Format: JPG, PNG, WebP. Maks 5MB.</p>
        <div class="image-preview" id="carImgPreview">
          ${car?.image 
            ? `<img src="${car.image}" alt="Preview" />`
            : `<div class="image-preview-placeholder"><i class="fas fa-car"></i><p>Belum ada foto</p></div>`
          }
        </div>
      </div>

      <div class="form-group">
        <label class="toggle-switch">
          <input type="checkbox" name="active" ${car?.active !== false ? 'checked' : ''} />
          <span>Kendaraan Aktif (tampil di website)</span>
        </label>
      </div>

      <div class="form-actions">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-primary">
          <i class="fas fa-save"></i> Simpan
        </button>
      </div>
    </form>
  `);
}

async function saveCar(e, id) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  formData.set('active', form.querySelector('[name="active"]').checked ? 'true' : 'false');

  try {
    const url = id ? `${API}/cars/${id}` : `${API}/cars`;
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, { method, body: formData });

    if (!res.ok) throw new Error('Failed');
    
    closeModal();
    showToast(id ? 'Kendaraan berhasil diperbarui' : 'Kendaraan berhasil ditambahkan', 'success');
    loadCarsSection();
  } catch (err) {
    showToast('Gagal menyimpan kendaraan', 'error');
  }
}

async function deleteCar(id) {
  if (!confirm('Yakin ingin menghapus kendaraan ini?')) return;
  try {
    await fetch(`${API}/cars/${id}`, { method: 'DELETE' });
    showToast('Kendaraan berhasil dihapus', 'success');
    loadCarsSection();
  } catch (err) {
    showToast('Gagal menghapus kendaraan', 'error');
  }
}

// ===== SETTINGS SECTION =====
async function loadSettingsSection() {
  try {
    const res = await fetch(`${API}/settings`);
    const s = await res.json();

    document.getElementById('mainContent').innerHTML = `
      <div class="section-header">
        <h2>Pengaturan Website</h2>
      </div>

      <form id="settingsForm" onsubmit="saveSettings(event)">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          
          <div class="card">
            <div class="card-header"><span class="card-title">Informasi Dealer</span></div>
            <div class="card-body">
              <div class="form-group">
                <label>Nama Dealer</label>
                <input type="text" name="dealerName" value="${s.dealerName || ''}" placeholder="Suzuki Mobil Garut" />
              </div>
              <div class="form-group">
                <label>Tagline</label>
                <input type="text" name="dealerTagline" value="${s.dealerTagline || ''}" placeholder="Dealer Resmi Suzuki Terpercaya" />
              </div>
              <div class="form-group">
                <label>Alamat</label>
                <textarea name="address" rows="3" placeholder="Alamat lengkap dealer...">${s.address || ''}</textarea>
              </div>
              <div class="form-group">
                <label>Jam Operasional</label>
                <input type="text" name="openHours" value="${s.openHours || ''}" placeholder="Senin - Sabtu: 08.00 - 17.00 WIB" />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><span class="card-title">Kontak</span></div>
            <div class="card-body">
              <div class="form-group">
                <label>Nomor Telepon</label>
                <input type="text" name="phone" value="${s.phone || ''}" placeholder="0262-123456" />
              </div>
              <div class="form-group">
                <label>Nomor WhatsApp</label>
                <input type="text" name="whatsapp" value="${s.whatsapp || ''}" placeholder="628123456789" />
                <p class="form-hint">Format internasional tanpa + (contoh: 628123456789)</p>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" name="email" value="${s.email || ''}" placeholder="info@suzukimobilgarut.id" />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><span class="card-title">Media Sosial</span></div>
            <div class="card-body">
              <div class="form-group">
                <label><i class="fab fa-instagram" style="color: #e1306c"></i> Instagram Username</label>
                <input type="text" name="instagram" value="${s.instagram || ''}" placeholder="suzukimobilgarut" />
              </div>
              <div class="form-group">
                <label><i class="fab fa-facebook" style="color: #1877f2"></i> Facebook Username</label>
                <input type="text" name="facebook" value="${s.facebook || ''}" placeholder="suzukimobilgarut" />
              </div>
              <div class="form-group">
                <label><i class="fab fa-youtube" style="color: #ff0000"></i> YouTube Channel</label>
                <input type="text" name="youtube" value="${s.youtube || ''}" placeholder="suzukimobilgarut" />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><span class="card-title">Tampilan Website</span></div>
            <div class="card-body">
              <div class="form-row">
                <div class="form-group">
                  <label>Warna Utama</label>
                  <input type="color" name="primaryColor" value="${s.primaryColor || '#1a1a2e'}" />
                  <p class="form-hint">Warna navbar, footer, dll</p>
                </div>
                <div class="form-group">
                  <label>Warna Aksen</label>
                  <input type="color" name="accentColor" value="${s.accentColor || '#e8b84b'}" />
                  <p class="form-hint">Warna tombol, highlight, dll</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
          <button type="submit" class="btn btn-primary" style="padding: 12px 32px;">
            <i class="fas fa-save"></i> Simpan Pengaturan
          </button>
        </div>
      </form>
    `;
  } catch (err) {
    showError('Gagal memuat pengaturan');
  }
}

async function saveSettings(e) {
  e.preventDefault();
  const form = e.target;
  const data = {};
  new FormData(form).forEach((val, key) => { data[key] = val; });

  try {
    const res = await fetch(`${API}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error('Failed');
    showToast('Pengaturan berhasil disimpan', 'success');
  } catch (err) {
    showToast('Gagal menyimpan pengaturan', 'error');
  }
}

// ===== MODAL =====
function openModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('adminModalBody').innerHTML = bodyHtml;
  document.getElementById('adminModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('adminModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('adminModalClose').addEventListener('click', closeModal);
document.getElementById('adminModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// ===== TOAST =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
  toast.innerHTML = `<i class="fas fa-${icons[type] || 'info-circle'}"></i> ${message}`;
  
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showError(msg) {
  document.getElementById('mainContent').innerHTML = `
    <div class="empty-state">
      <i class="fas fa-exclamation-triangle" style="color: var(--danger)"></i>
      <p>${msg}</p>
      <button class="btn btn-outline" onclick="loadSection('${currentSection}')">Coba Lagi</button>
    </div>
  `;
}

// ===== HELPERS =====
function previewImage(input, previewId) {
  const preview = document.getElementById(previewId);
  if (!preview) return;

  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview" />`;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
