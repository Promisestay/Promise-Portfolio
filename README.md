# Promise Morolake Oluwalade — Developer Portfolio

Personal portfolio website for **Promise Morolake Oluwalade**, a Frontend Developer and aspiring AI Engineer based in Nigeria. Built with a minimal monochrome aesthetic, light/dark theme switching, subtle motion, and responsive accessibility across desktop, tablet, and mobile devices.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript)
- **UI & Styling:** [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (`reducedMotion="user"` enabled)
- **Icons:** [Lucide React](https://lucide.dev/) & custom SVG brand icons
- **Fonts:** `Geist` & `Geist_Mono` via `next/font/google`

## Features

- **Light & Dark Mode Toggle:** Persisted in `localStorage` with system preference detection and a pre-hydration theme initialization script to avoid theme flashing.
- **Featured Projects:** Showcases **SupportIQ AI**, **Eco-Route Logistics**, **Order Management Platform (Manage)**, **Synapse**, and **TechHub BOUESTI**, with live demo and repository links (or clear pending placeholders where links are omitted).
- **Experience & Credentials:** Highlights leadership roles at **TechHub BOUESTI** and **GDGoC BOUESTI**, community involvement, **B.Sc. Computer Science** (BOUESTI), and AI certifications.
- **Interactive Contact Section:** Includes one-click email copying, social links, and a client-side validated contact form that prepares a pre-filled `mailto:` message.
- **Downloadable Resume:** Direct PDF resume download from both the Hero and Education sections (`public/Promise_Oluwalade_Resume.pdf`).
- **SEO & Accessibility:** Semantic landmarks, skip-to-content link, keyboard-accessible navigation drawer, Open Graph & Twitter metadata, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
├── public/
│   └── Promise_Oluwalade_Resume.pdf
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.tsx
    │   │   └── Navbar.tsx
    │   ├── providers/
    │   │   └── ThemeProvider.tsx
    │   ├── sections/
    │   │   ├── About.tsx
    │   │   ├── Contact.tsx
    │   │   ├── Education.tsx
    │   │   ├── Experience.tsx
    │   │   ├── Hero.tsx
    │   │   ├── Projects.tsx
    │   │   └── Skills.tsx
    │   └── ui/
    │       ├── BrandIcons.tsx
    │       ├── MotionPrimitives.tsx
    │       ├── ProjectCard.tsx
    │       └── SectionHeading.tsx
    └── data/
        └── portfolio.ts
```

## Getting Started

### Prerequisites

- Node.js (v20+ / v22+)
- npm

### Installation & Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the production application and static routes |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint checks across the codebase |

## Customization

- **Portfolio Content & Links:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your bio, skills, project details, live/GitHub URLs, experience, education, or `siteUrl` for SEO metadata.
- **Resume PDF:** Replace `public/Promise_Oluwalade_Resume.pdf` with your latest exported CV while keeping the same filename (or update `SITE_CONFIG.resumePath` in `src/data/portfolio.ts`).

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import the project in Vercel and deploy with default Next.js build settings.
3. Update `SITE_CONFIG.siteUrl` in `src/data/portfolio.ts` to match your production domain so `sitemap.xml`, `robots.txt`, and Open Graph metadata point to the live URL.

## Contact

- **Email:** [oluwalademorolake@gmail.com](mailto:oluwalademorolake@gmail.com)
- **GitHub:** [github.com/Promisestay](https://github.com/Promisestay)
- **LinkedIn:** [linkedin.com/in/oluwalade-promise-b80645298](https://linkedin.com/in/oluwalade-promise-b80645298)
