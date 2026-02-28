const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '../frontend')));

// Ensure directories exist
const uploadsDir = path.join(__dirname, 'uploads');
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Data file paths
const bannersFile = path.join(dataDir, 'banners.json');
const promosFile = path.join(dataDir, 'promos.json');
const carsFile = path.join(dataDir, 'cars.json');
const settingsFile = path.join(dataDir, 'settings.json');

// Initialize data files if not exist
function initDataFile(filePath, defaultData) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
  }
}

const defaultBanners = [
  {
    id: uuidv4(),
    title: "Suzuki Ertiga Hybrid",
    subtitle: "Efisiensi Terbaik untuk Keluarga Anda",
    description: "Dapatkan penawaran spesial dengan cicilan mulai dari Rp 3.500.000/bulan",
    buttonText: "Lihat Penawaran",
    buttonLink: "#cars",
    bgColor: "#1a1a2e",
    textColor: "#ffffff",
    accentColor: "#e8b84b",
    image: "",
    active: true,
    order: 1,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: "Suzuki Baleno",
    subtitle: "Sporty & Stylish",
    description: "Tampil percaya diri dengan desain modern. Harga mulai Rp 245.000.000",
    buttonText: "Test Drive Sekarang",
    buttonLink: "#contact",
    bgColor: "#16213e",
    textColor: "#ffffff",
    accentColor: "#e8b84b",
    image: "",
    active: true,
    order: 2,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: "Promo Akhir Tahun",
    subtitle: "Diskon Hingga 30 Juta",
    description: "Jangan lewatkan promo terbatas! Berlaku hingga akhir bulan ini",
    buttonText: "Klaim Promo",
    buttonLink: "#promos",
    bgColor: "#0f3460",
    textColor: "#ffffff",
    accentColor: "#e8b84b",
    image: "",
    active: true,
    order: 3,
    createdAt: new Date().toISOString()
  }
];

const defaultPromos = [
  {
    id: uuidv4(),
    title: "Promo Lebaran 2024",
    description: "Dapatkan diskon DP hingga Rp 15.000.000 untuk semua tipe Suzuki",
    discount: "DP Ringan",
    validUntil: "2024-12-31",
    badge: "HOT",
    badgeColor: "#e74c3c",
    active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: "Cicilan 0% 12 Bulan",
    description: "Nikmati cicilan 0% selama 12 bulan untuk pembelian Suzuki Ertiga",
    discount: "0% Bunga",
    validUntil: "2024-12-31",
    badge: "NEW",
    badgeColor: "#27ae60",
    active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    title: "Free Aksesoris",
    description: "Gratis aksesoris senilai Rp 5.000.000 untuk setiap pembelian unit baru",
    discount: "Free Gift",
    validUntil: "2024-12-31",
    badge: "PROMO",
    badgeColor: "#8e44ad",
    active: true,
    createdAt: new Date().toISOString()
  }
];

const defaultCars = [
  {
    id: uuidv4(),
    name: "Suzuki Ertiga",
    type: "MPV",
    price: "Rp 265.000.000",
    priceNumber: 265000000,
    description: "MPV keluarga dengan teknologi hybrid terdepan",
    features: ["7 Penumpang", "Hybrid Engine", "Auto AC", "Touchscreen Audio"],
    image: "",
    badge: "TERLARIS",
    badgeColor: "#e74c3c",
    active: true,
    order: 1,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Suzuki Baleno",
    type: "Hatchback",
    price: "Rp 245.000.000",
    priceNumber: 245000000,
    description: "Hatchback sporty dengan desain modern dan fitur lengkap",
    features: ["5 Penumpang", "1.5L Engine", "Cruise Control", "Apple CarPlay"],
    image: "",
    badge: "NEW",
    badgeColor: "#27ae60",
    active: true,
    order: 2,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Suzuki XL7",
    type: "SUV",
    price: "Rp 295.000.000",
    priceNumber: 295000000,
    description: "SUV tangguh dengan kapasitas 7 penumpang dan ground clearance tinggi",
    features: ["7 Penumpang", "4WD Option", "Panoramic Roof", "360 Camera"],
    image: "",
    badge: "POPULER",
    badgeColor: "#e8b84b",
    active: true,
    order: 3,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Suzuki Ignis",
    type: "City Car",
    price: "Rp 195.000.000",
    priceNumber: 195000000,
    description: "City car kompak dengan gaya unik dan lincah di perkotaan",
    features: ["5 Penumpang", "1.2L Engine", "Compact Design", "Fuel Efficient"],
    image: "",
    badge: "",
    badgeColor: "",
    active: true,
    order: 4,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Suzuki Jimny",
    type: "Off-Road",
    price: "Rp 385.000.000",
    priceNumber: 385000000,
    description: "Legenda off-road yang kini hadir dengan desain retro modern",
    features: ["4 Penumpang", "4WD", "Ladder Frame", "Off-Road Ready"],
    image: "",
    badge: "EKSKLUSIF",
    badgeColor: "#2c3e50",
    active: true,
    order: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Suzuki S-Presso",
    type: "City Car",
    price: "Rp 165.000.000",
    priceNumber: 165000000,
    description: "Mini SUV dengan tampilan gagah dan harga terjangkau",
    features: ["5 Penumpang", "1.0L Engine", "High Seating", "Fuel Efficient"],
    image: "",
    badge: "HEMAT",
    badgeColor: "#16a085",
    active: true,
    order: 6,
    createdAt: new Date().toISOString()
  }
];

