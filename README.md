# Bankruptcy UK

🌐 **Live site:** [bankruptcyuk.netlify.app](https://bankruptcyuk.netlify.app/)

Marketing website for Bankruptcy UK — a multi-page site presenting the service, its process and its fees, built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Pages

- **Home** — introduction and overview of the service
- **About** — background information
- **Bankruptcy** — information about the bankruptcy service
- **Business Solutions** — options for businesses
- **Service Fees** — fee information
- **Contact** — contact page
- **Privacy Policy**, **Terms & Conditions** and **Disclaimer** — legal pages

## Tech stack

- **Next.js 15** (App Router) with **React 19**
- **TypeScript**
- **Tailwind CSS v4**, configured CSS-first in `src/app/globals.css`
- **Google Fonts** — Playfair Display for display headings and Inter for body text, loaded through `next/font/google` in `src/app/layout.tsx`

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Other scripts

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Styling notes

Tailwind CSS v4 is configured CSS-first in `src/app/globals.css`: the file imports `tailwindcss` and declares the theme tokens there, rather than using a separate Tailwind config file.
