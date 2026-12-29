# Favicon PT Adiya Cahaya Gemilang

Letakkan semua file (kecuali README) di root website (folder `public/`).

## Tag untuk <head>
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#141A66">
```

## Next.js (App Router)
Alternatif: taruh `favicon.ico` di `app/`, `android-chrome-512x512.png` sebagai `app/icon.png`, `apple-touch-icon.png` sebagai `app/apple-icon.png`, dan `site.webmanifest` sebagai `app/manifest.webmanifest`. Next.js akan membuat tag-nya otomatis.

## Catatan
- Ukuran 16px memakai versi sederhana (huruf A pada bentuk berlian) agar terbaca; ukuran 32px ke atas memakai logo penuh.
- Ikon maskable memakai latar putih dan logo di area aman, untuk Android.
- Logo asli berupa gambar raster, jadi tidak ada favicon.svg. Kalau ingin SVG, perlu logo versi vektor.
