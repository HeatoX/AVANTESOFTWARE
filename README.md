# AVANTE — Software Store

Página web estática con estética Matrix/Cyberpunk para exhibir y vender software profesional.

## 🚀 Deploy en GitHub Pages

1. Crear repositorio en GitHub
2. Subir todos los archivos:
   ```bash
   git init
   git add .
   git commit -m "AVANTE Software Store"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```
3. En GitHub → Settings → Pages → Source: `main` branch → Save
4. Tu sitio estará en: `https://TU_USUARIO.github.io/TU_REPO/`

## 🚀 Deploy en Vercel

1. Instalar Vercel CLI: `npm i -g vercel`
2. En la carpeta del proyecto: `vercel`
3. Seguir las instrucciones

## 📁 Estructura

```
├── index.html          → Página principal
├── css/style.css       → Estilos Matrix/Cyberpunk
├── js/app.js           → Matrix rain + interacciones
├── assets/products/    → Imágenes de cada producto
└── pdfs/               → Manuales PDF
```

## ✏️ Editar Productos

Los productos se definen en `js/app.js` en el array `products`. Cada producto tiene:
- `name`, `tagline`, `description`
- `price` (número en USD)
- `image` (ruta a imagen)
- `pdf` (ruta a PDF o null)
- `downloadUrl` (link de Google Drive)
- `features` (array de características)
- `category` (categoría del producto)
