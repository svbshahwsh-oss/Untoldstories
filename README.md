# THE UNSENT CHAPTER

A cinematic, minimal personal letter website built with React, Vite, Framer Motion, and CSS 3D animations.

## Highlights

- **Cinematic Opening Sequence**: Full-screen dark atmosphere with film grain, subtle spotlight, floating dust particles, sequential titles, and smooth transition.
- **Interactive 3D Envelope**: Realistic ivory envelope with embossed gold wax seal, CSS 3D flap opening, emerging letter card, and camera-like zoom into the reading experience.
- **Verbatim Letter Reader**: Displays the complete original letter stored in `src/data/originalLetter.js` with zero edits, zero formatting changes, warm paper texture, reading progress indicator, and `localStorage` resume support.
- **Fragments of a Story**: Visual timeline referencing only moments, dates, and details explicitly present in the original letter.
- **Private Reply System**: Connected to Formspree via `VITE_FORMSPREE_ENDPOINT`. Validates empty messages, prevents duplicate submissions, never displays replies publicly, and shows honest success/error states.
- **Optional Ambient Sound**: Web Audio API warm cinematic drone — **never autoplays**, off by default, toggled cleanly by the user.
- **Accessibility & Responsiveness**: Full `prefers-reduced-motion` support and responsive layout across mobile (360px/390px), tablet (768px), laptop (1024px), and desktop (1440px).

## Project Structure

```text
the-unsent-chapter/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .env.example
├── public/
│   └── assets/
│       └── favicon.svg
├── scripts/
│   └── verify-letter.mjs
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   ├── originalLetter.js      # Unmodified original letter
    │   └── timelineData.js        # Timeline fragments sourced from the letter
    ├── components/
    │   ├── AmbientCanvas.jsx
    │   ├── CursorAura.jsx
    │   ├── Intro.jsx
    │   ├── Envelope.jsx
    │   ├── LetterReader.jsx
    │   ├── MemoryTimeline.jsx
    │   ├── ReplyForm.jsx
    │   └── Ending.jsx
    ├── utils/
    │   └── ambientAudio.js
    └── styles/
        ├── global.css
        └── animations.css
```

## Getting Started Locally

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

To verify the original letter integrity:

```bash
npm run verify:letter
```

To build for production:

```bash
npm run build
npm run preview
```

## Private Reply Backend Configuration (Formspree)

Replies are sent privately through [Formspree](https://formspree.io/) straight to your configured email address. They are **never** stored in the browser or displayed publicly.

1. Create a free account at [https://formspree.io/](https://formspree.io/).
2. Click **+ New Form** and set the destination email address where you want private replies delivered.
3. Copy the form endpoint URL, which looks like:
   ```text
   https://formspree.io/f/yourFormId
   ```
4. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
5. Add your endpoint URL:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
   ```
6. Restart the dev server (`npm run dev`).

> **Security note:** Formspree endpoints (`https://formspree.io/f/...`) are public submission URLs designed to be used in client-side forms. Never place private API keys, SMTP passwords, or secret tokens in `VITE_*` variables.

## Deploying to Vercel

1. Push this repository to GitHub (or import the folder via Vercel CLI).
2. Go to [https://vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Open **Settings → Environment Variables** and add:
   - Key: `VITE_FORMSPREE_ENDPOINT`
   - Value: `https://formspree.io/f/yourFormId`
5. Click **Deploy**.

### Deploying via Vercel CLI (Optional)

```bash
npm install -g vercel
vercel
vercel env add VITE_FORMSPREE_ENDPOINT
vercel --prod
```

## Preserving the Original Letter

`src/data/originalLetter.js` contains the exact original text supplied by the author. It is rendered verbatim with `white-space: pre-wrap` so spacing, punctuation, capitalization, and line breaks remain untouched.
