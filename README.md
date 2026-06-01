# 🤱 Abarna's Pregnancy Journey

A personal pregnancy tracker built with React + Vite, installable as a PWA on any phone.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key (for the Reports analyser)
```bash
cp .env.example .env
# Open .env and paste your key from https://console.anthropic.com
```

### 3. Run on your phone (same Wi-Fi)
```bash
npm run dev
```
Vite will print a **Network** URL like `http://192.168.1.x:5173`.  
Open that on your phone — it works instantly, no install needed.

---

## 📱 Install as a phone app (PWA)

After running `npm run build` and deploying (see below), open the URL in your phone browser:

- **Android (Chrome):** tap the ⋮ menu → *Add to Home screen*
- **iPhone (Safari):** tap the Share icon → *Add to Home Screen*

The app opens fullscreen like a native app, with your custom rose icon.

---

## ☁️ Deploy to Vercel (free, permanent URL)

```bash
npm install -g vercel
npm run build
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys.  
Add `VITE_ANTHROPIC_API_KEY` as an **Environment Variable** in the Vercel dashboard.

---

## ✨ Features

| Tab | What's inside |
|-----|--------------|
| 🏠 **Home** | Current week card, baby size, partner tip, next milestone, trimester progress |
| 👶 **Baby** | Week-by-week grid (weeks 1–40) with full development detail |
| 🎯 **Milestones** | Pregnancy timeline — completed, current, upcoming |
| 📔 **Journal** | Mood check-in & chart · Kick counter · Symptom log · Love letters to baby · Bump gallery |
| 🌿 **Care** | Appointments tracker · Hospital bag checklist · Baby name shortlist · Settings |
| 🔬 **Reports** | Upload blood tests, scans, lab PDFs — Claude analyses and explains in plain English |

---

## 🔑 API Key Security Note

The Anthropic API key is used **client-side** (browser) for the Reports feature.  
This is fine for a personal family app. Do not share the built app publicly with your key embedded.  
For a public app, proxy the API call through a backend (e.g. a Vercel Edge Function).

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **vite-plugin-pwa** — offline support, Add to Home Screen
- **Anthropic Claude API** — medical report analysis
- **localStorage** — all your data stays on your device

---

Made with love for Abarna & Manigandan J 🌸
