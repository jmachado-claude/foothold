
/* ============================================================
   FOOTHOLD — data
   ============================================================ */

/* ---- shared tiny filesystem helpers (used by the shell) ---- */
function F(content){return {type:'file',content:content};}
function D(children){return {type:'dir',children:children};}

/* ============================================================
   MISSION DATA
   Each mission: brief, learn cards, a shell spec, tasks, quiz.
   Shell spec: {user,host,cwd,fs,tools} where tools is a map of
   toolName -> fn(argv, shell) returning an array of output lines
   (strings, or {t,c} for colored lines).
   ============================================================ */

const MISSIONS = [
/* ---------------- 0: Terminal ---------------- */
{
  id:"m0", num:"00", code:"TERMINAL", est:"7 min",
  title:"Speak to the machine",
  sub:"It all runs through a shell. Get comfortable moving around, reading files, and searching before you ever scan a target.",
  tags:["Linux","shell","navigation"],
  brief:{from:"// new to the terminal? start here",
    lines:[
      "Your working machine is a Linux box, and everything happens through the shell — a text conversation with the computer. Hacking starts with being able to move around one comfortably.",
      "You're in a practice home directory with a few files. Find your way around, read what's there, and learn to search. These five moves show up in every module that follows."
    ]},
  cards:[
    {i:"map",h:"The prompt tells you where you are",
     html:`<p>A shell prompt looks like <span class="cmdtag">analyst@kali:~$</span>. Read it left to right: your <b>user</b>, the <b>@</b>, the <b>host</b> (machine name), then your <b>location</b>. The <span class="cmdtag">~</span> is shorthand for your home directory, and <span class="cmdtag">$</span> means a normal user (a <span class="cmdtag">#</span> would mean root — full control).</p>
     <ul><li>See where you are: <span class="cmdtag">pwd</span> (print working directory)</li><li>Look around: <span class="cmdtag">ls</span> (list)</li></ul>`},
    {i:"flags",h:"Flags change what a command does",
     html:`<p>Most commands take <b>flags</b> — short switches starting with <span class="cmdtag">-</span>. They stack. <span class="cmdtag">ls -l</span> shows a long, detailed list; <span class="cmdtag">ls -a</span> reveals hidden files (ones whose names start with a dot); <span class="cmdtag">ls -la</span> does both at once.</p>
     <p class="muted">Hidden files matter to an attacker: secrets, config, and notes love to hide in dotfiles like <span class="cmdtag">.env</span> or <span class="cmdtag">.bash_history</span>.</p>`},
    {i:"read",h:"Read and move",
     html:`<ul><li>Print a file: <span class="cmdtag">cat filename</span></li><li>Step into a folder: <span class="cmdtag">cd logs</span></li><li>Go back up one level: <span class="cmdtag">cd ..</span></li><li>Jump home: <span class="cmdtag">cd</span> or <span class="cmdtag">cd ~</span></li></ul>
     <div class="tip"><b>Why it matters</b><span>Half of hacking is reading. Config files, logs, and leftover notes hand you credentials and clues long before any exploit does.</span></div>`},
    {i:"grep",h:"Search inside files with grep",
     html:`<p><span class="cmdtag">grep</span> finds lines that match a word. <span class="cmdtag">grep password creds.txt</span> prints every line in <span class="cmdtag">creds.txt</span> containing "password". On a real box you'll grep through huge files for the one line that matters.</p>
     <div class="tip"><b>Try the lab</b><span>Type the commands yourself below. The checklist ticks off as you go — and <kbd>↑</kbd> recalls your last command.</span></div>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({home:D({analyst:D({
      "README.txt":F("Welcome to the Foothold lab.\n\nThis is your practice home directory. Poke around:\n  - logs/       system logs to read\n  - creds.txt   a messy notes file (someone left secrets in it)\n  - .env        a hidden config file\n\nTip: real targets reward the curious. Read everything."),
      "creds.txt":F("# scratch notes - clean this up later!!\napi_endpoint = https://acme-corp.test/api\nservice_user = svc-deploy\ndb_password = hunter2   # TODO: rotate, remove from here\nticket = JIRA-4821"),
      ".env":F("APP_ENV=staging\nADMIN_EMAIL=admin@acme-corp.test\nSECRET_KEY=dev-do-not-ship"),
      logs:D({"auth.log":F("Dec 17 09:14:02 kali sshd[1201]: Accepted password for analyst from 10.10.14.9\nDec 17 09:15:41 kali sudo: analyst : command not allowed"),
              "access.log":F('10.10.14.9 - - [17/Dec/2026:09:14:02] "GET / HTTP/1.1" 200 1024\n10.10.14.9 - - [17/Dec/2026:09:14:08] "GET /admin HTTP/1.1" 301 0')})
    })})})},
    tools:{}},
  tasks:[
    {id:"t0a",p:"Print your current location.",ans:"pwd",hint:"Just three letters — it prints the working directory.",
      ok:(a)=>a.cmd==="pwd"},
    {id:"t0b",p:"List everything here, including hidden files.",ans:"ls -la",hint:"ls lists; add the -a flag for all (hidden) files. -la works too.",
      ok:(a)=>a.cmd==="ls"&&/a/.test(a.flags)},
    {id:"t0c",p:"Read the README.txt file.",ans:"cat README.txt",hint:"Use cat followed by the filename.",
      ok:(a)=>a.cmd==="cat"&&a.args.some(x=>/readme/i.test(x))},
    {id:"t0d",p:"Search creds.txt for the word password.",ans:"grep password creds.txt",hint:"grep <word> <file> — grep password creds.txt",
      ok:(a)=>a.cmd==="grep"&&a.args.some(x=>/password/i.test(x))&&a.args.some(x=>/creds/i.test(x))},
    {id:"t0e",p:"Move into the logs directory.",ans:"cd logs",hint:"cd changes directory. The folder is called logs.",
      ok:(a)=>a.cmd==="cd"&&a.args[0]&&/logs/.test(a.args[0])}
  ],
  quiz:[
    {q:"In the prompt analyst@kali:~$, what does the ~ stand for?",
     opts:["The root directory /","Your home directory","The last command you ran","A hidden file"],a:1,
     e:"The tilde ~ is shorthand for the current user's home directory, e.g. /home/analyst."},
    {q:"Which command reveals files whose names start with a dot (hidden files)?",
     opts:["ls -l","ls -a","cat -h","pwd -a"],a:1,
     e:"The -a flag means 'all' and includes dotfiles. ls -la adds the long detailed view too."},
    {q:"You want every line containing 'token' inside config.yml. What do you run?",
     opts:["cat token config.yml","find token config.yml","grep token config.yml","ls token config.yml"],a:2,
     e:"grep <pattern> <file> searches inside a file. grep token config.yml prints matching lines."}
  ]
},

/* ---------------- 1: Recon ---------------- */
{
  id:"m1", num:"01", code:"RECON", est:"9 min",
  title:"Map before you move",
  sub:"Reconnaissance is learning everything you can about a target — ideally without touching it. The quiet phase that makes the loud ones work.",
  tags:["OSINT","DNS","whois","passive"],
  brief:{from:"// engagement ACME-2026 — scope: *.acme-corp.test",
    lines:[
      "You've signed a contract to assess Acme Corp's external footprint. Before scanning anything, you map the attack surface from public sources — this is passive recon, and it rarely alerts the target.",
      "Your target domain is acme-corp.test. Find out who owns it, which servers answer for it, and where its mail goes. Each record is a potential door."
    ]},
  cards:[
    {i:"what",h:"Passive vs active recon",
     html:`<p><b>Passive recon</b> uses public data only — DNS, WHOIS, search engines, social media. You never send a packet to the target's own systems, so there's nothing to detect.</p>
     <p><b>Active recon</b> (next mission) touches the target directly — port scans, banner grabs. Louder, richer, more likely to be logged.</p>
     <div class="tip"><b>Pro move</b><span>Start passive. The more you learn for free, the fewer noisy probes you need later.</span></div>`},
    {i:"whois",h:"WHOIS — who owns the name",
     html:`<p><span class="cmdtag">whois acme-corp.test</span> queries domain registration: the registrar, creation and expiry dates, name servers, and sometimes contact emails. Those emails and org names feed the next phase and social-engineering awareness.</p>`},
    {i:"dns",h:"DNS — the internet's phone book",
     html:`<p>DNS maps names to machines. <span class="cmdtag">dig</span> (or <span class="cmdtag">host</span>) looks up records:</p>
     <ul><li><b>A</b> — the IPv4 address a name points to</li><li><b>MX</b> — the mail servers for the domain</li><li><b>NS</b> — the authoritative name servers</li><li><b>TXT</b> — free text (SPF, verification tokens, sometimes leaks)</li></ul>
     <p class="muted">Query a record type with <span class="cmdtag">dig MX acme-corp.test</span>.</p>`},
    {i:"scope",h:"Scope is the law of the job",
     html:`<div class="tip"><b>Non-negotiable</b><span>Your contract defines exactly which domains and IPs are in scope. A subdomain you discover but that isn't listed is <b>out of scope</b> — hands off until the scope is updated in writing.</span></div>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({home:D({analyst:D({"scope.txt":F("In scope: acme-corp.test and all subdomains\nOut of scope: everything else. No exploitation this phase.")})})})},
    tools:{
      whois:(argv)=>{const t=argv.find(x=>!x.startsWith("-"));if(!t)return[{t:"whois: no domain given. Try: whois acme-corp.test",c:"red"}];
        return ["Domain Name: ACME-CORP.TEST","Registrar: Example Registrar, Inc.","Creation Date: 2019-07-02T00:00:00Z","Registry Expiry Date: 2027-07-02T00:00:00Z","Updated Date: 2026-03-14T00:00:00Z","Name Server: NS1.ACME-CORP.TEST","Name Server: NS2.ACME-CORP.TEST","Registrant Organization: Acme Corp (Lab)","Registrant Email: admin@acme-corp.test","Status: clientTransferProhibited"];},
      dig:(argv)=>{const types=["A","AAAA","MX","NS","TXT","CNAME","SOA"];
        let rtype="A",dom=null;argv.forEach(x=>{if(types.includes(x.toUpperCase()))rtype=x.toUpperCase();else if(!x.startsWith("-")&&!x.startsWith("@"))dom=dom||x;});
        if(!dom)return[{t:"dig: missing domain. Try: dig acme-corp.test  (or  dig MX acme-corp.test)",c:"red"}];
        const out=[{t:"; <<>> DiG 9.18.12 <<>> "+(rtype!=="A"?rtype+" ":"")+dom,c:"dim"},{t:";; ANSWER SECTION:",c:"cyan"}];
        const rec={A:[dom+".\t3600\tIN\tA\t10.10.14.20"],
          MX:[dom+".\t3600\tIN\tMX\t10 mail.acme-corp.test."],
          NS:[dom+".\t3600\tIN\tNS\tns1.acme-corp.test.",dom+".\t3600\tIN\tNS\tns2.acme-corp.test."],
          TXT:[dom+'.\t3600\tIN\tTXT\t"v=spf1 include:_spf.acme-corp.test ~all"'],
          CNAME:[";; no CNAME records found"],AAAA:[";; no AAAA records found"],
          SOA:[dom+".\t3600\tIN\tSOA\tns1.acme-corp.test. admin.acme-corp.test. 2026031401 7200 3600 1209600 3600"]}[rtype]||[];
        return out.concat(rec,[{t:";; Query time: 12 msec",c:"dim"}]);},
      host:(argv)=>{const t=argv.find(x=>!x.startsWith("-"));if(!t)return[{t:"Usage: host <name>",c:"red"}];
        if(/mail\./.test(t))return[t+" has address 10.10.14.25"];
        if(/ns[12]\./.test(t))return[t+" has address 10.10.14.2"];
        return[t+" has address 10.10.14.20",t+" mail is handled by 10 mail.acme-corp.test."];},
      ping:(argv)=>{const t=argv.find(x=>!x.startsWith("-"))||"host";return [{t:"ping is noisy and may be out of scope for passive recon — but here's the lab response:",c:"dim"},"PING "+t+" (10.10.14.20): 56 data bytes","64 bytes from 10.10.14.20: icmp_seq=0 ttl=63 time=11.8 ms","--- "+t+" ping statistics ---","1 packets transmitted, 1 received, 0% packet loss"];}
    }},
  tasks:[
    {id:"t1a",p:"Look up the domain registration for acme-corp.test.",ans:"whois acme-corp.test",hint:"The tool is whois, followed by the domain.",
      ok:(a)=>a.cmd==="whois"&&a.args.some(x=>/acme-corp/.test(x))},
    {id:"t1b",p:"Find the IP address (A record) for acme-corp.test.",ans:"dig acme-corp.test",hint:"dig with just the domain returns the A record by default.",
      ok:(a)=>a.cmd==="dig"&&a.args.some(x=>/acme-corp/.test(x))&&!a.args.some(x=>/^mx$/i.test(x))},
    {id:"t1c",p:"Find the mail servers (MX record) for the domain.",ans:"dig MX acme-corp.test",hint:"Put the record type before the domain: dig MX acme-corp.test",
      ok:(a)=>a.cmd==="dig"&&a.args.some(x=>/^mx$/i.test(x))},
    {id:"t1d",p:"Resolve the hostname mail.acme-corp.test to an address.",ans:"host mail.acme-corp.test",hint:"Use host (or dig) on the full subdomain mail.acme-corp.test.",
      ok:(a)=>(a.cmd==="host"||a.cmd==="dig")&&a.args.some(x=>/mail\.acme-corp/.test(x))}
  ],
  quiz:[
    {q:"Which activity is purely passive reconnaissance?",
     opts:["Running a full nmap port scan","Querying public DNS and WHOIS records","Brute-forcing a login page","Uploading a web shell"],a:1,
     e:"DNS and WHOIS are public lookups — you never contact the target's own hosts, so there's nothing for them to detect."},
    {q:"You need the mail servers for a domain. Which DNS record type do you query?",
     opts:["A","MX","NS","TXT"],a:1,
     e:"MX (Mail eXchange) records list the servers that receive email for a domain."},
    {q:"During recon you discover a subdomain that is NOT listed in your signed scope. What do you do?",
     opts:["Scan it — you found it fairly","Leave it alone until the scope is updated in writing","Report it to the public","Exploit it quietly"],a:1,
     e:"Scope is contractual. Anything outside it is off-limits until the client authorizes it in writing — testing it could be illegal."}
  ]
},

/* ---------------- 2: Scanning ---------------- */
{
  id:"m2", num:"02", code:"SCAN", est:"11 min",
  title:"Knock on every door",
  sub:"Now you touch the target. Scanning finds which ports are open and what's listening — the services that become your way in.",
  tags:["nmap","ports","enumeration"],
  brief:{from:"// engagement ACME-2026 — active phase authorized",
    lines:[
      "Recon pointed you at 10.10.14.20 — Acme's web server, in scope and authorized for active testing. Time to find out what it's running.",
      "A host can have 65,535 TCP ports. Each open one is a service — and a service is a potential foothold. Map them, then identify exactly what version of what software answers. Versions are gold: they tell you what's outdated and exploitable."
    ]},
  cards:[
    {i:"ports",h:"Ports are numbered doors",
     html:`<p>A server runs many services, each listening on a numbered <b>port</b>. Some you'll meet constantly:</p>
     <ul><li><span class="cmdtag">21</span> FTP · <span class="cmdtag">22</span> SSH · <span class="cmdtag">23</span> Telnet</li><li><span class="cmdtag">25</span> SMTP (mail) · <span class="cmdtag">53</span> DNS</li><li><span class="cmdtag">80</span> HTTP · <span class="cmdtag">443</span> HTTPS</li><li><span class="cmdtag">3306</span> MySQL · <span class="cmdtag">3389</span> RDP</li></ul>`},
    {i:"state",h:"Open, closed, filtered",
     html:`<p>A scan reports each port's state. <b>Open</b> = a service is listening (your target). <b>Closed</b> = reachable but nothing's listening. <b>Filtered</b> = a firewall is dropping your probes, so the scanner can't tell.</p>
     <p class="muted">nmap works by sending crafted TCP packets and reading the responses — the same handshake your browser uses, bent to a different purpose.</p>`},
    {i:"nmap",h:"nmap — the scanner you'll live in",
     html:`<p>Plain <span class="cmdtag">nmap 10.10.14.20</span> scans the common ports and lists what's open. The flags are where the power is:</p>
     <ul><li><span class="cmdtag">-p 22,80</span> scan specific ports (<span class="cmdtag">-p-</span> = all 65535)</li><li><span class="cmdtag">-sV</span> probe each service for its <b>version</b></li><li><span class="cmdtag">-sC</span> run default enumeration scripts</li><li><span class="cmdtag">-A</span> aggressive: version + scripts + OS detection</li></ul>
     <div class="tip"><b>Why versions matter</b><span>"Apache 2.4.41" or "vsftpd 3.0.3" lets you search for known vulnerabilities for that exact build. Enumeration is just scanning that keeps asking "and what exactly is this?"</span></div>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({home:D({analyst:D({})})})},
    tools:{
      nmap:(argv)=>{
        const target=argv.find(x=>/^\d+\.\d+\.\d+\.\d+$/.test(x)||(!x.startsWith("-")&&/[a-z]/.test(x)&&x.includes(".")));
        if(!target)return[{t:"nmap: no target specified. Try: nmap 10.10.14.20",c:"red"}];
        const sV=argv.includes("-sV")||argv.includes("-A");
        const sC=argv.includes("-sC")||argv.includes("-A");
        const pIdx=argv.indexOf("-p");let ports=null;if(pIdx>=0&&argv[pIdx+1])ports=argv[pIdx+1];if(argv.includes("-p-"))ports="ALL";
        const all=[{port:"21/tcp",svc:"ftp",ver:"vsftpd 3.0.3"},{port:"22/tcp",svc:"ssh",ver:"OpenSSH 8.2p1 Ubuntu 4ubuntu0.5"},{port:"80/tcp",svc:"http",ver:"Apache httpd 2.4.41 ((Ubuntu))"}];
        let rows=all;
        if(ports&&ports!=="ALL"){const want=ports.split(",").map(s=>s.trim());rows=all.filter(r=>want.includes(r.port.split("/")[0]));}
        const out=[{t:"Starting Nmap 7.94 ( https://nmap.org ) at 2026-12-17 10:22 UTC",c:"dim"},
          "Nmap scan report for "+target,"Host is up (0.011s latency).",
          ports==="ALL"?"Not shown: 65532 closed tcp ports (reset)":"Not shown: 997 closed tcp ports (reset)",""];
        out.push({t:"PORT   STATE SERVICE"+(sV?" VERSION":""),c:"white"});
        rows.forEach(r=>{out.push({t:r.port.padEnd(7)+"open  "+r.svc.padEnd(sV?8:0)+(sV?r.ver:""),c:"green"});});
        if(sC){out.push("",{t:"| http-title: Acme Corp — Internal Portal",c:"cyan"},{t:"| http-robots.txt: 2 disallowed entries: /admin /backup",c:"cyan"});}
        out.push("",{t:"Nmap done: 1 IP address (1 host up) scanned in "+(sV?"6.42":"1.73")+" seconds",c:"dim"});
        return out;}
    }},
  tasks:[
    {id:"t2a",p:"Run a basic scan of 10.10.14.20 to see which ports are open.",ans:"nmap 10.10.14.20",hint:"nmap followed by the target IP.",
      ok:(a)=>a.cmd==="nmap"&&a.args.some(x=>/10\.10\.14\.20/.test(x))&&!/-sV|-A/.test(a.raw)},
    {id:"t2b",p:"Re-scan with service/version detection enabled.",ans:"nmap -sV 10.10.14.20",hint:"Add the -sV flag (or -A) to probe service versions.",
      ok:(a)=>a.cmd==="nmap"&&/(-sV|-A)/.test(a.raw)&&a.args.some(x=>/10\.10\.14\.20/.test(x))},
    {id:"t2c",p:"Scan only ports 22 and 80, with versions.",ans:"nmap -sV -p 22,80 10.10.14.20",hint:"Combine -sV with -p 22,80 and the target.",
      ok:(a)=>a.cmd==="nmap"&&/-p/.test(a.raw)&&/22/.test(a.raw)&&/80/.test(a.raw)}
  ],
  quiz:[
    {q:"Which port does SSH listen on by default?",
     opts:["21","22","80","443"],a:1,
     e:"SSH is 22. (21 is FTP, 80 is HTTP, 443 is HTTPS.)"},
    {q:"A port reports as 'filtered'. What does that usually mean?",
     opts:["A service is definitely running","The port is closed and empty","A firewall is dropping the probes, so the state is unknown","The host is offline"],a:2,
     e:"Filtered means something — usually a firewall — is silently dropping packets, so nmap can't confirm open or closed."},
    {q:"Why add -sV to a scan?",
     opts:["To scan faster","To detect the version of each listening service","To hide from the target","To scan more hosts"],a:1,
     e:"-sV fingerprints each service's software and version — essential for matching a host to known vulnerabilities."}
  ]
},

/* ---------------- 3: Web ---------------- */
{
  id:"m3", num:"03", code:"WEB", est:"12 min",
  title:"Walk the web server",
  sub:"Port 80 is open. Web apps are the most common way in — so you learn to read HTTP, find hidden paths, and pick up what people leave lying around.",
  tags:["HTTP","curl","gobuster","enumeration"],
  brief:{from:"// target 10.10.14.20:80 — Acme internal portal",
    lines:[
      "The scan found Apache on port 80. Web servers almost always hide more than the home page shows — forgotten admin panels, backups, config files.",
      "You'll inspect the HTTP responses, read the files the site tells robots to avoid, then brute-force the directory structure to find what isn't linked anywhere. Something careless is waiting in a backup folder."
    ]},
  cards:[
    {i:"http",h:"HTTP is a request and a response",
     html:`<p>Your browser sends a <b>request</b> (<span class="cmdtag">GET /</span>); the server sends a <b>response</b> with a status code:</p>
     <ul><li><span class="cmdtag">200</span> OK · <span class="cmdtag">301/302</span> redirect</li><li><span class="cmdtag">401/403</span> unauthorized / forbidden (something's there!)</li><li><span class="cmdtag">404</span> not found · <span class="cmdtag">500</span> server error</li></ul>
     <p class="muted">A <span class="cmdtag">403</span> is interesting — the path exists but you're blocked. A <span class="cmdtag">404</span> means nothing's there.</p>`},
    {i:"curl",h:"curl — fetch anything by hand",
     html:`<p><span class="cmdtag">curl http://10.10.14.20</span> downloads a page's raw content. Add <span class="cmdtag">-I</span> to see only the response <b>headers</b> — the <span class="cmdtag">Server:</span> header often leaks the exact software and version.</p>
     <p>Always read <span class="cmdtag">/robots.txt</span>: it tells search engines which paths to skip, which conveniently lists the paths someone wanted hidden.</p>`},
    {i:"gobuster",h:"Directory brute-forcing",
     html:`<p>Most pages aren't linked from anywhere. <span class="cmdtag">gobuster</span> takes a <b>wordlist</b> of common names and asks the server about each one, reporting which exist:</p>
     <p><span class="cmdtag">gobuster dir -u http://10.10.14.20 -w wordlist.txt</span></p>
     <ul><li><span class="cmdtag">dir</span> = directory-brute mode</li><li><span class="cmdtag">-u</span> = target URL</li><li><span class="cmdtag">-w</span> = wordlist of paths to try</li></ul>
     <div class="tip"><b>Mindset</b><span>This is enumeration again: methodically ask "does this exist?" thousands of times. Patience beats cleverness.</span></div>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({usr:D({share:D({wordlists:D({"common.txt":F("admin\nbackup\nlogin\nimages\nindex.html\nuploads\ncss\njs")})})}),home:D({analyst:D({})})})},
    tools:{
      curl:(argv)=>{
        const headOnly=argv.includes("-I")||argv.includes("--head");
        const url=argv.find(x=>/^https?:\/\//.test(x)||/10\.10\.14\.20/.test(x))||"";
        if(!url)return[{t:"curl: no URL. Try: curl http://10.10.14.20",c:"red"}];
        const path=(url.split("10.10.14.20")[1]||"/").replace(/^:?80/,"")||"/";
        const headers=["HTTP/1.1 200 OK","Date: Thu, 17 Dec 2026 10:40:11 GMT","Server: Apache/2.4.41 (Ubuntu)","Content-Type: text/html; charset=UTF-8"];
        if(/robots\.txt/.test(path))return ["User-agent: *","Disallow: /admin","Disallow: /backup"];
        if(/\/backup\/?$/.test(path))return [{t:"<html><head><title>Index of /backup</title></head><body>",c:"white"},'<h1>Index of /backup</h1>',' <a href="creds.bak">creds.bak</a>   17-Dec-2026 09:02   64',' <a href="site.tar.gz">site.tar.gz</a>  12-Nov-2026 14:20   2.1M',"</body></html>"];
        if(/creds\.bak/.test(path))return [{t:"# DB restore notes — do not commit",c:"dim"},"# portal admin login:","admin:S3cur3Acme!2026",{t:"# rotate after migration (we didn't)",c:"dim"}];
        if(/\/admin\/?$/.test(path)){if(headOnly)return ["HTTP/1.1 302 Found","Server: Apache/2.4.41 (Ubuntu)","Location: /admin/login"];return ["<html><body><h1>Acme Portal — Admin Login</h1>",'<form method=post action=/admin/login><input name=user><input name=pass type=password></form>',"</body></html>"];}
        if(headOnly)return headers;
        return [{t:"<!DOCTYPE html>",c:"white"},"<html><head><title>Acme Corp — Internal Portal</title></head>","<body><h1>Welcome to the Acme internal portal</h1>","<p>Staff only. <a href=/admin>Admin</a></p>","</body></html>"];
      },
      gobuster:(argv)=>{
        if(argv[0]!=="dir")return[{t:"gobuster: specify a mode. Try: gobuster dir -u http://10.10.14.20 -w <wordlist>",c:"red"}];
        const u=argv[argv.indexOf("-u")+1]||"(none)";
        const w=argv[argv.indexOf("-w")+1]||"(none)";
        if(u==="(none)")return[{t:"gobuster dir: -u <url> is required",c:"red"}];
        return[{t:"===============================================================",c:"dim"},{t:"Gobuster v3.6",c:"white"},
          {t:"[+] Url:        "+u,c:"dim"},{t:"[+] Method:     GET",c:"dim"},{t:"[+] Wordlist:   "+w,c:"dim"},{t:"[+] Status codes: 200,204,301,302,307,401,403",c:"dim"},
          {t:"===============================================================",c:"dim"},
          {t:"/index.html           (Status: 200) [Size: 178]",c:"green"},
          {t:"/admin                (Status: 301) [--> /admin/]",c:"green"},
          {t:"/backup               (Status: 200) [Size: 412]",c:"green"},
          {t:"/css                  (Status: 301) [--> /css/]",c:"green"},
          {t:"===============================================================",c:"dim"},{t:"Finished",c:"dim"}];
      }
    }},
  tasks:[
    {id:"t3a",p:"Fetch the HTTP response headers from the web server.",ans:"curl -I http://10.10.14.20",hint:"curl with the -I flag shows headers only. Target http://10.10.14.20",
      ok:(a)=>a.cmd==="curl"&&/-I|--head/.test(a.raw)&&/10\.10\.14\.20/.test(a.raw)},
    {id:"t3b",p:"Read the site's robots.txt file.",ans:"curl http://10.10.14.20/robots.txt",hint:"curl the URL ending in /robots.txt",
      ok:(a)=>a.cmd==="curl"&&/robots\.txt/.test(a.raw)},
    {id:"t3c",p:"Brute-force the directories with gobuster.",ans:"gobuster dir -u http://10.10.14.20 -w /usr/share/wordlists/common.txt",hint:"gobuster dir -u <url> -w <wordlist>. Any wordlist path works in the lab.",
      ok:(a)=>a.cmd==="gobuster"&&a.args[0]==="dir"&&/-u/.test(a.raw)&&/10\.10\.14\.20/.test(a.raw)},
    {id:"t3d",p:"Read the creds.bak file hiding in the /backup directory.",ans:"curl http://10.10.14.20/backup/creds.bak",hint:"curl the full path: http://10.10.14.20/backup/creds.bak",
      ok:(a)=>a.cmd==="curl"&&/backup\/creds\.bak/.test(a.raw)}
  ],
  quiz:[
    {q:"A path returns HTTP 403. What's the most useful read?",
     opts:["Nothing is there — move on","The resource exists but you're forbidden — worth probing","The server crashed","You're successfully logged in"],a:1,
     e:"403 Forbidden means the resource exists but access is denied. That's a signpost worth investigating, unlike a 404."},
    {q:"Why read /robots.txt on a target?",
     opts:["It blocks your scanner","It lists paths the owner told crawlers to avoid — often the sensitive ones","It contains the admin password","It speeds up curl"],a:1,
     e:"robots.txt advertises exactly which directories someone wanted kept out of search results — a free map to interesting paths."},
    {q:"What does gobuster's -w flag provide?",
     opts:["The target web address","The wordlist of names to try","The number of threads","The output file"],a:1,
     e:"-w points to the wordlist; gobuster requests each entry against the -u URL and reports which exist."}
  ]
},

/* ---------------- 4: Access ---------------- */
{
  id:"m4", num:"04", code:"ACCESS", est:"11 min",
  title:"Get your foothold",
  sub:"You found credentials in a careless backup. Now you learn how access really happens — weak passwords, reused secrets, and logging in like you belong.",
  tags:["credentials","hydra","ssh","auth"],
  brief:{from:"// loot from mission 03 — /backup/creds.bak",
    lines:[
      "The backup folder handed you a line: admin:S3cur3Acme!2026. In the real world, most breaches don't start with a flashy exploit — they start with a valid login. Stolen, reused, guessed, or left in a file exactly like this one.",
      "You'll confirm the credential works, understand how attackers test logins at scale (and why that's dangerous), then use SSH to open a shell on the box as the admin user."
    ]},
  cards:[
    {i:"creds",h:"Credentials beat exploits",
     html:`<p>The quietest way in is the front door with a real key. Attackers get keys from: <b>default</b> passwords never changed, <b>weak</b> passwords that are guessable, <b>reused</b> passwords leaked from another breach, and <b>exposed</b> secrets left in code, backups, or configs — like the one you just found.</p>
     <div class="tip"><b>Defender's lesson</b><span>This is why MFA, password managers, and secret-scanning exist. A password in a backup file is a breach waiting to happen.</span></div>`},
    {i:"spray",h:"Brute force vs password spraying",
     html:`<p><b>Brute force</b> throws many passwords at one account — fast, but it trips account lockouts and screams in the logs. <b>Password spraying</b> tries one common password across many accounts, staying under lockout thresholds. Both are loud and should only ever run against authorized targets.</p>`},
    {i:"hydra",h:"hydra — testing logins",
     html:`<p>In an authorized test, <span class="cmdtag">hydra</span> automates login attempts against a service:</p>
     <p><span class="cmdtag">hydra -l admin -P wordlist.txt ssh://10.10.14.20</span></p>
     <ul><li><span class="cmdtag">-l</span> single username (<span class="cmdtag">-L</span> for a list)</li><li><span class="cmdtag">-P</span> a password wordlist (<span class="cmdtag">-p</span> for one password)</li><li>the <span class="cmdtag">ssh://</span> part names the service and target</li></ul>`},
    {i:"ssh",h:"SSH — your remote shell",
     html:`<p>With a valid credential, <span class="cmdtag">ssh admin@10.10.14.20</span> opens an interactive shell on the target. You're now <i>on</i> the machine, as that user — a genuine foothold. From here, everything you learned in Module 00 applies, on their box.</p>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({home:D({analyst:D({"creds.bak":F("admin:S3cur3Acme!2026"),"rockyou.txt":F("123456\npassword\nadmin\nS3cur3Acme!2026\nletmein")})})})},
    tools:{
      hydra:(argv)=>{
        const user=argv[argv.indexOf("-l")+1];
        const list=argv.indexOf("-P")>=0;
        const svc=argv.find(x=>/ssh:\/\//.test(x));
        if(!svc)return[{t:"hydra: specify service, e.g. ssh://10.10.14.20",c:"red"}];
        if(!user)return[{t:"hydra: give a username with -l admin",c:"red"}];
        return[{t:"Hydra v9.5 (c) 2024 by van Hauser/THC - for legal purposes only",c:"dim"},
          {t:"[DATA] attacking ssh://10.10.14.20:22/",c:"dim"},
          {t:"[22][ssh] host: 10.10.14.20   login: "+user+"   password: S3cur3Acme!2026",c:"green"},
          {t:"1 of 1 target successfully completed, 1 valid password found",c:"white"}];
      },
      ssh:(argv,shell)=>{
        const tgt=argv.find(x=>/@/.test(x)||/10\.10\.14\.20/.test(x));
        if(!tgt)return[{t:"usage: ssh user@host",c:"red"}];
        const user=tgt.includes("@")?tgt.split("@")[0]:"admin";
        shell._connected={user:user,host:"acme-web"};
        return[tgt.includes("@")?user+"@10.10.14.20's password: "+"*".repeat(13):"",
          {t:"Welcome to Ubuntu 20.04.6 LTS (GNU/Linux 5.4.0 x86_64)",c:"white"},
          {t:" * Documentation:  https://help.ubuntu.com",c:"dim"},"Last login: Thu Dec 17 09:51:22 2026 from 10.10.14.9",
          {t:"You're in. The prompt below is now "+user+"@acme-web — you have a foothold.",c:"green"},
          {t:"(Lab note: explore with id, ls, cat — then head to Module 05.)",c:"cyan"}];
      }
    }},
  tasks:[
    {id:"t4a",p:"Read the creds.bak file you recovered.",ans:"cat creds.bak",hint:"cat the file name you looted in the last mission.",
      ok:(a)=>a.cmd==="cat"&&a.args.some(x=>/creds\.bak/.test(x))},
    {id:"t4b",p:"Use hydra to confirm the admin login over SSH.",ans:"hydra -l admin -P rockyou.txt ssh://10.10.14.20",hint:"hydra -l admin -P <wordlist> ssh://10.10.14.20",
      ok:(a)=>a.cmd==="hydra"&&/-l\s+\w+/.test(a.raw)&&/ssh:\/\//.test(a.raw)},
    {id:"t4c",p:"SSH into the target as the admin user to get your shell.",ans:"ssh admin@10.10.14.20",hint:"ssh admin@10.10.14.20",
      ok:(a)=>a.cmd==="ssh"&&/admin@10\.10\.14\.20|10\.10\.14\.20/.test(a.raw)}
  ],
  quiz:[
    {q:"Which statement best reflects how real-world breaches most often begin?",
     opts:["A zero-day exploit no one has seen","A valid credential — guessed, reused, or exposed","Physically stealing a server","Cutting the network cable"],a:1,
     e:"Valid-credential abuse (phishing, reuse, leaked secrets) is consistently among the top initial-access methods. Flashy exploits are the exception, not the rule."},
    {q:"What makes password spraying different from brute force?",
     opts:["It tries one common password across many accounts to dodge lockouts","It only works on Windows","It needs no wordlist","It's always undetectable"],a:0,
     e:"Spraying = one password, many accounts (stays under per-account lockout limits). Brute force = many passwords, one account (trips lockouts fast)."},
    {q:"In hydra, what does the -P flag supply?",
     opts:["A single password","A password wordlist to try","The protocol","The port"],a:1,
     e:"-P takes a file of passwords. Lowercase -p would be a single password; -L/-l do the same for usernames."}
  ]
},

/* ---------------- 5: Privesc ---------------- */
{
  id:"m5", num:"05", code:"ROOT", est:"13 min",
  title:"Climb to root",
  sub:"You're on the box as a limited user. Privilege escalation turns that foothold into full control — then you document everything and leave it as you found it.",
  tags:["privesc","sudo","SUID","reporting"],
  brief:{from:"// shell as admin@acme-web — goal: root",
    lines:[
      "You have a shell, but admin is an ordinary user. The crown is root (uid 0) — total control of the machine. Privilege escalation is the art of finding the one misconfiguration that lets a normal user become root.",
      "You'll enumerate your own privileges, spot a dangerous sudo rule, and abuse an allowed binary to spawn a root shell. Then — the part that pays the bills — you write it up and restore the system. An engagement isn't done until the report is."
    ]},
  cards:[
    {i:"who",h:"First, know thyself",
     html:`<p>Before escalating, map your own position:</p>
     <ul><li><span class="cmdtag">id</span> — your user id and groups (uid 0 = root)</li><li><span class="cmdtag">whoami</span> — your username</li><li><span class="cmdtag">sudo -l</span> — what you're allowed to run <i>as another user</i>, often root</li></ul>
     <p class="muted">That last one is the single highest-value check on a Linux box.</p>`},
    {i:"vectors",h:"Where root hides",
     html:`<p>Common escalation paths a pentester checks:</p>
     <ul><li><b>sudo rules</b> — a binary you can run as root without a password</li><li><b>SUID binaries</b> — programs that run as their owner; find them with <span class="cmdtag">find / -perm -4000 2>/dev/null</span></li><li><b>cron jobs</b> running as root that you can edit</li><li><b>weak file permissions</b> on sensitive files</li><li>a vulnerable <b>kernel</b> version</li></ul>`},
    {i:"gtfo",h:"GTFOBins — turning tools into weapons",
     html:`<p>Many ordinary binaries can spawn a shell. If <span class="cmdtag">sudo -l</span> says you may run, say, <span class="cmdtag">find</span> as root, then <span class="cmdtag">sudo find . -exec /bin/sh \\; -quit</span> gives you a <b>root shell</b> — because that child shell inherits root. The project <b>GTFOBins</b> catalogs these tricks per binary.</p>
     <div class="tip"><b>The lesson for defenders</b><span>"NOPASSWD" on a flexible binary like find, vim, or awk is effectively handing out root. Least privilege is the whole game.</span></div>`},
    {i:"report",h:"The work isn't the hack — it's the report",
     html:`<p>A professional engagement delivers a <b>report</b>: what you found, how you exploited it, the business impact, and clear remediation steps. You restore anything you changed, remove any tooling you dropped, and verify the client can reproduce your findings. Quiet, documented, reversible.</p>`}
  ],
  shell:{user:"admin",host:"acme-web",cwd:"/home/admin",
    fs:{"/":D({home:D({admin:D({"notes.txt":F("reminder: ops left me a sudo rule for find during the migration...\nnever got cleaned up."),"user.flag":F("FOOTHOLD{low_priv_user_access}")})}),root:D({"root.flag":F("FOOTHOLD{privilege_escalation_complete}")}),etc:D({"passwd":F("root:x:0:0:root:/root:/bin/bash\nadmin:x:1001:1001::/home/admin:/bin/bash\nsvc-deploy:x:1002:1002::/home/svc-deploy:/usr/sbin/nologin")})})},
    tools:{
      "sudo":(argv,shell)=>{
        if(argv[0]==="-l"||argv.includes("-l")){
          return["Matching Defaults entries for admin on acme-web:","    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin","",
            "User admin may run the following commands on acme-web:",{t:"    (root) NOPASSWD: /usr/bin/find",c:"green"}];
        }
        const cmd=argv[0];
        if(cmd==="find"&&/-exec/.test(argv.join(" "))&&/\/bin\/(sh|bash)/.test(argv.join(" "))){
          shell._root=true;
          return[{t:"# whoami says it all — you spawned a shell as root via the sudo find rule.",c:"green"},
            {t:"# You are now uid=0(root). Try: id   then   cat /root/root.flag",c:"cyan"}];
        }
        if(cmd==="find")return[{t:"sudo find ran as root, but spawned no shell. Hint: find . -exec /bin/sh \\; -quit",c:"dim"}];
        return[{t:"Sorry, user admin is not allowed to execute '"+(cmd||"")+"' as root on acme-web.",c:"red"},{t:"(Check what you CAN run: sudo -l)",c:"dim"}];
      },
      find:(argv)=>{
        const perm=argv.includes("-perm");
        if(perm&&argv.some(x=>/4000/.test(x))){
          return["/usr/bin/find","/usr/bin/passwd","/usr/bin/sudo","/usr/bin/mount","/usr/bin/newgrp","/usr/bin/chsh"];
        }
        return[{t:"find: searching... (tip for SUID hunting: find / -perm -4000 2>/dev/null)",c:"dim"}];
      }
    }},
  tasks:[
    {id:"t5a",p:"Check your current user and groups.",ans:"id",hint:"Two letters: id.",
      ok:(a)=>a.cmd==="id"},
    {id:"t5b",p:"List what you're allowed to run as root.",ans:"sudo -l",hint:"sudo -l shows your sudo privileges. This is the key check.",
      ok:(a)=>a.cmd==="sudo"&&/-l/.test(a.raw)},
    {id:"t5c",p:"Abuse the sudo find rule to spawn a root shell.",ans:"sudo find . -exec /bin/sh \\; -quit",hint:"sudo find . -exec /bin/sh \\; -quit  — the -exec runs a shell as root.",
      ok:(a)=>a.cmd==="sudo"&&a.args[0]==="find"&&/-exec/.test(a.raw)&&/\/bin\/(sh|bash)/.test(a.raw)},
    {id:"t5d",p:"Read the root flag at /root/root.flag.",ans:"cat /root/root.flag",hint:"Once you're root: cat /root/root.flag",
      ok:(a)=>a.cmd==="cat"&&a.args.some(x=>/root\.flag/.test(x))}
  ],
  quiz:[
    {q:"What single command most quickly reveals a likely privilege-escalation path on Linux?",
     opts:["ls -la","sudo -l","pwd","cd /root"],a:1,
     e:"sudo -l lists exactly what you may run as another user (often root) — frequently the fastest route to escalation."},
    {q:"A sudo rule lets you run /usr/bin/find as root with NOPASSWD. Why is that dangerous?",
     opts:["find can't do anything harmful","find can execute other programs (-exec), so it can spawn a root shell","It only lets you search files","It logs you out"],a:1,
     e:"find's -exec can launch any program — including /bin/sh — as root. GTFOBins catalogs this and many similar abuses."},
    {q:"When is a penetration test actually finished?",
     opts:["The moment you get root","When you've deleted the logs","When findings are documented, impact explained, and the system restored","When you share the flags online"],a:2,
     e:"The deliverable is the report: clear findings, business impact, remediation — plus cleaning up anything you changed. Deleting logs or leaking flags is unethical and often illegal."}
  ]
},

/* ---------------- 6: Metasploit ---------------- */
{
  id:"m6", num:"06", code:"METASPLOIT", est:"12 min",
  title:"Let the framework do it",
  sub:"Known-vulnerable software has known exploits. Metasploit packages them into one repeatable workflow: search, use, set the target, exploit.",
  tags:["Metasploit","exploit","CVE","Kali"],
  brief:{from:"// Acme legacy server — 10.10.14.30",
    lines:[
      "Acme kept an ancient file server running \"just in case.\" A version scan shows vsftpd 2.3.4 — an FTP daemon that, in 2011, shipped with a backdoor slipped into its source code. Connect with a username ending in ':)' and it opens a root shell on port 6200. It's catalogued as CVE-2011-2523.",
      "You could trigger it by hand, but this is exactly what Metasploit is for: a framework that turns a known flaw into a repeatable search \u2192 use \u2192 set \u2192 exploit workflow. Pop the box and confirm you landed as root."
    ]},
  cards:[
    {i:"what",h:"What Metasploit actually is",
     html:`<p>Metasploit is a <b>framework</b> — a large, organized library of ready-made <b>exploits</b>, <b>payloads</b> (the code that runs once you're in), and <b>auxiliary</b> tools (scanners, fuzzers). It ships with Kali, and you drive it from a console called <span class="cmdtag">msfconsole</span>.</p>
     <p class="muted">It doesn't discover unknown flaws for you — you still need recon and a version number. What it does is make <i>using</i> a known flaw fast and repeatable.</p>`},
    {i:"flow",h:"The five-step rhythm",
     html:`<p>Nearly every Metasploit session is the same loop:</p>
     <ul><li><span class="cmdtag">search vsftpd</span> — find a module</li><li><span class="cmdtag">use exploit/unix/ftp/vsftpd_234_backdoor</span> — select it</li><li><span class="cmdtag">show options</span> — see what it needs</li><li><span class="cmdtag">set RHOSTS 10.10.14.30</span> — fill in the target</li><li><span class="cmdtag">exploit</span> — fire it</li></ul>`},
    {i:"opts",h:"RHOSTS, RPORT, and payloads",
     html:`<p><b>RHOSTS</b> is the remote (target) host; <b>RPORT</b> its port. For exploits that call back to you, you'd also set <b>LHOST</b> — your own machine. A payload might be a plain <b>command shell</b> or a <b>Meterpreter</b> session: a richer agent that can grab files, screenshots, and password hashes.</p>
     <p class="muted">This backdoor hands you a shell that is already <b>root</b>, because the vulnerable service itself runs as root. No privilege escalation needed this time.</p>`},
    {i:"real",h:"Only ever on authorized targets",
     html:`<div class="tip"><b>Real tool, real law</b><span>Metasploit fires genuine exploits at real CVEs. Practice it on a machine built for it — <b>Metasploitable</b>, Hack The Box, or TryHackMe — never anything you don't own or aren't hired to test.</span></div>`}
  ],
  shell:{user:"analyst",host:"kali",cwd:"/home/analyst",
    fs:{"/":D({home:D({analyst:D({"targets.txt":F("legacy FTP box: 10.10.14.30\nnmap -sV showed: vsftpd 2.3.4  (CVE-2011-2523 backdoor)")})}),root:D({"proof.txt":F("FOOTHOLD{metasploit_vsftpd_root}")})})},
    tools:{
      nmap:(argv)=>{
        if(!argv.some(x=>/10\.10\.14\.30/.test(x)))return[{t:"This lab's target is 10.10.14.30. Try: nmap -sV 10.10.14.30",c:"dim"}];
        return[{t:"Starting Nmap 7.94 ( https://nmap.org )",c:"dim"},"Nmap scan report for 10.10.14.30","Host is up (0.013s latency).","",
          {t:"PORT   STATE SERVICE VERSION",c:"white"},
          {t:"21/tcp open  ftp     vsftpd 2.3.4",c:"green"},
          {t:"22/tcp open  ssh     OpenSSH 4.7p1 Debian 8ubuntu1",c:"green"},"",
          {t:"Nmap done.",c:"dim"},{t:"Heads up: vsftpd 2.3.4 shipped with a known backdoor (CVE-2011-2523).",c:"cyan"}];
      },
      msfconsole:(argv,shell)=>{
        shell._mode="msf";shell._msf={module:null,opts:{}};
        return[
          {t:"       =[ metasploit v6.4.9-dev                          ]",c:"dim"},
          {t:"+ -- --=[ 2398 exploits - 1235 auxiliary - 422 post       ]",c:"dim"},
          {t:"+ -- --=[ 1391 payloads - 46 encoders - 11 nops           ]",c:"dim"},"",
          {t:"[*] Metasploit Framework console (simulated for this lab)",c:"cyan"},
          {t:"Start with:  search vsftpd   then  use 0.   'help' lists commands, 'exit' leaves.",c:"dim"}];
      }
    }},
  tasks:[
    {id:"t6a",p:"Launch the Metasploit console.",ans:"msfconsole",hint:"Just type msfconsole.",
      ok:(a)=>a.cmd==="msfconsole"},
    {id:"t6b",p:"Search Metasploit for a vsftpd exploit.",ans:"search vsftpd",hint:"Inside the console: search vsftpd",
      ok:(a)=>/^search\s+vsftpd/i.test(a.raw)},
    {id:"t6c",p:"Select the vsftpd 2.3.4 backdoor module.",ans:"use exploit/unix/ftp/vsftpd_234_backdoor",hint:"use exploit/unix/ftp/vsftpd_234_backdoor  (or: use 0)",
      ok:(a)=>/^use\s+(0\b|\S*vsftpd_234_backdoor)/i.test(a.raw)},
    {id:"t6d",p:"Set the target host (RHOSTS) to 10.10.14.30.",ans:"set RHOSTS 10.10.14.30",hint:"set RHOSTS 10.10.14.30",
      ok:(a)=>/^set\s+rhosts?\s+10\.10\.14\.30/i.test(a.raw)},
    {id:"t6e",p:"Launch the exploit.",ans:"exploit",hint:"Type exploit (or run). Make sure the module and RHOSTS are set first.",
      ok:(a,s)=>/^(exploit|run)\b/i.test(a.raw)&&!!s&&!!s._connected&&s._connected.user==="root"},
    {id:"t6f",p:"Confirm you landed as root on the target.",ans:"whoami",hint:"Once the session opens: whoami (or id) — it should say root.",
      ok:(a,s)=>(a.cmd==="whoami"||a.cmd==="id")&&!!s&&!!s._connected&&s._connected.user==="root"}
  ],
  quiz:[
    {q:"What does Metasploit give you?",
     opts:["A scanner that finds unknown vulnerabilities on its own","An organized framework of ready-made exploits, payloads, and tools","A drop-in replacement for nmap","A password manager"],a:1,
     e:"Metasploit is a framework of modules — exploits, payloads, auxiliary tools. You still do recon to know what to use; it makes using a known flaw fast and repeatable."},
    {q:"In the vsftpd module, what does RHOSTS specify?",
     opts:["Your own attacking machine","The remote target host to attack","The payload type","A local listening port"],a:1,
     e:"RHOSTS = remote host(s), i.e. the target. LHOST would be your own machine, used by payloads that connect back to you."},
    {q:"Why did exploiting this FTP service hand you a root shell directly?",
     opts:["Metasploit always returns root","The vulnerable service ran as root, so the shell it spawned inherited root","You guessed the root password","FTP always runs as root"],a:1,
     e:"A spawned shell inherits the privileges of the exploited process. vsftpd ran as root here, so no separate privilege-escalation step was needed."}
  ]
}
];

/* ============================================================
   STATE
   ============================================================ */
const LS_KEY="foothold.v1";
const DEFAULT_STATE={ack:false,xp:0,current:"m0",done:[],tasksDone:{},quizDone:{}};
let STATE=structuredClone(DEFAULT_STATE);

function loadLS(){try{const r=localStorage.getItem(LS_KEY);return r?JSON.parse(r):null;}catch(e){return null;}}
function saveLS(){try{localStorage.setItem(LS_KEY,JSON.stringify(STATE));}catch(e){}}
function persist(){saveLS();window.claude?.hot?.snapshot?.(()=>STATE);}

function isUnlocked(idx){if(idx===0)return true;return STATE.done.includes(MISSIONS[idx-1].id);}
function missionById(id){return MISSIONS.find(m=>m.id===id);}
function missionIndex(id){return MISSIONS.findIndex(m=>m.id===id);}
function totalTasks(){return MISSIONS.reduce((n,m)=>n+m.tasks.length,0);}
function totalQuiz(){return MISSIONS.reduce((n,m)=>n+m.quiz.length,0);}
function maxXP(){return totalTasks()*10+totalQuiz()*10;}

/* ============================================================
   SHELL ENGINE
   ============================================================ */
function tokenize(line){
  const out=[];let cur="",q=null;
  for(const ch of line){
    if(q){if(ch===q){q=null;}else cur+=ch;}
    else if(ch==='"'||ch==="'"){q=ch;}
    else if(/\s/.test(ch)){if(cur){out.push(cur);cur="";}}
    else cur+=ch;
  }
  if(cur)out.push(cur);
  return out;
}
function normPath(cwd,p){
  if(!p)return cwd;
  if(p==="~"||p==="~/")return cwd.startsWith("/home/")?"/home/"+cwd.split("/")[2]:"/root";
  let base=p.startsWith("/")?[]:cwd.split("/").filter(Boolean);
  const parts=(p.startsWith("/")?p.slice(1):p).split("/");
  for(const seg of parts){if(seg===""||seg===".")continue;if(seg==="..")base.pop();else base.push(seg);}
  return "/"+base.join("/");
}
function getNode(fs,path){
  if(path==="/")return fs["/"];
  const parts=path.split("/").filter(Boolean);let node=fs["/"];
  for(const seg of parts){if(!node||node.type!=="dir"||!node.children[seg])return null;node=node.children[seg];}
  return node;
}

function makeShell(spec){
  const shell={user:spec.user,host:spec.host,cwd:spec.cwd,fs:spec.fs,tools:spec.tools||{},
    _connected:null,_root:false,_mode:"bash",_msf:null};
  shell.promptUser=()=>shell._root?"root":(shell._connected?shell._connected.user:shell.user);
  shell.promptHost=()=>shell._connected?shell._connected.host:shell.host;
  shell.promptSign=()=>shell._root?"#":"$";
  shell.shortCwd=()=>{const home="/home/"+shell.promptUser();if(shell.cwd===home)return "~";if(shell.cwd.startsWith(home+"/"))return "~"+shell.cwd.slice(home.length);return shell.cwd;};
  return shell;
}

function runCommand(shell,line){
  const argv=tokenize(line);
  if(argv.length===0)return{lines:[]};
  const cmd=argv[0];const args=argv.slice(1);
  const flags=args.filter(a=>a.startsWith("-")).join("");
  const info={cmd,args,flags,raw:line.trim()};

  // the metasploit console takes over input while it is open
  if(shell._mode==="msf")return handleMsf(shell,argv,info);

  // builtins
  if(cmd==="clear")return{lines:[],clear:true,info};
  if(cmd==="help"){
    const tools=Object.keys(shell.tools);
    return{lines:[
      {t:"Built-in: pwd, ls, cd, cat, grep, echo, whoami, id, clear",c:"white"},
      tools.length?{t:"This mission's tools: "+tools.join(", "),c:"cyan"}:"",
      {t:"Use the task checklist on the right to see what to try. ↑ recalls commands.",c:"dim"}
    ],info};
  }
  if(cmd==="whoami")return{lines:[shell.promptUser()],info};
  if(cmd==="id"){
    const u=shell.promptUser();
    if(u==="root")return{lines:["uid=0(root) gid=0(root) groups=0(root)"],info};
    if(u==="admin")return{lines:["uid=1001(admin) gid=1001(admin) groups=1001(admin)"],info};
    if(u==="analyst")return{lines:["uid=1000(analyst) gid=1000(analyst) groups=1000(analyst),27(sudo)"],info};
    return{lines:["uid=1000("+u+") gid=1000("+u+") groups=1000("+u+")"],info};
  }
  if(cmd==="echo")return{lines:[args.join(" ")],info};
  if(cmd==="pwd")return{lines:[shell.cwd],info};
  if(cmd==="cd"){
    let target=args.find(a=>!a.startsWith("-"));
    const dest=normPath(shell.cwd,target||("/home/"+shell.promptUser()));
    const node=getNode(shell.fs,dest);
    if(!node)return{lines:[{t:"cd: "+(target||"")+": No such file or directory",c:"red"}],info};
    if(node.type!=="dir")return{lines:[{t:"cd: "+target+": Not a directory",c:"red"}],info};
    shell.cwd=dest;return{lines:[],info};
  }
  if(cmd==="ls"){
    const showAll=/a/.test(flags);const long=/l/.test(flags);
    let target=args.find(a=>!a.startsWith("-"));
    const dir=normPath(shell.cwd,target);
    const node=getNode(shell.fs,dir);
    if(!node)return{lines:[{t:"ls: cannot access '"+(target||"")+"': No such file or directory",c:"red"}],info};
    if(node.type==="file")return{lines:[target],info};
    let names=Object.keys(node.children);
    if(!showAll)names=names.filter(n=>!n.startsWith("."));
    else names=[".",".."].concat(names);
    names.sort();
    if(long){
      const lines=names.map(n=>{
        if(n==="."||n==="..")return {t:"drwxr-xr-x  2 "+shell.promptUser()+" "+shell.promptUser()+"  4096 Dec 17 10:00 "+n,c:"white"};
        const ch=node.children[n];const isDir=ch.type==="dir";
        const size=isDir?"4096":String((ch.content||"").length);
        const perm=isDir?"drwxr-xr-x":"-rw-r--r--";
        return {t:perm+"  "+(isDir?"2":"1")+" "+shell.promptUser()+" "+shell.promptUser()+" "+size.padStart(5)+" Dec 17 10:00 "+n,c:isDir?"cyan":""};
      });
      return{lines:[{t:"total "+names.length,c:"dim"}].concat(lines),info};
    }
    return{lines:[{t:names.map(n=>node.children&&node.children[n]&&node.children[n].type==="dir"?n+"/":n).join("   "),c:"white"}],info};
  }
  if(cmd==="cat"){
    const files=args.filter(a=>!a.startsWith("-"));
    if(!files.length)return{lines:[{t:"cat: missing file operand",c:"red"}],info};
    let out=[];
    for(const f of files){
      const node=getNode(shell.fs,normPath(shell.cwd,f));
      if(!node)out.push({t:"cat: "+f+": No such file or directory",c:"red"});
      else if(node.type==="dir")out.push({t:"cat: "+f+": Is a directory",c:"red"});
      else out=out.concat((node.content||"").split("\n"));
    }
    return{lines:out,info};
  }
  if(cmd==="grep"){
    const rest=args.filter(a=>!a.startsWith("-"));
    const pat=rest[0];const files=rest.slice(1);
    if(!pat||!files.length)return{lines:[{t:"usage: grep PATTERN FILE",c:"red"}],info};
    const ci=/i/.test(flags);let out=[];
    for(const f of files){
      const node=getNode(shell.fs,normPath(shell.cwd,f));
      if(!node||node.type!=="file"){out.push({t:"grep: "+f+": No such file or directory",c:"red"});continue;}
      (node.content||"").split("\n").forEach(l=>{
        const hay=ci?l.toLowerCase():l;const needle=ci?pat.toLowerCase():pat;
        if(hay.includes(needle)){
          const html=l.replace(new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),ci?"gi":"g"),m=>"\u0001"+m+"\u0002");
          out.push({t:html,c:"",hl:true});
        }
      });
    }
    if(!out.length)return{lines:[],info};
    return{lines:out,info};
  }
  // mission tools
  if(shell.tools[cmd]){
    try{const res=shell.tools[cmd](args,shell);return{lines:res||[],info};}
    catch(e){return{lines:[{t:cmd+": lab error",c:"red"}],info};}
  }
  // unknown
  return{lines:[{t:cmd+": command not found",c:"red"},{t:"(type 'help' to see what's available here)",c:"dim"}],info};
}

/* ---- metasploit console (simulated) ---- */
function handleMsf(shell,argv,info){
  const c=(info.cmd||"").toLowerCase();
  const msf=shell._msf||(shell._msf={module:null,opts:{}});
  const R=(lines)=>({lines:lines,info});
  if(c==="")return R([]);
  if(c==="clear")return{lines:[],clear:true,info};
  if(c==="help"||c==="?")return R([{t:"search <term>   use <module>   show options   set <OPT> <value>   exploit (run)   back   exit",c:"white"}]);
  if(c==="exit"||c==="quit"){shell._mode="bash";return R([{t:"[*] Leaving the Metasploit console.",c:"dim"}]);}
  if(c==="back"){msf.module=null;return R([]);}
  if(c==="search"){
    if(/vsftpd/i.test(argv[1]||""))return R([
      {t:"Matching Modules",c:"white"},{t:"================",c:"dim"},"",
      {t:"   #  Name                                   Disclosure  Rank       Description",c:"dim"},
      {t:"   -  ----                                   ----------  ----       -----------",c:"dim"},
      {t:"   0  exploit/unix/ftp/vsftpd_234_backdoor   2011-07-03  excellent  VSFTPD v2.3.4 Backdoor Command Execution",c:"green"},"",
      {t:"Load it with:  use 0   (or  use exploit/unix/ftp/vsftpd_234_backdoor)",c:"dim"}]);
    return R([{t:"[-] No results for '"+(argv[1]||"")+"' in this lab. Try: search vsftpd",c:"red"}]);
  }
  if(c==="use"){
    const mod=argv[1]||"";
    if(mod==="0"||/vsftpd_234_backdoor/.test(mod)){msf.module="exploit/unix/ftp/vsftpd_234_backdoor";
      return R([{t:"[*] Using configured payload cmd/unix/interact",c:"dim"}]);}
    return R([{t:"[-] Failed to load module: "+(mod||"(none)"),c:"red"}]);
  }
  if(c==="show"){
    if(/option/i.test(argv[1]||"")){
      if(!msf.module)return R([{t:"[-] Select a module first:  use exploit/unix/ftp/vsftpd_234_backdoor",c:"red"}]);
      return R(["Module options (exploit/unix/ftp/vsftpd_234_backdoor):","",
        {t:"   Name    Current Setting  Required  Description",c:"dim"},
        {t:"   ----    ---------------  --------  -----------",c:"dim"},
        {t:"   RHOSTS  "+String(msf.opts.RHOSTS||"").padEnd(15)+"  yes       The target host",c:msf.opts.RHOSTS?"green":"white"},
        {t:"   RPORT   21               yes       The target port",c:"white"},"",
        {t:msf.opts.RHOSTS?"[*] Target set. Launch with: exploit":"[*] Set a target first:  set RHOSTS 10.10.14.30",c:"cyan"}]);
    }
    return R([{t:"Try: show options",c:"dim"}]);
  }
  if(c==="set"){
    const k=(argv[1]||"").toUpperCase();const v=argv.slice(2).join(" ");
    if(!k||!v)return R([{t:"Usage: set <OPTION> <value>   e.g. set RHOSTS 10.10.14.30",c:"red"}]);
    msf.opts[k==="RHOST"?"RHOSTS":k]=v;
    return R([k+" => "+v]);
  }
  if(c==="exploit"||c==="run"){
    if(!msf.module)return R([{t:"[-] No module selected.  use exploit/unix/ftp/vsftpd_234_backdoor",c:"red"}]);
    if(!msf.opts.RHOSTS)return R([{t:"[-] RHOSTS is not set.  set RHOSTS 10.10.14.30",c:"red"}]);
    const tgt=msf.opts.RHOSTS;
    shell._mode="bash";shell._root=true;shell._connected={user:"root",host:"acme-legacy"};
    return R([
      {t:"[*] "+tgt+":21 - Banner: 220 (vsFTPd 2.3.4)",c:"dim"},
      {t:"[*] "+tgt+":21 - USER: 331 Please specify the password.",c:"dim"},
      {t:"[+] "+tgt+":21 - Backdoor service has been spawned, handling...",c:"green"},
      {t:"[+] "+tgt+":21 - UID: uid=0(root) gid=0(root)",c:"green"},
      {t:"[*] Command shell session 1 opened (10.10.14.9 -> "+tgt+":6200)",c:"white"},"",
      {t:"You dropped into a root shell on the target. The prompt is now root@acme-legacy.",c:"cyan"},
      {t:"Confirm it:  whoami   id   cat /root/proof.txt",c:"cyan"}]);
  }
  return R([{t:"[-] Unknown command: "+c+"   (type help)",c:"red"}]);
}

/* ============================================================
   RENDER
   ============================================================ */
const main=document.getElementById("main");
const mlist=document.getElementById("mlist");
let activeShell=null, cmdHistory=[], histIdx=-1;

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function lineHTML(l){
  if(typeof l==="string")l={t:l,c:""};
  let txt=esc(l.t||"");
  if(l.hl)txt=txt.replace(/\u0001([^\u0002]*)\u0002/g,'<span class="c-red">$1</span>');
  const cls=l.c?" c-"+l.c:"";
  return '<span class="l'+cls+'">'+(txt||"&nbsp;")+'</span>';
}

function renderRail(){
  mlist.innerHTML="";
  MISSIONS.forEach((m,i)=>{
    const unlocked=isUnlocked(i);
    const done=STATE.done.includes(m.id);
    const active=STATE.current===m.id;
    const btn=document.createElement("button");
    btn.className="mitem"+(active?" active":"")+(done?" done":"");
    btn.disabled=!unlocked;
    btn.innerHTML='<span class="num">'+(done?"✓":m.num)+'</span>'+
      '<span class="mt"><b>'+esc(m.title)+'</b><small>'+(unlocked?m.code+" · "+m.est:"🔒 locked")+'</small></span>';
    btn.onclick=()=>{if(unlocked){STATE.current=m.id;persist();renderAll();window.scrollTo({top:0,behavior:"smooth"});}};
    mlist.appendChild(btn);
  });
}

function renderStats(){
  document.getElementById("xpval").textContent=STATE.xp;
  document.getElementById("donecount").textContent=STATE.done.length;
  const pct=Math.round(STATE.xp/maxXP()*100);
  document.getElementById("ring").style.setProperty("--p",pct);
  document.getElementById("ringpct").textContent=pct+"%";
}

function taskKey(mid){return STATE.tasksDone[mid]||(STATE.tasksDone[mid]=[]);}

function renderMission(){
  const m=missionById(STATE.current);
  const doneTasks=taskKey(m.id);
  const allTasksDone=m.tasks.every(t=>doneTasks.includes(t.id));
  const quizDone=STATE.quizDone[m.id];
  const missionDone=STATE.done.includes(m.id);

  let html="";
  html+='<div class="ethics-strip"><b>⚑ Authorized lab only</b><span>Everything here is simulated in your browser. Use these skills only where you have written permission.</span></div>';

  // header
  html+='<div class="eyebrow">Module '+m.num+' · '+m.code+'</div>';
  html+='<h1 class="mtitle">'+esc(m.title)+'</h1>';
  html+='<p class="msub">'+esc(m.sub)+'</p>';
  html+='<div class="meta-row"><span class="chip on">⏱ '+m.est+'</span>'+m.tags.map(t=>'<span class="chip">'+esc(t)+'</span>').join("")+'</div>';

  // brief
  html+='<div class="sec"><div class="sec-head"><span class="k">A/</span><h3>The scenario</h3></div>';
  html+='<div class="brief"><div class="from">'+esc(m.brief.from)+'</div>'+m.brief.lines.map(l=>'<p>'+esc(l)+'</p>').join("")+'</div></div>';

  // learn
  html+='<div class="sec"><div class="sec-head"><span class="k">B/</span><h3>Learn the moves</h3><span class="note">read ·'+m.cards.length+' cards</span></div>';
  html+='<div class="cards">'+m.cards.map(c=>'<div class="card"><h4><span class="ci">'+esc(c.i)+'</span>'+esc(c.h)+'</h4>'+c.html+'</div>').join("")+'</div></div>';

  // lab
  html+='<div class="sec"><div class="sec-head"><span class="k">C/</span><h3>Hands on the keyboard</h3><span class="note">lab</span></div>';
  html+='<div class="lab">';
  html+='<div class="term-wrap"><div class="term-bar"><span class="lights"><i></i><i></i><i></i></span><span class="tt">analyst@kali — bash</span><span class="host" id="termhost"></span></div>';
  html+='<div class="term" id="term" tabindex="0"></div>';
  html+='<div class="term-input-row"><span class="ps" id="termps"></span><input class="term-input" id="terminput" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="type a command, then Enter…" /></div></div>';
  // tasks
  html+='<div class="tasks"><h4>Objectives <span class="ct"><span id="taskcount">'+doneTasks.length+'</span>/'+m.tasks.length+'</span></h4>';
  m.tasks.forEach(t=>{
    const td=doneTasks.includes(t.id);
    html+='<div class="task'+(td?" done":"")+'" data-task="'+t.id+'">'+
      '<span class="box">'+(td?"✓":"")+'</span>'+
      '<span class="tb"><p>'+esc(t.p)+'</p><span class="ans">→ '+esc(t.ans)+'</span><span class="hint">'+esc(t.hint)+'</span></span>'+
      '<button class="hintbtn" data-hint="'+t.id+'">hint</button></div>';
  });
  html+='</div></div></div>';

  // quiz
  html+='<div class="sec"><div class="sec-head"><span class="k">D/</span><h3>Knowledge check</h3><span class="note">recall</span></div>';
  html+='<div class="quiz" id="quiz">';
  m.quiz.forEach((q,qi)=>{
    html+='<div class="q" data-q="'+qi+'"><div class="qn">Q'+(qi+1)+'</div><div class="qt">'+esc(q.q)+'</div><div class="opts">';
    q.opts.forEach((o,oi)=>{html+='<button class="opt" data-qi="'+qi+'" data-oi="'+oi+'"><span class="mk"></span><span>'+esc(o)+'</span></button>';});
    html+='</div><div class="expl"><b>Why:</b> '+esc(q.e)+'</div></div>';
  });
  html+='</div>';
  html+='<div class="actions"><button class="btn" id="checkbtn">Grade my answers</button><span class="result-note" id="quizresult"></span></div>';
  html+='</div>';

  // completion + next
  html+='<div class="complete-banner" id="cbanner"><h4>✓ Module '+m.num+' complete</h4><p id="cbtext"></p></div>';
  const idx=missionIndex(m.id);
  html+='<div class="actions">';
  if(idx<MISSIONS.length-1){
    html+='<button class="btn ghost" id="nextbtn"'+(missionDone?"":" disabled")+'>Next up: '+esc(MISSIONS[idx+1].title)+' →</button>';
  }else if(missionDone){
    html+='<span class="result-note">You\'ve finished the course. Now take it to a real practice lab — Hack The Box, TryHackMe, PortSwigger Web Security Academy, OverTheWire.</span>';
  }
  html+='</div>';

  main.innerHTML=html;

  wireLab(m);
  wireQuiz(m);
  wireTaskHints();
  updateCompleteBanner(m);
}

/* ---- terminal wiring ---- */
function wireLab(m){
  const spec=m.shell;
  activeShell=makeShell({user:spec.user,host:spec.host,cwd:spec.cwd,fs:structuredClone(spec.fs),tools:spec.tools});
  const termEl=document.getElementById("term");
  const input=document.getElementById("terminput");
  cmdHistory=[];histIdx=-1;

  function psHTML(){
    if(activeShell._mode==="msf"){
      const mod=activeShell._msf&&activeShell._msf.module;
      if(mod)return '<span style="color:var(--term-red)">msf6</span> <span class="h">exploit(</span><span class="p">'+esc(mod.replace("exploit/",""))+'</span><span class="h">)</span> <span class="s">&gt;</span>';
      return '<span style="color:var(--term-red)">msf6</span> <span class="s">&gt;</span>';
    }
    return '<span class="u">'+activeShell.promptUser()+'</span><span class="s">@</span><span class="h">'+activeShell.promptHost()+'</span><span class="s">:</span><span class="p">'+activeShell.shortCwd()+'</span><span class="s">'+activeShell.promptSign()+'</span>';
  }
  function refreshPS(){document.getElementById("termps").innerHTML=psHTML()+"&nbsp;";
    document.getElementById("termhost").textContent=activeShell._mode==="msf"?"msf6 console":(activeShell.promptUser()+"@"+activeShell.promptHost());}
  function echoLine(l){const d=document.createElement("div");d.innerHTML=l;termEl.appendChild(d);}
  function scroll(){termEl.scrollTop=termEl.scrollHeight;}

  // banner
  termEl.innerHTML="";
  echoLine(lineHTML({t:"Foothold lab · "+m.code+" ("+m.num+")",c:"cyan"}));
  echoLine(lineHTML({t:"Simulated shell. Type the objectives on the right. 'help' lists commands.",c:"dim"}));
  echoLine(lineHTML({t:" ",c:""}));
  refreshPS();

  function submit(raw){
    const line=raw;
    // echo the prompt + command
    echoLine('<span class="l prompt-line">'+psHTML()+' <span class="cmd">'+esc(line)+'</span></span>');
    const res=runCommand(activeShell,line);
    if(res.clear){termEl.innerHTML="";}
    else{(res.lines||[]).forEach(l=>echoLine(lineHTML(l)));}
    if(line.trim()){cmdHistory.push(line);histIdx=cmdHistory.length;}
    refreshPS();scroll();
    if(res.info&&line.trim())checkTasks(m,res.info);
  }

  input.addEventListener("keydown",e=>{
    if(e.key==="Enter"){const v=input.value;input.value="";submit(v);}
    else if(e.key==="ArrowUp"){if(cmdHistory.length){histIdx=Math.max(0,histIdx-1);input.value=cmdHistory[histIdx]||"";e.preventDefault();}}
    else if(e.key==="ArrowDown"){if(cmdHistory.length){histIdx=Math.min(cmdHistory.length,histIdx+1);input.value=cmdHistory[histIdx]||"";e.preventDefault();}}
  });
  termEl.addEventListener("click",()=>input.focus());
  main.querySelector(".term-input-row").addEventListener("click",()=>input.focus());
}

function checkTasks(m,info){
  const doneTasks=taskKey(m.id);
  let changed=false;
  m.tasks.forEach(t=>{
    if(!doneTasks.includes(t.id)){
      let pass=false;try{pass=t.ok(info,activeShell);}catch(e){pass=false;}
      if(pass){doneTasks.push(t.id);changed=true;awardXP(10);
        const el=main.querySelector('.task[data-task="'+t.id+'"]');
        if(el){el.classList.add("done");el.querySelector(".box").textContent="✓";
          el.querySelector(".ans").style.display="block";
          flashTerm(t);}
      }
    }
  });
  if(changed){document.getElementById("taskcount").textContent=doneTasks.length;persist();updateCompleteBanner(m);}
}
function flashTerm(t){
  const termEl=document.getElementById("term");if(!termEl)return;
  const d=document.createElement("div");d.innerHTML=lineHTML({t:"  ✓ objective complete  (+10 XP)",c:"green"});
  termEl.appendChild(d);termEl.scrollTop=termEl.scrollHeight;
}

function awardXP(n){STATE.xp=Math.min(maxXP(),STATE.xp+n);renderStats();}

/* ---- quiz wiring ---- */
function wireQuiz(m){
  const quiz=document.getElementById("quiz");
  const picks={};
  const prev=STATE.quizDone[m.id];
  quiz.querySelectorAll(".opt").forEach(btn=>{
    btn.onclick=()=>{
      if(quiz.dataset.graded)return;
      const qi=btn.dataset.qi;
      quiz.querySelectorAll('.opt[data-qi="'+qi+'"]').forEach(b=>b.classList.remove("sel"));
      btn.classList.add("sel");picks[qi]=parseInt(btn.dataset.oi,10);
    };
  });
  const checkbtn=document.getElementById("checkbtn");
  checkbtn.onclick=()=>{
    if(quiz.dataset.graded)return;
    if(Object.keys(picks).length<m.quiz.length){document.getElementById("quizresult").textContent="Answer every question first.";return;}
    quiz.dataset.graded="1";
    let correct=0;
    m.quiz.forEach((q,qi)=>{
      const sel=picks[qi];
      const qEl=quiz.querySelector('.q[data-q="'+qi+'"]');
      qEl.querySelectorAll(".opt").forEach(b=>{
        b.classList.add("locked");
        const oi=parseInt(b.dataset.oi,10);
        if(oi===q.a){b.classList.add("correct");b.querySelector(".mk").textContent="✓";}
        if(oi===sel&&sel!==q.a){b.classList.add("wrong");b.querySelector(".mk").textContent="✕";}
      });
      qEl.querySelector(".expl").style.display="block";
      if(sel===q.a)correct++;
    });
    const firstTime=!STATE.quizDone[m.id];
    STATE.quizDone[m.id]=true;
    if(firstTime)awardXP(correct*10);
    document.getElementById("quizresult").textContent=correct+" / "+m.quiz.length+" correct"+(correct<m.quiz.length?" — review the explanations.":" — clean sweep.");
    checkbtn.disabled=true;
    persist();updateCompleteBanner(m);
  };
  if(prev){/* already graded in a past session: reveal answers, no re-award */
    let correct=0;
    m.quiz.forEach((q,qi)=>{
      const qEl=quiz.querySelector('.q[data-q="'+qi+'"]');
      qEl.querySelectorAll(".opt").forEach(b=>{b.classList.add("locked");if(parseInt(b.dataset.oi,10)===q.a){b.classList.add("correct");b.querySelector(".mk").textContent="✓";}});
      qEl.querySelector(".expl").style.display="block";correct++;
    });
    quiz.dataset.graded="1";checkbtn.disabled=true;
    document.getElementById("quizresult").textContent="Already passed — explanations shown.";
  }
}

function wireTaskHints(){
  main.querySelectorAll(".hintbtn").forEach(b=>{
    b.onclick=()=>{const el=main.querySelector('.task[data-task="'+b.dataset.hint+'"] .hint');
      const open=el.style.display==="block";el.style.display=open?"none":"block";b.textContent=open?"hint":"hide";};
  });
}

function updateCompleteBanner(m){
  const doneTasks=taskKey(m.id);
  const allTasksDone=m.tasks.every(t=>doneTasks.includes(t.id));
  const quizDone=STATE.quizDone[m.id];
  const banner=document.getElementById("cbanner");
  const nextbtn=document.getElementById("nextbtn");
  if(allTasksDone&&quizDone){
    if(!STATE.done.includes(m.id)){STATE.done.push(m.id);persist();renderRail();renderStats();}
    const idx=missionIndex(m.id);
    banner.classList.add("show");
    document.getElementById("cbtext").textContent=idx<MISSIONS.length-1
      ? "Objectives cleared and knowledge check passed. The next module is unlocked in the rail."
      : "You've worked a full assessment end to end — recon to root to Metasploit. Take it to a real practice lab next.";
    if(nextbtn)nextbtn.disabled=false;
  }else{
    banner.classList.remove("show");
    if(nextbtn)nextbtn.disabled=true;
  }
}

function renderAll(){renderRail();renderStats();renderMission();
  const nb=document.getElementById("nextbtn");
  if(nb)nb.onclick=()=>{const idx=missionIndex(STATE.current);if(idx<MISSIONS.length-1){STATE.current=MISSIONS[idx+1].id;persist();renderAll();window.scrollTo({top:0,behavior:"smooth"});}};
}

/* ============================================================
   TOP BAR + GATE
   ============================================================ */
const gate=document.getElementById("gate");
const ackbox=document.getElementById("ackbox");
const ackbtn=document.getElementById("ackbtn");
ackbox.addEventListener("change",()=>{ackbtn.disabled=!ackbox.checked;});
ackbtn.addEventListener("click",()=>{STATE.ack=true;gate.classList.add("hide");persist();
  setTimeout(()=>{const i=document.getElementById("terminput");if(i)i.focus();},100);});

function applyTheme(t){if(t)document.documentElement.setAttribute("data-theme",t);}
let themePref=null;try{themePref=localStorage.getItem("foothold.theme");}catch(e){}
applyTheme(themePref);
document.getElementById("themebtn").onclick=()=>{
  const cur=document.documentElement.getAttribute("data-theme");
  const isDark=cur?cur==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
  const next=isDark?"light":"dark";applyTheme(next);
  try{localStorage.setItem("foothold.theme",next);}catch(e){}
};
document.getElementById("resetbtn").onclick=()=>{
  const term=document.getElementById("resetbtn");
  if(term.dataset.armed){STATE=structuredClone(DEFAULT_STATE);STATE.ack=true;persist();renderAll();term.dataset.armed="";term.style.color="";}
  else{term.dataset.armed="1";term.style.color="var(--crit)";term.title="Click again to confirm reset";
    setTimeout(()=>{term.dataset.armed="";term.style.color="";term.title="Reset all progress";},3000);}
};

/* ---- markdown export: hand over mission progress ---- */
addEventListener("claude:export",e=>{
  const rows=MISSIONS.map(m=>({
    "Module":m.num+" "+m.title,"Topic":m.code,"Status":STATE.done.includes(m.id)?"complete":(STATE.current===m.id?"in progress":"locked/pending")
  }));
  e.detail.setRows("#mlist",rows);
});

/* ============================================================
   BOOT
   ============================================================ */
function boot(hotData){
  const ls=loadLS();
  STATE=Object.assign(structuredClone(DEFAULT_STATE),ls||{},hotData||{});
  // sanity: ensure current is unlocked
  if(!missionById(STATE.current))STATE.current="m0";
  renderAll();
  if(STATE.ack)gate.classList.add("hide");else gate.classList.remove("hide");
}
window.claude?.hot?.snapshot?.(()=>STATE);
if(window.claude?.hot?.ready){window.claude.hot.ready(boot);}else{boot(null);}
