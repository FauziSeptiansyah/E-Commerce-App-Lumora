# Lumora App

Lumora mobile app, built with Expo SDK 58, Expo Router, NativeWind and TypeScript.
Data is still static; there is no backend yet.

## Getting started

```bash
npm install
npx expo start
```

## Structure

```
assets/            images and fonts
src/
  app/             screens (file-based routing)
  components/      shared layout components (headers)
  features/        domain components: account, catalog, home, order
  data/            static data
  i18n/            translation provider and messages (id, en)
  lib/             price and date helpers
```

## Languages

Indonesian (default) and English. The choice is saved on the device.
Add each new key to both `src/i18n/messages/id.json` and `en.json`, then use it with `t("namespace.key")`.

## Checks

```bash
npx tsc --noEmit
npm run lint
npx expo-doctor
```

## Backend

Data katalog, akun, dan pesanan datang dari backend `lumora-api` (`../lumora-api`), yang harus berjalan lebih dulu.

```bash
cp .env.example .env.local   # EXPO_PUBLIC_API_URL
```

Emulator Android memakai `http://10.0.2.2:8080`; HP asli memakai IP laptop. Token masuk disimpan di SecureStore perangkat. Tidak ada lagi data contoh lokal; tipe kontrak ada di `src/types/contract.ts` (dihasilkan `npm run sync` di Data-Contract-Lumora).

## Hak cipta

© 2026 Fauzi Septiansyah dan kontributor. Semua hak dilindungi. Kode ini hanya untuk dilihat, tidak boleh disalin, diubah, disebarkan, atau digunakan ulang tanpa izin tertulis.
