
# Vignam Landing (TypeScript + React + Tailwind + React Three Fiber)

Pixel-accurate landing page scaffold for the assignment.

## Tech Stack
- React (Create React App) + TypeScript
- Tailwind CSS
- React Three Fiber + drei
- three + three-stdlib (EXRLoader)

## Getting Started

```bash
# 1) Install deps
npm install

# 2) Add provided assets (from Google Drive)
#    Place exactly as below:
#    - public/assets/model.glb
#    - public/assets/metal.exr

# 3) Run locally
npm start

# 4) Build for production
npm run build
```

## Deploy
- **Vercel**: Import the repo, set the framework as Create React App. Build command: `npm run build`, Output dir: `build`.
- **Netlify**: Build command: `npm run build`, Publish dir: `build`.

## Notes
- The Hero section renders the GLB with a metallic material and uses the `.exr` as the scene environment.
- The demo video section embeds: https://www.youtube.com/watch?v=E1czmX6bjFA&t=10s (starts at 10s).
- Remaining sections use dummy images and are fully responsive.
- `browserslist` and `react-scripts` are already configured in `package.json`.
