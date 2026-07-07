# Devansh Gupta — Portfolio

React + Vite + Tailwind CSS + Three.js + GSAP se bana dark, Sheryians-inspired portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output `dist/` folder mein aa jayega — isi ko Vercel/Netlify pe deploy karna hai (jaisa tera CollegeBuddy hai).

## Deploy (Vercel)

```bash
npm install -g vercel
vercel
```

Ya bas GitHub pe push kar ke Vercel dashboard se "Import Project" kar de — auto-detect ho jayega (Vite framework).

## Cheezein jo tujhe khud add karni hain

1. **Resume** — `public/resume.pdf` file daal de (abhi placeholder hai). Download button already usi path se link hai (`src/data/portfolio.js` → `resumeUrl`).
2. **Project screenshots** — Images ko `src/assets/` mein daal ke `src/data/portfolio.js` ke andar har project ke `image` field mein import path daal de. Jab tak nahi daalte, clean placeholder card dikhega.
3. **Content edit** — Sara text (bio, projects, skills, achievements) ek hi jagah hai: `src/data/portfolio.js`. Yahi file edit karke sab kuch update ho jayega, kisi component ko touch karne ki zaroorat nahi.

## Structure

```
src/
  components/        -> har section ek component
  data/portfolio.js  -> saara real content yahin hai
  index.css          -> theme, fonts, animations
```

## Notes

- Custom cursor sirf desktop pe chalta hai (mobile pe normal cursor).
- Three.js background hero section mein hai — mouse move pe halka react karta hai.
- Scroll animations GSAP ScrollTrigger se hain (`Reveal.jsx` component).
- Reduced-motion preference respect karta hai (accessibility).
