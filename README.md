# Paperinkstincts ✦

> A girl's heart & mind — written for everyone who needed to feel seen.

---

## Project Structure

```
paperinkstincts/
├── app/
│   ├── layout.js          ← Root layout (fonts, metadata)
│   ├── page.js            ← Home page
│   ├── page.module.css    ← Home page styles
│   ├── quotes/
│   │   ├── page.js        ← The Words page (all quotes + filters)
│   │   └── quotes.module.css
│   └── about/
│       ├── page.js        ← Soul / About page
│       └── about.module.css
├── components/
│   ├── Stars.js           ← Animated starfield background
│   ├── Navbar.js          ← Navigation bar
│   ├── Navbar.module.css
│   ├── Modal.js           ← Subscribe / read more modal
│   └── TopicBlock.js      ← Each quote chapter block
├── lib/
│   └── quotes.js          ← ALL quotes data (edit this to update quotes)
├── styles/
│   └── globals.css        ← Global styles + CSS variables
├── public/
│   └── images/            ← All artwork images
├── GOOGLE_APPS_SCRIPT.gs  ← Backend script for Google Sheets
├── .env.local.example     ← Environment variable template
└── package.json
```

---

## How to Deploy on Vercel (Step by Step)

### Step 1 — Get the code on GitHub

1. Go to **github.com** and create a free account if you don't have one
2. Click the **+** icon → **New repository**
3. Name it `paperinkstincts` → click **Create repository**
4. Download **GitHub Desktop** from desktop.github.com
5. Open GitHub Desktop → **Add existing repository** → select this folder
6. Click **Publish repository** → push to GitHub

### Step 2 — Set up Google Sheets backend

1. Go to **script.google.com**
2. Click **New Project**
3. Delete everything in the editor
4. Open the file `GOOGLE_APPS_SCRIPT.gs` from this folder
5. Copy all its contents and paste into the script editor
6. Click the save icon (💾) → name it `Paperinkstincts`
7. Click **Deploy** → **New Deployment**
8. Click the ⚙️ gear next to "Type" → select **Web App**
9. Set **Execute as** → Me
10. Set **Who has access** → Anyone
11. Click **Deploy** → **Authorize** (click through permissions)
12. Copy the **Web App URL** — you'll need this in Step 3

### Step 3 — Deploy on Vercel

1. Go to **vercel.com** → sign up with your GitHub account
2. Click **Add New Project**
3. Find your `paperinkstincts` repo → click **Import**
4. Under **Environment Variables**, add:
   - Name: `NEXT_PUBLIC_SHEET_URL`
   - Value: *(paste the Web App URL from Step 2)*
5. Click **Deploy**
6. Wait ~2 minutes → your site is live! 🎉

### Step 4 — Your live URL

Vercel gives you a free URL like: `paperinkstincts.vercel.app`

You can also connect a custom domain (like `paperinkstincts.com`) for free in Vercel settings.

---

## How to Update Quotes

Open `lib/quotes.js` — everything is there. Each topic has:

- `paraQuotes` — the long paragraph quotes shown first
- `visibleQuotes` — the 7 short quotes shown by default
- `hiddenQuotes` — extra quotes behind "Show More"
- `hiddenParaQuotes` — extra long quotes behind "Show More"

To add a new quote: just add a string to the array. Save → push to GitHub → Vercel auto-deploys.

---

## How to View Your Data

1. Go to **script.google.com** → open your project
2. Click **View** → **Spreadsheet** (or check your Google Drive)
3. You'll find a sheet called **Paperinkstincts — Responses** with two tabs:
   - **Subscribers** — everyone who filled the form (name, WhatsApp, email)
   - **Community Thoughts** — all thoughts posted on the site

---

## New Quotes Every 10 Days

Just edit `lib/quotes.js`, push to GitHub, and Vercel deploys automatically. Takes 2 minutes.

---

© 2025 Paperinkstincts. All rights reserved.
