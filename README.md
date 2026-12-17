# Nallabothula Naveen Babu — Security Portfolio

A SOC-console / hacker-professional portfolio for **SOC Analyst L1 + Jr. Penetration Tester / Red Team**.
Pure HTML + CSS + vanilla JS. No build step, no frameworks, no API keys.

> **Live site:** `https://naveen04050722.github.io/naveen-portfolio/`


---

## Positioning

- **Primary targets:** SOC Analyst L1 · Jr. Penetration Tester
- **Secondary:** Red Team · VAPT · Purple Team
- **Approach:** purple team — attack to detect, detect to attack
- **Proof:** 70+ CTF machines rooted · 6 Wazuh IR reports · VAPT with PoCs

---

## Sections

| # | Section | Purpose |
|---|---|---|
| — | Hero | Status bar, typed headline, Wazuh alert console, 4 metrics |
| 01 | About | Purple-team narrative + `profile.json` panel |
| 02 | Skills | Blue, Offensive, SIEM, Systems, Scripting, Competencies + currently developing |
| 03 | Experience | HackerSchool CSP + 3 internships with dates |
| 04 | Projects | **Wazuh SIEM/EDR (flagship)**, Splunk, Ubuntu CTF, VAPT, honeypot |
| 05 | CTF | 70+ rooted, attack→detection mapping, platforms |
| 06 | Notes | 6 hacking-notes categories → live notes site |
| 07 | Credentials | CSP, Google, Udemy, CEH, labs |
| 08 | Education | B.Tech CSE, 85% |
| 09 | Roles | 12 roles, two primary, Blue/Red/Purple badges |
| 10 | Contact | Email, phone, LinkedIn, Hyderabad, 24/7 shift availability |

---

## Features

- **Chatbot** — static assistant, no API key. Quick questions + free text.
- **Dark / light theme** — saved to `localStorage`.
- **Typed headline** — cycles SOC L1, Jr. Pentester, Red/Purple Team, SIEM, CTF, Wazuh.
- **Animated counters** — 70 CTF, 6 IR reports, 4 internships, 12 roles.
- **CTF attack→detection mapping** — shows detection relevance for each attack type.
- **Role track badges** — Blue / Red / Purple.
- **Scroll-spy nav**, progress bar, reveal-on-scroll.
- **Accessible** — focus rings, `aria-expanded`, `aria-live`, Escape closes chat/nav.
- **Reduced motion** supported.

---

## Run locally

Open `index.html` in a browser, or use VS Code Live Server.

## Publish on GitHub Pages

```bash
git init
git add .
git commit -m "Portfolio: purple-team SOC + red team"
git branch -M main
git remote add origin https://github.com/Naveen04050722/naveen-portfolio.git
git push -u origin main

---

## 6. Hacker mindset + professional — what I changed in tone

| Element | Hacker-professional touch |
|---|---|
| Hero console | Real Wazuh rule IDs (`100101`, `92057`), `T1059.001`, MITRE mapping |
| Typed line | `$` prompt, caret, terminal phrases |
| CTF section | `PWNED` badges, `// ATTACK → DETECTION MAPPING`, code-style `find / -perm -4000` |
| Notes | `// KNOWLEDGE BASE`, `▸` bullets, mono tags |
| Roles | `Primary · Blue` / `Primary · Red`, track badges |
| Chatbot | `// portfolio bot · online`, terminal header, typing dots |
| Marquee | `70+ CTF MACHINES`, `PURPLE TEAM`, `MITRE ATT&CK` |
| Theme | Dark SOC console by default, light mode available |

It stays **recruiter-safe**: every hacker-style element is backed by evidence — rule IDs, IR reports, CTF count, GitHub repo, notes site — so HR reads it as "hands-on analyst" rather than "just styling."

---

If you want, I can also generate:
- a **compact `assets/README`** for the resume PDF folder,
- a **LinkedIn headline + About section** matching this exact purple-team positioning,
- or **3 interview talking points** from the Wazuh lab (rule 100101, rule 92057, rule 92032 false positive) that HR/technical interviewers will ask about.

