# Jigar Shah — Interactive 3D Full-Stack Developer Portfolio (Next.js)

A modular Next.js (App Router + TypeScript + Tailwind CSS) 3D interactive developer portfolio built with a strict `#080808` (Obsidian), `#CDCBCA` (Platinum), and `#D41514` (Crimson) design system and zero heavy WebGL/Three.js overhead (powered by custom HTML5 3D Canvas engines).

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Run the development server**
   ```bash
   npm run dev
   ```
3. **Build for production**
   ```bash
   npm run build
   npm start
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Libraries Used
- **Next.js 15** (App Router & `next/font/google`)
- **React 19**
- **TypeScript**
- **Tailwind CSS 3**
- **lucide-react** (Icons)

## Changelog (v7)
- Hero: Geodesic Core only (shape switcher removed); tech-stack labels orbit the core in 3D; render loop pauses off-screen and honours `prefers-reduced-motion`.
- Projects: Meme Generation and Power BI dashboard removed (data + images). Cards now show image, title, one-line blurb, up to 4 tech chips and actions; full details live in the modal.
- Filters are generated from the projects that exist; scrollable on mobile.
- Navbar no longer overlaps the hero location badge; hero buttons/title scale down on small screens.
- Visible keyboard focus, reduced-motion support for reveals and marquee.

To edit card copy, change `blurb` and `cardTech` per project in `src/data/portfolio.ts`.
