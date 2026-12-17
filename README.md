# Nallabothula Naveen Babu — Security Portfolio

A SOC-console styled portfolio for a **SOC Analyst L1 / Cybersecurity Analyst** profile. Pure HTML + CSS + vanilla JS: no build step, no dependencies, no frameworks.

> **Live site:** `https://Naveen04050722.github.io/<repo>/`

---

## ⚠️ One edit before you publish

GitHub username was not supplied, so `Naveen04050722` is a placeholder in **two places**:

**1. `script.js` (recommended — updates every link at once)**

```js
const CONFIG = {
  githubUsername: 'Naveen04050722',   // ← change this
  githubRepo: ''                            // optional, e.g. 'hacking-notes'
};
```

**2. Or find/replace `Naveen04050722` directly in `index.html`** (5 occurrences).

If `CONFIG.githubUsername` is left as the placeholder, the script leaves the HTML untouched — so either method works, but not both.

---

## Files

```
index.html                      Markup — 10 sections, semantic, accessible
style.css                       Design tokens → components → responsive
script.js                       Config, theme, nav, typed text, counters, reveal
assets/hacker-profile.jpg       Profile image — replace with your photo
assets/Nallabothula_Naveen_Babu_Resume.pdf    ← ADD THIS (button is wired to it)
```

---

## Sections

| # | Section | Purpose |
|---|---|---|
| — | Hero | Status bar, typed headline, live SOC alert console, 4 animated metrics |
| 01 | About | Narrative + `profile.json` code panel |
| 02 | Skills | 6 capability cards with proficiency meters |
| 03 | Experience | HackerSchool CSP + 3 internships (timeline) |
| 04 | Projects | **Wazuh EDR** (featured), Splunk SIEM, Linux CTF build, honeypot, VAPT |
| 05 | CTF | 70+ machines completed, 5 attack-chain breakdowns, platform list |
| 06 | Notes | 6 hacking-notes categories → GitHub |
| 07 | Credentials | HackerSchool CSP, Google, Udemy, CEH, labs |
| 08 | Education | B.Tech CSE, 85% |
| 09 | Roles | All 9 target job titles, SOC flagged as primary |
| 10 | Contact | Email, phone, GitHub, location |

---

## Features

- **Dark / light theme** — toggle in the header, saved to `localStorage`, defaults to the OS preference.
- **Typed headline** — cycles through 5 role phrases; static text when `prefers-reduced-motion` is set.
- **Animated counters** — metrics and the CTF total count up on first scroll into view.
- **Live alert console** — Wazuh-style alert rows (HIGH / MED / LOW) in the hero.
- **CTF board** — root/user legend plus per-machine attack-chain rows.
- **Role matrix** — 9 job titles, each with a one-line justification; SOC marked *Primary target*.
- **Scroll-spy nav**, scroll-progress bar, reveal-on-scroll.
- **SEO** — `meta description`, `keywords` with all 9 role titles, Open Graph tags.
- **Accessible** — focus rings, `aria-expanded`, `prefers-reduced-motion`, keyboard `Esc` closes menu.

---

## Run locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Publish on GitHub Pages

```bash
git init
git add .
git commit -m "Portfolio: SOC analyst profile"
git branch -M main
git remote add origin https://github.com/Naveen04050722/Naveen04050722.github.io.git
git push -u origin main
```

Then **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**.

> Tip: name the repo `<username>.github.io` and the site serves at the root domain with no subpath.

---

## Before you publish — checklist

- [ ] Set `githubUsername` in `script.js`
- [ ] Add `assets/Nallabothula_Naveen_Babu_Resume.pdf`
- [ ] Replace `assets/hacker-profile.jpg` with a real headshot
- [ ] Update the CTF machine count (`data-count="70"` in the hero metric and CTF board) to your true number
- [ ] Adjust the proficiency meters (`style="--v:88%"`) if you want them more conservative
- [ ] Add LinkedIn if you have one
- [ ] Add `og:image` for rich link previews

---

## Content disclaimer

All exploitation and testing described on this site was performed in **authorised lab environments**, on CTF platforms (Hack The Box, TryHackMe, PicoCTF), or on **self-owned infrastructure**. Nothing here represents unauthorised access to any system.
