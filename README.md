# Foothold

An interactive, browser-based game that teaches **ethical penetration testing** and Linux terminal basics through a simulated shell. No install, no backend — a single self-contained `index.html` that runs entirely in your browser.

> ⚠️ **Authorized use only.** Everything in Foothold is simulated. The skills it teaches must only ever be used on systems you own or have **written permission** to test. Unauthorized access to computers is a crime in most countries.

## What it is

Seven bite-sized modules (7–13 min each) follow the real penetration-testing methodology. Each module has the same rhythm: **scenario → learn the concepts → hands-on terminal lab → knowledge check.**

| # | Module | Skills |
|---|---------|--------|
| 00 | Terminal | `pwd`, `ls -la`, `cat`, `grep`, `cd` — navigating a Linux shell |
| 01 | Recon | `whois`, `dig`, `host` — passive recon, DNS records, scope & ethics |
| 02 | Scanning | `nmap` with `-sV` / `-p` — ports, service/version detection |
| 03 | Web | `curl`, `robots.txt`, `gobuster` — HTTP, directory brute-forcing |
| 04 | Access | `hydra`, `ssh` — credentials, spraying vs brute force |
| 05 | Root | `sudo -l`, SUID, GTFOBins — privilege escalation and reporting |
| 06 | Metasploit | `msfconsole` — `search` / `use` / `set` / `exploit` against the vsftpd 2.3.4 backdoor (CVE-2011-2523) |

Modules 01–05 chain into one continuous authorized assessment: recon finds the host, scanning finds the web server, the web module leaks a credential, that credential gets a shell, and the shell is escalated to root — then you write the report. Module 06 is a self-contained exploitation lab driving a simulated Metasploit console on a legacy box.

## Design notes

- **Accurate**: real tool syntax and realistic output. The terminal genuinely parses what you type (flags, paths, quotes) and returns real shell-style errors.
- **Modern pedagogy**: active recall, scaffolding, immediate feedback, XP and progress tracking, per-task hints, progressive unlocking.
- Progress and theme preference are saved in the browser (`localStorage`). Light/dark theme toggle included.

## Run it

Just open `index.html` in any modern browser, or visit the GitHub Pages site.

## Keep learning on legal ranges

- [Hack The Box](https://www.hackthebox.com/)
- [TryHackMe](https://tryhackme.com/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OverTheWire](https://overthewire.org/wargames/)

## License

MIT
