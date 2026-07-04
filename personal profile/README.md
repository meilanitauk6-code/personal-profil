# Mey Portfolio - Personal Website

Aplikasi portfolio personal website Mey menggunakan React Native + Expo Metro bundler.

## Instalasi

1. **Clone atau buka folder proyek** di terminal:
```bash
cd "c:\Users\meila\OneDrive\personal profile"
```

2. **Install dependencies**:
```bash
npm install
```

Atau jika menggunakan yarn:
```bash
yarn install
```

## Menjalankan Aplikasi

### Mode Web (di browser)
```bash
npm run web
```

Ini akan membuka aplikasi di browser default Anda di `http://localhost:19006`

### Mode Development (Expo CLI)
```bash
npm start
```

Kemudian pilih opsi:
- `w` untuk web
- `a` untuk Android
- `i` untuk iOS

## Struktur Proyek

```
personal profile/
├── App.js                 # Main application component
├── index.js              # Entry point untuk Expo
├── app.json             # Expo configuration
├── package.json         # Project dependencies
├── babel.config.js      # Babel configuration
├── image/
│   └── fotoprofil.web.png  # Profile photo
└── index.html          # Legacy HTML (dapat diabaikan)
```

## Features

- ✅ Responsive design
- ✅ Dark theme with gradient background
- ✅ Tab navigation (Home, Profil, Tentang Saya, Kontak)
- ✅ Profile photo display
- ✅ Contact links (email, phone, Instagram)
- ✅ Running on Metro bundler (Expo)

## Teknologi

- **React Native** - UI framework
- **Expo** - React Native framework
- **Metro** - Bundler
- **React Native Web** - Web support

## Troubleshooting

### Jika ada error saat `npm run web`:

1. Clear cache Expo:
```bash
expo web --clear
```

2. Clear node_modules dan reinstall:
```bash
rm -r node_modules
npm install
```

3. Update Expo CLI:
```bash
npm install -g expo-cli@latest
```

### Jika port 19006 sudah terpakai:
```bash
npm run web -- --port 3000
```

## Kontribusi

Edit file `App.js` untuk mengubah konten dan styling.

## License

© 2024 Mey - Universitas Mahasaraswati
