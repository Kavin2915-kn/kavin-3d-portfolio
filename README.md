# Kavin M — Premium 3D AI Engineer Portfolio

Interactive 3D personal portfolio built with **React, Vite, TypeScript, Tailwind CSS, Three.js, React Three Fiber, @react-three/drei, Motion, and Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Personal Details

All personal info, email, phone, GitHub, LinkedIn, resume paths, skills, projects, certifications, hackathons, and education live in a single centralized config file:

- `src/data/portfolioConfig.ts`

## Updating Media & Documents

- **Portrait Photo:** `public/images/profile.png`
- **Project Covers:** `public/images/retinai-cover.png`, `public/images/calculator-cover.png`
- **Resume PDF:** `public/files/resume.pdf` (both Download and Open buttons use this real PDF)
- **Local Certificates (Optional):** Place PDF/image files in `public/certificates/` and add `localFile: '/certificates/your-file.pdf'` to the matching entry in `src/data/portfolioConfig.ts` so they preview inside the built-in modal viewer.

## Notes on Links

- **Certificates Google Drive folder:** Ensure folder sharing permissions are set to *"Anyone with the link can view"* so recruiters can view every certificate.
- **Resume Google Drive mirror:** Update `resume.driveUrl` in `src/data/portfolioConfig.ts` to a direct shareable Drive file URL if you want an external mirror alongside the bundled PDF.
- **Contact Form:** Performs full client-side validation and opens a pre-filled `mailto:` draft (plus a clipboard copy option). To enable direct server-side email delivery, connect a service like Formspree or EmailJS via `contact.formEndpoint`.

## Deploy Free on Vercel

1. Push this repository to GitHub (`https://github.com/Kavin2915-kn`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects **Vite** (`npm run build`, output `dist/`) using the included `vercel.json`.
4. Click **Deploy**.
