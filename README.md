# Foothold

An interactive, browser-based game that teaches **ethical penetration testing**, Linux terminal fluency, networking, and the exploit workflow through a simulated shell. No install, no backend — a single self-contained `index.html` that runs entirely in your browser.

> ⚠️ **Authorized use only.** Everything in Foothold is simulated against fake lab targets. The skills it teaches must only ever be used on systems you own or have **written permission** to test. Unauthorized access to computers is a crime in most countries.

## What it is

Twelve bite-sized teaching **modules** grouped into four **tracks**, each track ending in a no-hints **capstone** — a CTF-style puzzle where you explore a simulated box, work out the chain yourself, and capture a flag.

Teaching modules keep the same rhythm: **scenario → learn the concepts → hands-on terminal lab → knowledge check.** Objectives tick off only when you actually run the right command. Capstones give you a goal and a flag box, nothing more — hints are optional and cost XP, so solving unaided scores highest (*teach soft, test hard*).

### Tracks

**1 · Linux Ground** — shell navigation; permissions & SUID (`chmod`, `find -perm`); pipes, redirection and text tools (`grep`, `cut`, `sort`, `uniq`, `wc`, `head`/`tail`). → Capstone **Locked Out**.

**2 · Networks & Services** — ports, TCP/UDP, the handshake, banner grabbing (`nc`); passive recon (`whois`, `dig`, `host`); scanning (`nmap -sV`/`-p`). → Capstone **Open Ports**.

**3 · Breaking In** — web enumeration (`curl`, `robots.txt`, `gobuster`); credentials & access (`hydra`, `ssh`); Metasploit (`msfconsole` against the vsftpd 2.3.4 backdoor, CVE-2011-2523). → Capstone **Foothold** (full recon → creds → shell).

**4 · After Access** — privilege escalation (`sudo -l`, SUID, GTFOBins); hashes & cracking (`/etc/shadow`, `john`, `hashcat`); methodology, reporting and the defensive fixes for every attack. → Capstone **Root of It** (escalate to root).

## Gamification

- **XP & ranks** — Trainee → Script Kiddie → Apprentice → Operator → Pentester → Breaker → Red Teamer.
- **Badges** — one per completed track, plus Flagbearer, No-Hints (🥷), and Completionist.
- **Flag vault** — captured capstone flags, in the trophy case (🏆 in the top bar).
- Objectives award full XP unaided; revealing the exact answer costs half. Capstone hints cost XP each.

## Design notes

- **Accurate**: real tool syntax and realistic output. The terminal genuinely parses what you type (flags, paths, quotes, **pipes and redirection**) and returns real shell-style errors.
- **Terminal UX**: Tab completion, command history (↑/↓), drag-select, right-click paste, Ctrl/Cmd+Shift+C/V.
- **Modern pedagogy**: active recall, scaffolding, immediate feedback, progressive unlocking, no-hint scoring.
- Progress and theme preference are saved in the browser (`localStorage`). Light/dark toggle included.

## Run it

Just open `index.html` in any modern browser, or visit the GitHub Pages site. (Clipboard paste needs an `https` context — the Pages site works; opening the raw file over `file://` may block it.)

## Keep learning on legal ranges

- [Hack The Box](https://www.hackthebox.com/)
- [TryHackMe](https://tryhackme.com/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OverTheWire](https://overthewire.org/wargames/)

## License

MIT
