# 🧠 Proyecto Emociones Mao · Atlas Neuroquímico 3D

Aplicación web interactiva en 3D desarrollada en el marco de la asignatura **Habilidades para la Vida: Descubriendo el Potencial del Ser Emocional, Afectivo, Cognitivo y Social – 52** (*Universidad del Valle*), enfocada en comprender la neurobiología de las emociones y su regulación para **Ser Funcional**.

- **Estudiante:** Mao Ying Gómez Uribe
- **Docente y Psicólogo:** Naquin Steven Llano Gallón

---

## 🌐 Ver la aplicación en línea (Link desplegado)

👉 **Abrir aplicación interactiva:** **[https://maoyinggomez.github.io/proyecto-emociones-mao/](https://maoyinggomez.github.io/proyecto-emociones-mao/)**

*(No requiere instalación; funciona directamente desde cualquier navegador moderno con soporte WebGL).*

---

## ✨ ¿Qué incluye la aplicación?

- **Cerebro Anatómico 360° en 3D:** Modelo interactivo (Three.js + GLTF) con giro libre, red neuronal Plexus y marcadores anatómicos en tiempo real.
- **8 Emociones Fundamentales:** *Alegría, Rabia, Compasión, Simpatía, Orgullo, Miedo, Tristeza y Gratitud*, con sus circuitos cerebrales, neurotransmisores/hormonas y efectos en cuerpo y mente.
- **Test Emocional Interactivo:** 10 situaciones cotidianas que iluminan el circuito activado en vivo y generan un **Mapa Neuro-Emocional 360°** personalizado.
- **Atlas 360° · Ser Funcional:** Ficha interactiva con 3 pestañas (*Química*, *Impacto* y *Ser Funcional*), estrategias prácticas de regulación y los aprendizajes clave de la materia.

---

## 🚀 Cómo ejecutar localmente

Requisitos: **Node.js 18+** y **npm**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/maoyinggomez/proyecto-emociones-mao.git
cd proyecto-emociones-mao

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo local
npm run dev
```

La aplicación abrirá en `http://127.0.0.1:5173/`.

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

---

## 📦 Despliegue automático en GitHub Pages

El proyecto cuenta con despliegue continuo configurado en [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Cada `git push` a la rama `main` ejecuta automáticamente el workflow **Deploy to GitHub Pages**.
2. GitHub Actions instala dependencias (`npm ci`), compila el proyecto (`npm run build`) y publica la carpeta `dist/` en GitHub Pages.
3. En unos segundos la versión actualizada queda disponible en:
   **https://maoyinggomez.github.io/proyecto-emociones-mao/**

> Si se clona o hace *fork* en otra cuenta, solo es necesario activar **Settings → Pages → Build and deployment → Source: GitHub Actions**.

---

## 🛠️ Tecnologías

- **React 18** + **Vite 6**
- **Three.js** (renderizado WebGL 3D, shaders GLSL personalizados y modelo anatómico `brain.glb`)
- **Tailwind CSS v4** + **Lucide React**
- **GitHub Actions** + **GitHub Pages**
