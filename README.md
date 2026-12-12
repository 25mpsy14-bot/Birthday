# THE LEGEND — An Extraordinary Cinematic Interactive Birthday Website

> *"An unusual transmission has arrived. This universe has been created for someone special."*

A bespoke, cinematic, futuristic web experience designed exclusively to celebrate a legendary person on their birthday. Combines high-end typography, WebGL 3D starfields and constellations, gaming-style character cards, interactive polaroid multiverse archives, a playful 5-question side-quest challenge, and an emotional handwritten letter finale with celebratory fireworks.

---

## 🌟 Live Experience Scenes

1. **Scene 01: The Unknown Transmission**
   - Mysterious cosmic signal animation with live sound waves and particle beacon.
   - Dynamic recipient name revelation with cinematic warp transition into the universe.
2. **Scene 02: The Main Character Reveal**
   - Full-screen dramatic hero portrait featuring interactive 3D gyroscope tilt, depth parallax, and chapter milestone badging.
3. **Scene 03: The Player Profile**
   - Cyberpunk RPG character card showcasing humor, confidence, intelligence, loyalty, and main-character energy stats with unlockable achievements.
4. **Scene 04: The Memory Multiverse**
   - Asymmetric floating Polaroid-inspired gallery with filterable timeline tags, 3D hover states, and full-screen image lightbox modal.
5. **Scene 05: The Side Quest**
   - Fully interactive 5-question birthday quiz with instant witty commentary, dynamic progress tracking, score calculation, and animated golden trophy unlock.
6. **Scene 06: The Galaxy of Good Things**
   - Interactive Three.js 3D cosmos featuring 3,500+ stars, orbital drifting, and 8 clickable glowing constellations revealing customized birthday wishes.
7. **Scene 07: The Secret Easter Egg**
   - A hidden rotating cosmic relic tucked away in deep space that unlocks a classified personal tribute when discovered.
8. **Scene 08: The Letter**
   - Atmospheric floating wax-sealed envelope that opens to reveal an authentic, heartfelt personal letter with elegant serif typography and staggered paragraph reveals.
9. **Scene 09: The Grand Finale**
   - Grand celebration with multi-colored celebratory fireworks, confetti particle explosions, shareable WhatsApp link copy, and seamless universe replay.
10. **Bonus Features**:
    - Generative Web Audio API ambient celestial soundtrack & futuristic sound effects (zero broken 404 audio assets).
    - Custom desktop trailing neon cursor (automatically disabled on touch devices for silky mobile performance).
    - Cosmic HUD header with section spy tracking and mobile drawer menu.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have **Node.js (v18+)** installed.

### 2. Development Server
Run the local development server:
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Production Build
Compile optimized production assets:
```bash
npm run build
```
Preview the built production site locally:
```bash
npm run preview
```

---

## 🎨 How to Personalize Everything (In 1 File!)

All personal information, images, quizzes, wishes, and stories are centralized inside:
```
src/data/birthdayConfig.ts
```

### 1. Change the Recipient's Name & Age
Open `src/data/birthdayConfig.ts` and modify:
```typescript
name: "JULIAN",          // Recipient's display name
nickname: "Jules",       // Friendly nickname
age: 21,                 // Current birthday age / level
birthDate: "November 4", // Birthday date
tagline: "ANOTHER YEAR. ANOTHER LEVEL. STILL LEGENDARY.",
```

### 2. Replace Photographs
You can place your photos directly inside the `public/images/` folder (e.g. `public/images/hero.jpg`) or provide direct image URLs:
```typescript
heroImage: "/images/hero.jpg", // Or https://...
characterAvatar: "/images/avatar.jpg",
```

### 3. Edit Memories (Scene 04)
Add or customize items in the `memories` array:
```typescript
{
  id: "mem-1",
  image: "/images/memory-1.jpg",
  caption: "The Midnight City Drive",
  date: "Summer Nights",
  description: "Music turned all the way up, windows down, laughing until our stomachs hurt.",
  tag: "ADVENTURE"
}
```

### 4. Edit Personality Stats & Achievements (Scene 03)
Adjust the sliders (0-100) and badges:
```typescript
personality: {
  humor: 99,
  confidence: 96,
  intelligence: 94,
  loyalty: 100,
  adventure: 98,
  mainCharacterEnergy: 100,
}
```

### 5. Customize the Side Quest Challenge (Scene 05)
Change questions, answer choices, and correct indices in the `quiz` array inside `birthdayConfig.ts`.

### 6. Edit Constellation Wishes & Easter Egg (Scene 06 & 07)
Modify the messages revealed when touching the stars in `galaxyWishes`, or edit the confidential tribute in `secretEasterEgg`.

### 7. Edit the Heartfelt Letter (Scene 08)
Update the paragraphs, salutation, and signature in `letter`:
```typescript
letter: {
  salutation: "Dear Julian,",
  intro: "...",
  paragraphs: [
    "Paragraph 1...",
    "Paragraph 2...",
  ],
  closing: "With absolute respect and love,",
  signature: "Your Friends",
  date: "November 4, 2026"
}
```

---

## 🎵 Audio & Music

- The website includes a built-in procedural Web Audio API celestial harmonic synthesizer that plays an ambient, ethereal soundtrack when the user enters or clicks the music widget.
- To use your own custom MP3 soundtrack:
  1. Drop your `.mp3` file into `public/audio/soundtrack.mp3`.
  2. The audio player will automatically stream your track with full volume, mute, and play/pause controls.

---

## 🚢 Free Deployment to Vercel or Netlify

### Deploy with Vercel CLI:
```bash
npx vercel
```
Or push this repository to GitHub and import it on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com). It will automatically detect Vite and configure the build command `npm run build` and publish directory `dist`.

---

## 📱 Mobile-First Quality Assurance

- Fully responsive across smartphones (iPhone, Android, Samsung), tablets, and widescreen desktop displays.
- Touch events handled natively for 3D galaxies, quiz cards, lightbox modals, and audio controls.
- Complete Open Graph & WhatsApp sharing preview metadata configured in `index.html`.

