# JACK R — 3D Personal Portfolio

Personal portfolio for **JACK R**, an Electronics & Communication Engineering (B.E. ECE) student at Karunya Institute of Technology and Sciences, based in Tirunelveli, Tamil Nadu, India.

**Tagline:** Engineering Ideas. Designing Possibilities.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **3D Graphics:** Three.js + React Three Fiber + Drei
- **Styling:** Tailwind CSS v4
- **Motion & Scroll:** Framer Motion + GSAP + Lenis
- **Icons & Linting:** Lucide React + Oxlint

## Prerequisites (Windows 10 / 11)

- **Node.js** (LTS 20+ or 22+ recommended; includes `npm`)
- **Git for Windows** (required for pushing to GitHub)
- A modern browser with WebGL enabled (Edge, Chrome, or Firefox)

## Windows PowerShell Commands

Open **PowerShell** inside the `JACK_R_Portfolio` folder (or open the folder in VS Code and press ``Ctrl + ` ``):

### 1. Install Dependencies
```powershell
npm install
```

### 2. Run Development Server
```powershell
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

### 3. Lint Check
```powershell
npm run lint
```

### 4. Production Build
```powershell
npm run build
```
Compiles TypeScript (`tsc -b`) and builds optimized production assets into `dist/`.

### 5. Preview Production Build Locally
```powershell
npm run preview
```
Open **`http://localhost:4173/`** in your browser.

## Environment Variables

Copy `.env.example` to `.env` **only** if you want the contact form to POST to an external endpoint instead of opening a pre-filled `mailto:` email draft:

```powershell
Copy-Item .env.example .env
```

Never store private API keys or passwords in `.env` variables prefixed with `VITE_`.

## Upload to GitHub

```powershell
git init
git branch -M main
git add .
git commit -m "Initial commit: JACK R 3D portfolio"
git remote add origin https://github.com/YOUR_USERNAME/JACK_R_Portfolio.git
git push -u origin main
```

## Deploy to Vercel

1. Push the repository to GitHub (`.gitignore` automatically excludes `node_modules` and `dist`).
2. In Vercel, choose **Add New... -> Project** and import your GitHub repository.
3. Confirm build settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** *(Optional)* `VITE_CONTACT_ENDPOINT`
4. Click **Deploy**. Any future `git push origin main` automatically triggers a fresh Vercel deployment.