const defaultSettings = {
  dealerName: "Suzuki Mobil Garut",
  dealerTagline: "Dealer Resmi Suzuki Terpercaya",
  address: "Jl. Ahmad Yani No. 123, Garut, Jawa Barat 44151",
  phone: "0262-123456",
  whatsapp: "628123456789",
  email: "info@suzukimobilgarut.id",
  openHours: "Senin - Sabtu: 08.00 - 17.00 WIB",
  instagram: "suzukimobilgarut",
  facebook: "suzukimobilgarut",
  youtube: "suzukimobilgarut",
  googleMapsEmbed: "",
  primaryColor: "#1a1a2e",
  accentColor: "#e8b84b",
  updatedAt: new Date().toISOString()
};

initDataFile(bannersFile, defaultBanners);
initDataFile(promosFile, defaultPromos);
initDataFile(carsFile, defaultCars);
initDataFile(settingsFile, defaultSettings);

// Helper functions
function readData(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    return [];
  }
}

function writeData(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// ==================== BANNER ROUTES ====================

// GET all banners
app.get('/api/banners', (req, res) => {
  const banners = readData(bannersFile);
  const active = req.query.active;
  if (active === 'true') {
    return res.json(banners.filter(b => b.active).sort((a, b) => a.order - b.order));
  }
  res.json(banners.sort((a, b) => a.order - b.order));
});

// GET single banner
app.get('/api/banners/:id', (req, res) => {
  const banners = readData(bannersFile);
  const banner = banners.find(b => b.id === req.params.id);
  if (!banner) return res.status(404).json({ error: 'Banner not found' });
  res.json(banner);
});

// POST create banner
app.post('/api/banners', upload.single('image'), (req, res) => {
  const banners = readData(bannersFile);
  const newBanner = {
    id: uuidv4(),
    title: req.body.title || '',
    subtitle: req.body.subtitle || '',
    description: req.body.description || '',
    buttonText: req.body.buttonText || 'Lihat Selengkapnya',
    buttonLink: req.body.buttonLink || '#',
    bgColor: req.body.bgColor || '#1a1a2e',
    textColor: req.body.textColor || '#ffffff',
    accentColor: req.body.accentColor || '#e8b84b',
    image: req.file ? `/uploads/${req.file.filename}` : '',
    active: req.body.active !== 'false',
    order: banners.length + 1,
    createdAt: new Date().toISOString()
  };
  banners.push(newBanner);
  writeData(bannersFile, banners);
  res.status(201).json(newBanner);
});

// PUT update banner
app.put('/api/banners/:id', upload.single('image'), (req, res) => {
  const banners = readData(bannersFile);
  const index = banners.findIndex(b => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Banner not found' });

  const updated = {
    ...banners[index],
    title: req.body.title !== undefined ? req.body.title : banners[index].title,
    subtitle: req.body.subtitle !== undefined ? req.body.subtitle : banners[index].subtitle,
    description: req.body.description !== undefined ? req.body.description : banners[index].description,
    buttonText: req.body.buttonText !== undefined ? req.body.buttonText : banners[index].buttonText,
    buttonLink: req.body.buttonLink !== undefined ? req.body.buttonLink : banners[index].buttonLink,
    bgColor: req.body.bgColor !== undefined ? req.body.bgColor : banners[index].bgColor,
    textColor: req.body.textColor !== undefined ? req.body.textColor : banners[index].textColor,
    accentColor: req.body.accentColor !== undefined ? req.body.accentColor : banners[index].accentColor,
    active: req.body.active !== undefined ? req.body.active !== 'false' : banners[index].active,
    updatedAt: new Date().toISOString()
  };

  if (req.file) {
    // Delete old image
    if (banners[index].image) {
      const oldPath = path.join(__dirname, banners[index].image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    updated.image = `/uploads/${req.file.filename}`;
  }

  banners[index] = updated;
  writeData(bannersFile, banners);
  res.json(updated);
});

// DELETE banner
app.delete('/api/banners/:id', (req, res) => {
  const banners = readData(bannersFile);
  const index = banners.findIndex(b => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Banner not found' });

  if (banners[index].image) {
    const imgPath = path.join(__dirname, banners[index].image);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
  }

  banners.splice(index, 1);
  writeData(bannersFile, banners);
  res.json({ message: 'Banner deleted' });
});

// ==================== PROMO ROUTES ====================

app.get('/api/promos', (req, res) => {
  const promos = readData(promosFile);
  const active = req.query.active;
  if (active === 'true') {
    return res.json(promos.filter(p => p.active));
  }
  res.json(promos);
});

app.get('/api/promos/:id', (req, res) => {
  const promos = readData(promosFile);
  const promo = promos.find(p => p.id === req.params.id);
  if (!promo) return res.status(404).json({ error: 'Promo not found' });
  res.json(promo);
});

app.post('/api/promos', (req, res) => {
  const promos = readData(promosFile);
  const newPromo = {
    id: uuidv4(),
    title: req.body.title || '',
    description: req.body.description || '',
    discount: req.body.discount || '',
    validUntil: req.body.validUntil || '',
    badge: req.body.badge || '',
    badgeColor: req.body.badgeColor || '#e74c3c',
    active: req.body.active !== false,
    createdAt: new Date().toISOString()
  };
  promos.push(newPromo);
  writeData(promosFile, promos);
  res.status(201).json(newPromo);
});

app.put('/api/promos/:id', (req, res) => {
  const promos = readData(promosFile);
  const index = promos.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Promo not found' });

  promos[index] = {
    ...promos[index],
    ...req.body,
    id: promos[index].id,
    updatedAt: new Date().toISOString()
  };
  writeData(promosFile, promos);
  res.json(promos[index]);
});

app.delete('/api/promos/:id', (req, res) => {
  const promos = readData(promosFile);
  const index = promos.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Promo not found' });
  promos.splice(index, 1);
  writeData(promosFile, promos);
  res.json({ message: 'Promo deleted' });
});

// ==================== CARS ROUTES ====================

app.get('/api/cars', (req, res) => {
  const cars = readData(carsFile);
  const active = req.query.active;
  if (active === 'true') {
    return res.json(cars.filter(c => c.active).sort((a, b) => a.order - b.order));
  }
  res.json(cars.sort((a, b) => a.order - b.order));
});

app.get('/api/cars/:id', (req, res) => {
  const cars = readData(carsFile);
  const car = cars.find(c => c.id === req.params.id);
  if (!car) return res.status(404).json({ error: 'Car not found' });
  res.json(car);
});

app.post('/api/cars', upload.single('image'), (req, res) => {
  const cars = readData(carsFile);
  const features = req.body.features ? 
    (Array.isArray(req.body.features) ? req.body.features : req.body.features.split(',').map(f => f.trim())) 
    : [];
  
  const newCar = {
    id: uuidv4(),
    name: req.body.name || '',
    type: req.body.type || '',
    price: req.body.price || '',
    priceNumber: parseInt(req.body.priceNumber) || 0,
    description: req.body.description || '',
    features: features,
    image: req.file ? `/uploads/${req.file.filename}` : '',
    badge: req.body.badge || '',
    badgeColor: req.body.badgeColor || '',
    active: req.body.active !== 'false',
    order: cars.length + 1,
    createdAt: new Date().toISOString()
  };
  cars.push(newCar);
  writeData(carsFile, cars);
  res.status(201).json(newCar);
});

app.put('/api/cars/:id', upload.single('image'), (req, res) => {
  const cars = readData(carsFile);
  const index = cars.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Car not found' });

  const features = req.body.features ? 
    (Array.isArray(req.body.features) ? req.body.features : req.body.features.split(',').map(f => f.trim())) 
    : cars[index].features;

  const updated = {
    ...cars[index],
    name: req.body.name !== undefined ? req.body.name : cars[index].name,
    type: req.body.type !== undefined ? req.body.type : cars[index].type,
    price: req.body.price !== undefined ? req.body.price : cars[index].price,
    priceNumber: req.body.priceNumber !== undefined ? parseInt(req.body.priceNumber) : cars[index].priceNumber,
    description: req.body.description !== undefined ? req.body.description : cars[index].description,
    features: features,
    badge: req.body.badge !== undefined ? req.body.badge : cars[index].badge,
    badgeColor: req.body.badgeColor !== undefined ? req.body.badgeColor : cars[index].badgeColor,
    active: req.body.active !== undefined ? req.body.active !== 'false' : cars[index].active,
    updatedAt: new Date().toISOString()
  };

  if (req.file) {
    if (cars[index].image) {
      const oldPath = path.join(__dirname, cars[index].image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    updated.image = `/uploads/${req.file.filename}`;
  }

  cars[index] = updated;
  writeData(carsFile, cars);
  res.json(updated);
});

app.delete('/api/cars/:id', (req, res) => {
  const cars = readData(carsFile);
  const index = cars.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Car not found' });

  if (cars[index].image) {
    const imgPath = path.join(__dirname, cars[index].image);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
  }

  cars.splice(index, 1);
  writeData(carsFile, cars);
  res.json({ message: 'Car deleted' });
});

// ==================== SETTINGS ROUTES ====================

app.get('/api/settings', (req, res) => {
  const settings = readData(settingsFile);
  res.json(settings);
});

app.put('/api/settings', (req, res) => {
  const settings = readData(settingsFile);
  const updated = {
    ...settings,
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  writeData(settingsFile, updated);
  res.json(updated);
});

// ==================== UPLOAD ROUTE ====================

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

// Serve frontend
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Suzuki Mobil Garut Server running on http://localhost:${PORT}`);
  console.log(`📊 Admin Panel: http://localhost:${PORT}/admin/`);
});
