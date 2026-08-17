# Windows 11 Autounattend Generátor

Statikus React (Vite) SPA a Windows 11 25H2 `autounattend.xml` válaszfájl összeállításához.

- **Verzió:** `v20260630-1031`
- **Stack:** Vite + React 18, `lucide-react` ikonok, saját CSS design system
- **Deploy:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

## Fejlesztés

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

A build a `dist/` mappába kerül, `base: /22T3/` beállítással, hogy GitHub Pages alatt is működjön.

## Pages beállítás

Settings → Pages → Build and deployment → Source: **GitHub Actions**.
