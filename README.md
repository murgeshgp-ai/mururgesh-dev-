# Murgesh Pasarada — Portfolio

Personal developer portfolio built with React, Vite, Tailwind CSS v4, and Lucide React.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite`)
- **Icons**: Lucide React
- **Fonts**: Space Grotesk (headings) + Inter (body) via Google Fonts

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx        # Fixed navigation with active section tracking
│   ├── Hero.tsx          # Landing section with typing effect
│   ├── About.tsx         # About me section
│   ├── Skills.tsx        # Technical skills by category
│   ├── Projects.tsx      # Featured project cards
│   ├── Hackathons.tsx    # Hackathon experience timeline
│   ├── Education.tsx     # Academic background timeline
│   ├── Contact.tsx       # Contact section with form
│   ├── Footer.tsx        # Site footer
│   └── SectionHeader.tsx # Reusable section heading component
├── data/
│   └── portfolio.ts      # ← All content lives here. Edit this to update the site.
├── hooks/
│   ├── useIntersectionObserver.ts  # Scroll-triggered entrance animations
│   └── useActiveSection.ts         # Navbar active state tracking
├── App.tsx
├── main.tsx
├── index.css             # Global styles + Tailwind
└── vite-env.d.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Install

```bash
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` is needed because `@vitejs/plugin-react` v4 specifies Vite 4–7 as a peer while this project uses Vite 8.

### Development

```bash
npm run dev
```

Starts the dev server at [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
```

Output is placed in `dist/`.

### Preview Production Build

```bash
npm run preview
```

## Customisation

All content — projects, skills, education, hackathons and personal info — is centralised in **`src/data/portfolio.ts`**.

### Add a profile photo

1. Place your photo in `public/` or `src/assets/`.
2. Open `src/components/Hero.tsx`.
3. Find the `<div>` with the `MP` initials placeholder and replace it with:
   ```tsx
   <img src="/your-photo.jpg" alt="Murgesh Pasarada" className="w-full h-full object-cover" />
   ```

### Add project GitHub/demo links

In `src/data/portfolio.ts`, find the project and set `repoUrl` and/or `demoUrl`:

```ts
repoUrl: 'https://github.com/murgeshgp-ai/your-repo',
demoUrl: 'https://your-demo.vercel.app',
```

### Add a resume link

In `src/data/portfolio.ts`, set:

```ts
resumeUrl: 'https://your-resume-link.pdf',
```

Or place the PDF in `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`.

### Add more hackathons

Append a new object to the `hackathons` array in `src/data/portfolio.ts`.

## Deployment

### Vercel (recommended)

1. Push to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite**. No other changes needed.
4. Deploy.

`vercel.json` is already configured with SPA rewrite rules.

### Netlify

1. Push to GitHub.
2. Import at [app.netlify.com](https://app.netlify.com).
3. Build command: `npm run build`, publish directory: `dist`.
4. Deploy.

`netlify.toml` is already configured.

## Contact Form

The contact form validates inputs client-side but does not send emails — no backend service is currently configured. It honestly tells visitors to use the email address directly. To enable email sending, integrate a service such as:

- [EmailJS](https://www.emailjs.com/) (client-side, no backend needed)
- [Resend](https://resend.com/) + a Vercel/Netlify serverless function
- [Formspree](https://formspree.io/)

## License

Personal portfolio — all rights reserved. Do not reuse as a template without permission.
