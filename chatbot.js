/* ═══════════════════════════════════════════════════════════
   Naveen Babu — portfolio assistant (static, no API key)
   Rule-based intent matching over a local knowledge base.
   To use an LLM later, replace getBotReply() only.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const KB = [
    {
      id: 'roles',
      keys: ['role', 'target', 'job', 'position', 'hire', 'fit', 'soc', 'pentest', 'red team', 'purple', 'vacancy', 'opening'],
      reply: `Naveen is targeting <strong>12 security roles</strong>, with two primary targets:
      <ul>
        <li><strong>SOC Analyst L1</strong> — alert triage, log correlation, incident response on Splunk and Wazuh.</li>
        <li><strong>Jr. Penetration Tester</strong> — web/network exploitation, privilege escalation, PoC-backed reporting.</li>
      </ul>
      Also open to: Red Team Analyst, VAPT Analyst, Purple Team Analyst, Security Engineer, AppSec Analyst, Security Consultant. See the <a href="#roles">Roles section</a>.`
    },
    {
      id: 'wazuh',
      keys: ['wazuh', 'siem', 'edr', 'lab', 'sysmon', 'rule', '100100', '100101', '92057', 'ir report', 'incident report', 'home lab', 'flagship'],
      reply: `His flagship project is the <strong>Enterprise SOC Home Lab — Wazuh SIEM/EDR</strong>:
      <ul>
        <li>Wazuh Manager, Indexer, Dashboard on Ubuntu Server</li>
        <li><strong>2 Windows 11 agents</strong> forwarding Sysmon Event ID 1</li>
        <li>Custom rules: <strong>100100</strong> (auth failure, Level 8) and <strong>100101</strong> (5 failed logons / 120s, Level 10)</li>
        <li>Investigated rule 92057 — encoded PowerShell, mapped to <strong>MITRE ATT&amp;CK T1059.001</strong></li>
        <li><strong>6 incident reports (IR-001–IR-006)</strong> with severity, evidence and response recommendations</li>
      </ul>
      Repo: <a href="https://github.com/Naveen04050722/enterprise-soc-home-lab" target="_blank" rel="noopener">enterprise-soc-home-lab</a>`
    },
    {
      id: 'ctf',
      keys: ['ctf', 'machine', 'rooted', 'pwn', 'htb', 'hack the box', 'tryhackme', 'thm', '70', '25', 'count'],
      reply: `Naveen has rooted <strong>70+ CTF machines</strong> across Hack The Box, TryHackMe and HackerSchool.
      <strong>6</strong> of them have full incident reports (IR-001–IR-006); the rest are documented as hacking notes. He also maps attack chains to detection logic — e.g. SUID abuse, SeImpersonate, SQLi and tunnelling. See the <a href="#ctf">CTF section</a>.`
    },
    {
      id: 'skills',
      keys: ['skill', 'tool', 'tech', 'stack', 'know', 'proficien', 'splunk', 'burp', 'nmap', 'metasploit', 'python'],
      reply: `Core skills:
      <ul>
        <li><strong>Blue team:</strong> SIEM, log analysis, alert triage, incident response, MITRE ATT&amp;CK, FIM</li>
        <li><strong>Offensive:</strong> OWASP Top 10, SQLi, XSS, SSRF, IDOR, privilege escalation, pivoting, Burp Suite, SQLMap, Metasploit</li>
        <li><strong>Tooling:</strong> Splunk, Wazuh, Nmap, Wireshark, Nessus, Gobuster, Hydra, John</li>
        <li><strong>Systems:</strong> Kali Linux, Windows 11, Active Directory, TCP/IP, DNS, firewalls</li>
        <li><strong>Scripting:</strong> Python, Bash, PowerShell basics, MySQL</li>
      </ul>
      Currently developing: Microsoft Sentinel &amp; KQL, Defender EDR/XDR, SOAR playbooks.`
    },
    {
      id: 'experience',
      keys: ['experience', 'intern', 'hackerschool', 'cisco', 'wipro', 'training', 'timeline', 'worked'],
      reply: `Experience and training:
      <ul>
        <li><strong>HackerSchool — Cybersecurity Intern</strong> (Jul 2026 – Present)</li>
        <li><strong>Cisco — Cybersecurity Intern</strong> (Mar 2025 – Aug 2025)</li>
        <li><strong>Wipro — Cybersecurity Intern</strong> (Feb 2024 – Jan 2025)</li>
        <li><strong>HackerSchool CSP — Information Security Analyst</strong> (certified)</li>
      </ul>
      See the <a href="#experience">Experience section</a>.`
    },
    {
      id: 'projects',
      keys: ['project', 'lab', 'vapt', 'honeypot', 'ubuntu', 'splunk', 'github', 'repo', 'open source'],
      reply: `Projects include:
      <ul>
        <li><strong>Wazuh SIEM/EDR lab</strong> (flagship) — 6 IR reports, custom rules</li>
        <li><strong>Splunk Enterprise</strong> monitoring and alerting lab</li>
        <li><strong>Vulnerable Ubuntu CTF machine</strong> — staged attack path</li>
        <li><strong>Web App VAPT</strong> — OWASP Top 10 with PoCs and remediation</li>
        <li><strong>Honeypot &amp; ESP32 Wi-Fi testing</strong> (authorised lab)</li>
      </ul>
      See <a href="#projects">Projects</a> and <a href="https://github.com/Naveen04050722" target="_blank" rel="noopener">GitHub</a>.`
    },
    {
      id: 'notes',
      keys: ['note', 'writeup', 'blog', 'knowledge', 'hacking notes', 'methodology'],
      reply: `Naveen maintains a published <strong>10-section offensive security knowledge base</strong> — reconnaissance, web vulnerabilities, privilege escalation, Active Directory, ports &amp; services, Wi-Fi testing. It is written as reusable analyst/tester reference material.
      <a href="https://naveen04050722.github.io/hacking-notes-naveen" target="_blank" rel="noopener">Open hacking notes →</a>`
    },
    {
      id: 'certs',
      keys: ['cert', 'certification', 'ceh', 'google', 'udemy', 'csp', 'credential', 'education', 'degree', 'btech', 'b.tech', 'college'],
      reply: `Credentials:
      <ul>
        <li><strong>HackerSchool CSP</strong> — Information Security Analyst (certified)</li>
        <li><strong>Google Cybersecurity Professional Certificate</strong> (Coursera)</li>
        <li><strong>Cybersecurity Training</strong> (Udemy)</li>
        <li><strong>CEH</strong> — examination preparation (in progress)</li>
        <li><strong>B.Tech CSE</strong> — IoT, Cyber Security &amp; Blockchain, 85% aggregate</li>
      </ul>`
    },
    {
      id: 'contact',
      keys: ['contact', 'email', 'phone', 'reach', 'hire', 'linkedin', 'location', 'relocat', 'shift', 'available', 'availability', 'join'],
      reply: `Contact Naveen:
      <ul>
        <li>Email: <a href="mailto:nallabothulanaveenbabu@gmail.com">nallabothulanaveenbabu@gmail.com</a></li>
        <li>Phone: <a href="tel:+916281322860">+91 62813 22860</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/in/naveen-nallabothula-94ba11247" target="_blank" rel="noopener">naveen-nallabothula-94ba11247</a></li>
        <li>Location: Hyderabad, India · open to relocation</li>
        <li>Availability: immediate · open to 24/7 rotational SOC shifts</li>
      </ul>`
    },
    {
      id: 'resume',
      keys: ['resume', 'cv', 'download', 'pdf'],
      reply: `You can download his resume here: <a href="assets/Nallabothula_Naveen_Babu_Resume.pdf" download>Nallabothula_Naveen_Babu_Resume.pdf</a>. It covers the Wazuh SIEM/EDR lab, 6 incident reports, VAPT labs and certifications.`
    },
    {
      id: 'purple',
      keys: ['purple', 'blue', 'red', 'approach', 'philosophy', 'why', 'about', 'summary'],
      reply: `Naveen works as a <strong>purple-team analyst</strong>: he runs attack chains in authorised labs and CTFs (70+ machines), then builds the detection logic — Wazuh rules, Splunk SPL, Sysmon telemetry — and writes investigation reports that catch the same techniques. That dual perspective is why he fits both <strong>SOC L1</strong> and <strong>Jr. Pentester / Red Team</strong> roles.`
    },
    {
      id: 'greet',
      keys: ['hi', 'hello', 'hey', 'yo', 'namaste', 'good morning', 'good evening'],
      reply: `Hi! Ask me about Naveen's SOC L1 / Jr. Pentester fit, the Wazuh SIEM lab, 70+ CTF machines, skills, projects or contact details.`
    },
    {
      id: 'thanks',
      keys: ['thanks', 'thank', 'great', 'nice', 'cool', 'ok', 'okay'],
      reply: `Happy to help. If you'd like to discuss a role, the fastest route is <a href="mailto:nallabothulanaveenbabu@gmail.com">email</a> or the <a href="#contact">contact section</a>.`
    }
  ];

  const FALLBACK = `I can answer questions about Naveen's <strong>target roles</strong>, <strong>Wazuh SIEM/EDR lab</strong>, <strong>70+ CTF machines</strong>, <strong>skills</strong>, <strong>projects</strong>, <strong>certifications</strong>, <strong>hacking notes</strong> or <strong>contact details</strong>. Try one of the quick questions below.`;

  function normalise(text) {
    return text.toLowerCase().replace(/[^\w\s+&.-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function score(kbItem, query) {
    let s = 0;
    kbItem.keys.forEach(function (k) {
      if (query.includes(k)) s += k.length > 3 ? 2 : 1;
    });
    return s;
  }

  function getBotReply(query) {
    const q = normalise(query);
    if (!q) return FALLBACK;

    let best = null, bestScore = 0;
    KB.forEach(function (item) {
      const sc = score(item, q);
      if (sc > bestScore) { best = item; bestScore = sc; }
    });

    return best ? best.reply : FALLBACK;
  }

  const fab = document.getElementById('chatFab');
  const panel = document.getElementById('chatPanel');
  const closeBtn = document.getElementById('chatClose');
  const body = document.getElementById('chatBody');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const quick = document.getElementById('chatQuick');

  if (!fab || !panel || !body || !form || !input) return;

  function openChat() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('is-open');
    requestAnimationFrame(function () { panel.classList.add('is-open'); });
    setTimeout(function () { input.focus(); }, 120);
  }

  function closeChat() {
    panel.classList.remove('is-open');
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('is-open');
    setTimeout(function () { panel.hidden = true; }, 180);
  }

  fab.addEventListener('click', function () {
    if (panel.hidden) openChat(); else closeChat();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeChat);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) closeChat();
  });

  function addMessage(html, who) {
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg ' + who;
    wrap.innerHTML = html;
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return wrap;
  }

  function addTyping() {
    return addMessage('<span class="typing"><i></i><i></i><i></i></span>', 'bot typing');
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function respond(userText) {
    addMessage(escapeHtml(userText), 'user');
    const typing = addTyping();

    const delay = 380 + Math.min(userText.length * 8, 500);
    setTimeout(function () {
      typing.remove();
      addMessage(getBotReply(userText), 'bot');
    }, delay);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    respond(val);
  });

  if (quick) {
    quick.addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-q]');
      if (!btn) return;
      respond(btn.getAttribute('data-q'));
    });
  }
})();
