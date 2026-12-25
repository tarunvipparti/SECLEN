/**
 * Curated instant full textbook explanations for core flagship topics.
 * All other topics build full multi-mode explanations locally via
 * lib/local-explanation-engine.ts with zero API calls.
 */
export const DEEP_EXPLANATIONS: Record<string, string> = {
  'bug-bounty-fundamentals': `## What It Really Is

A **Bug Bounty Program** is a legal, structured agreement where an organization invites independent ethical hackers (security researchers) to find and privately report real vulnerabilities in its websites, APIs, mobile apps, or cloud systems—paying cash rewards (bounties) or public recognition when a verified issue is submitted responsibly.

Think of it like a city hiring licensed building inspectors from around the world who only get paid when they find a real unlocked vault door or structural crack—*before* burglars do. Unlike illegal hacking, every step of bug bounty hunting is governed by **written scope**, **rate limits**, and **Safe Harbor** rules that keep ethical researchers legally protected.

## How a Bug Bounty Program Works End to End

\`\`\`text
[1. Organization Launches Program] (Public or Private on HackerOne / Bugcrowd / Intigriti)
                |
                v
[2. Researcher Reads Scope & Rules] -> In-scope domains, forbidden actions, Safe Harbor
                |
                v
[3. Recon & Manual Testing] ---------> Map assets, APIs, JS bundles; test with 2 own accounts
                |
                v
[4. Write Clean Reproducible PoC] ---> Exact endpoint, minimal impact proof, clear fix advice
                |
                v
[5. Triage & Severity Validation] ---> Reproduce, check duplicates, score CVSS/impact
                |
                v
[6. Engineering Fixes & Retest] -----> Bounty paid + root-cause patch verified
\`\`\`

## Core Terms Every Bug Bounty Hunter Must Know

| Term | Plain-English Meaning |
| --- | --- |
| **In-Scope / Out-of-Scope** | Exact list of domains, apps, and APIs you *are* (and are *not*) legally allowed to test. |
| **Safe Harbor** | Legal promise protecting researchers acting in good faith within the published policy. |
| **VDP (Vulnerability Disclosure Program)** | Unpaid official channel (\`/.well-known/security.txt\`) letting anyone report bugs safely. |
| **PoC (Proof of Concept)** | Minimal, harmless demonstration proving a bug is real without touching other users' data. |
| **Triage** | Validation step verifying your report is real, reproducible, in-scope, and not a duplicate. |
| **Signal / Accuracy** | Your reputation ratio of valid vs. invalid reports—high signal unlocks lucrative private programs. |

## What Real Bug Bounty Hunters Actually Find

Automated scanners already catch basic outdated headers and obvious misconfigurations—so top researchers focus on **human-context bugs** scanners almost always miss:
- **IDOR / Broken Object Level Authorization (BOLA):** Swapping an invoice, document, or team ID between *two self-created test accounts* to verify whether the server checks ownership.
- **Business Logic Flaws:** Reusing single-use coupons, skipping payment/approval steps, or abusing race conditions in multi-step workflows.
- **SSRF & Cloud Metadata Leaks:** Tricking webhook or PDF/image-preview endpoints into requesting internal URLs.
- **Account Takeover (ATO) Chains:** Combining open redirects, weak OAuth \`redirect_uri\` checks, CORS reflection, or password-reset bugs.
- **Subdomain Takeovers:** Spotting dangling DNS \`CNAME\` records pointing at deleted cloud buckets or SaaS apps.

## Golden Rules of Ethical & Legal Research

1. **Always stop at minimal proof:** Never dump customer databases, alter production records, or read another real person's messages. Create **two test accounts of your own** and prove impact strictly between them.
2. **Read the policy every time:** Some programs strictly prohibit automated scanners, specific endpoints, or social engineering.
3. **Never test out-of-scope third-party vendors** (like a SaaS chat widget embedded on the target's homepage) unless explicitly included.
4. **Write reports busy engineers love:** Clear title, affected URL, exact reproduction steps, sanitized HTTP request/response, realistic business impact, and a concrete fix.

## How Organizations Build Strong Bug Bounty Programs

- **Start with a VDP first** (and publish \`/.well-known/security.txt\`) to establish fast internal triage and patching SLAs before adding cash payouts.
- **Fix root causes, not just single URLs:** When a researcher finds one IDOR on \`/api/v1/orders\`, audit *every* sibling endpoint sharing that controller or middleware.
- **Reward good-faith quality fairly** and keep scope crystal clear so researchers stay motivated to focus on your highest-risk crown jewels.`,

  kerberos: `## What It Really Is

Kerberos is the authentication protocol that lets users and computers inside an enterprise network (especially Microsoft Active Directory) prove who they are **without ever sending their password across the network**. Named after the three-headed dog guarding the underworld, it relies on a trusted third party—the **Key Distribution Center (KDC)**, which runs on every Domain Controller—to hand out short-lived, encrypted digital passes called **tickets**.

Think of Kerberos like checking into a large conference hotel. Instead of showing your passport (your password) to the restaurant, the gym, the pool, and every elevator attendant, you show your ID **once** at the front desk. The desk verifies who you are and gives you a tamper-proof wristband (**Ticket-Granting Ticket, or TGT**). Whenever you want to visit a specific room (a file share, web app, or database), you show your wristband to a voucher booth and receive a single-room keycard (**Service Ticket, or TGS**) that only works on that door and expires automatically.

## How It Works Under the Hood

Every Kerberos login follows a crisp 6-message exchange over **TCP/UDP port 88** between three participants: the **Client** (user/workstation), the **KDC** (Split into the Authentication Service \`AS\` and Ticket-Granting Service \`TGS\`), and the **Target Service** (like an SMB server or SQL database).

\`\`\`text
Client                 Domain Controller (KDC)              File Server (SMB)
  |                       [AS]         [TGS]                        |
  |-- (1) AS-REQ --------->|                                        |
  |   (username + timestamp|                                        |
  |    encrypted w/ hash)  |                                        |
  |<-- (2) AS-REP ---------|                                        |
  |   (TGT encrypted w/ krbtgt key + session key)                   |
  |                                                                 |
  |-- (3) TGS-REQ ---------------------->|                          |
  |   (TGT + SPN e.g. cifs/fs01.lab.local)                          |
  |<-- (4) TGS-REP ----------------------|                          |
  |   (Service Ticket encrypted w/ fs01's secret key)               |
  |                                                                 |
  |-- (5) AP-REQ (Service Ticket + authenticator) ----------------->|
  |<-- (6) AP-REP (optional mutual auth confirmation) --------------|
\`\`\`

1. **AS-REQ (Pre-Authentication):** Your workstation derives a symmetric key from your password hash and encrypts the current UTC timestamp inside an \`AS-REQ\`. Because the KDC already stores your hash in Active Directory, it tries to decrypt that timestamp. If it succeeds and the clock skew is within **5 minutes** (default policy), the KDC knows you possess the real password—without your password ever touching the wire.
2. **AS-REP (Issuing the TGT):** The KDC returns a **TGT** signed and encrypted with the **\`krbtgt\`** account's secret key. Your client cannot read or edit the TGT—it only stores it in memory and presents it back to the KDC. Inside the TGT sits your username, group memberships (the **PAC — Privilege Attribute Certificate**), and a fresh session key.
3. **TGS-REQ (Asking for a Resource):** When you open \`\\\\fs01.lab.local\\shared\`, your machine sends the TGT plus the requested **Service Principal Name (SPN)** (\`cifs/fs01.lab.local\`) to the TGS.
4. **TGS-REP (Issuing the Service Ticket):** The KDC decrypts your TGT using the \`krbtgt\` key, checks validity, and mints a **Service Ticket** encrypted with **\`fs01\`'s own computer account key**.
5. **AP-REQ (Accessing the Service):** Your client hands that Service Ticket directly to \`fs01\`. Because \`fs01\` already knows its own secret key, it decrypts the ticket locally—it doesn't even have to call the Domain Controller! It reads your group SIDs from the PAC and grants or denies file access.
6. **AP-REP (Mutual Auth):** Optionally, the server proves its own identity back to your client, confirming you aren't talking to an imposter.

## Core Components & Terminology

| Component / Term | What It Actually Does |
| --- | --- |
| **KDC** | Runs on Domain Controllers; houses both AS (initial login) and TGS (service tickets). |
| **\`krbtgt\`** | Special hidden AD account whose secret key signs/encrypts every TGT in the domain. |
| **TGT** | Short-lived master pass (~10 hours default) used exclusively to request service tickets. |
| **TGS / Service Ticket** | Resource-specific ticket encrypted with the target service's password hash. |
| **SPN** | Unique identifier tying a service instance (\`http/intranet.lab.local\`) to an AD account. |
| **PAC** | Signed structure inside tickets listing the user's SID and AD security group memberships. |

## Concrete Worked Example

Imagine analyst Maya opens an internal web app at \`https://wiki.lab.local\`:
- Maya signed in at 09:00 UTC → her Windows laptop holds a valid **TGT** cached in LSASS memory.
- At 09:45, her browser sees an \`HTTP 401\` header containing \`WWW-Authenticate: Negotiate\`.
- Windows looks up the SPN \`HTTP/wiki.lab.local\` in AD, sends a \`TGS-REQ\` to the DC on port 88, receives a \`TGS-REP\` containing the encrypted ticket for the wiki service account, and submits it inside the \`Authorization: Negotiate <base64-ticket>\` HTTP header.
- The wiki server decrypts the ticket with its own service key, verifies Maya's PAC groups, and opens the dashboard seamlessly—Single Sign-On (SSO) with zero password prompts.

## Why It Breaks (Conceptual Security & Authorized Assessment)

Because Kerberos tickets rely entirely on shared secret keys, almost every famous Active Directory Kerberos weakness exploits **weak keys, disabled pre-auth, or stolen encryption secrets**:
- **Kerberoasting:** Any normal domain user can request a Service Ticket for any account that has an SPN. If that service account uses a weak human-chosen password and permits legacy RC4 encryption, an offline assessor can audit whether the encrypted ticket could be cracked offline.
- **AS-REP Roasting:** If "Do not require Kerberos preauthentication" is checked on a user account, the DC hands out an encrypted \`AS-REP\` to anyone who asks by username alone—letting offline password strength checks run without triggering lockouts.
- **Golden / Silver Tickets:** If an attacker steals the \`krbtgt\` hash (Golden Ticket) or a server's machine hash (Silver Ticket), they can forge arbitrary valid tickets claiming Domain Admin membership completely offline.
- **Delegation Misconfigurations:** Unconstrained or overly broad constrained delegation allows a compromised server to impersonate visiting users toward other services.

## How Defenders Detect, Prevent & Harden It

- **Enforce AES-128/256 & Disable RC4/DES:** Force strong AES encryption across domain policies and service accounts so tickets resist offline cracking.
- **Use gMSA (Group Managed Service Accounts):** Give every service account an automatic, randomly generated **120-character password** rotated automatically by Active Directory—neutralizing Kerberoasting.
- **Rotate \`krbtgt\` Periodically:** Rotate the \`krbtgt\` password **twice** (separated by >10 hours to allow replication and ticket expiry) after any suspected compromise or on a planned hygiene cycle.
- **Enable Pre-Authentication Everywhere:** Audit AD regularly to confirm zero accounts have \`DONT_REQ_PREAUTH\` enabled.
- **Monitor Key Windows Security Event IDs:** Watch **4768** (TGT request), **4769** (TGS request—flag sudden bursts or RC4 encryption type \`0x17\`), **4771** (pre-auth failures), and **4776** (NTLM fallback spikes).

## Common Misconceptions & Mistakes

- **"Kerberos sends passwords encrypted over the network."** No—your password is converted into a key locally; only a timestamp (in AS-REQ) or session data is encrypted with it.
- **"Kerberos fails randomly because the firewall blocked it."** Actually, **clock drift > 5 minutes** between client and Domain Controller is the #1 real-world cause of Kerberos failures. Always sync everything to reliable NTP.
- **"Disabling NTLM isn't necessary if Kerberos is on."** When a client connects by raw **IP address** instead of hostname/FQDN (or SPN is missing), Windows silently downgrades to older NTLM!`,

  'system-hacking': `## What It Really Is

**System Hacking** is the discipline of understanding how attackers (and authorized penetration testers) move from **initial access or local credentials** to full control of an operating system—whether Windows, Linux, or macOS—and how defenders systematically prevent, detect, and eliminate every step in that chain.

It is not a single magic exploit. Think of an operating system like an office building after someone walks through the front lobby. They might start as a temporary visitor badge holder (a low-privileged web service account like \`www-data\` or \`IIS APPPOOL\`). System hacking covers the methodical steps of checking which keys are hanging in the closet (**enumeration**), verifying whether any passwords or hashes were left unlocked (**credential auditing**), discovering a maintenance door that gives building-manager privileges (**privilege escalation**), ensuring the door stays readable during a review (**persistence**), and documenting how to clean up and lock the entire building (**covering-tracks awareness & remediation**).

## How It Works Under the Hood

Inside authorized lab assessments and real incident reconstructions, host compromise almost always follows a recognizable lifecycle:

\`\`\`text
[1. Initial Access / Low-Priv Shell]
            |
            v
[2. Local Enumeration] ----> OS version, users, groups, sudo/ACLs, services, cron/tasks
            |
            v
[3. Credential Auditing] --> Hashes, SSH keys, env vars, config files, cached tokens
            |
            v
[4. Privilege Escalation] -> Misconfigured service, SUID binary, kernel flaw, weak token
            |
            v
[5. Post-Exploitation] ----> Verify impact, map lateral hosts, persistence checks
            |
            v
[6. Remediation & Hardening] -> Root cause fix, least privilege, EDR/auditd telemetry
\`\`\`

At the OS level, everything revolves around **identity tokens and access checks**. On Linux, every process runs with a UID/GID (UID \`0\` is \`root\`) and kernel capabilities. On Windows, every process carries an **Access Token** listing the user's SID, group memberships, and special privileges (like \`SeImpersonatePrivilege\` or \`SeDebugPrivilege\`). Whenever a process tries to read a file, bind a low port, or modify a service, the kernel compares the process's token against the resource's **ACL (Access Control List)** or permission bits. Privilege escalation happens whenever an attacker tricks a *higher-privileged* process, misconfigured binary, or unpatched kernel driver into acting on their behalf.

## Core Components & Terminology

| Concept | Meaning Inside OS Security |
| --- | --- |
| **Least Privilege** | Running every human and service account with the bare minimum rights needed to work. |
| **Privilege Escalation (Vertical)** | Moving from a standard/service user up to \`root\` (Linux) or \`SYSTEM\` / Administrator (Windows). |
| **SUID / sudo (Linux)** | Mechanisms letting standard users run specific programs with owner/root privileges. |
| **Unquoted Service Path / Weak ACL (Windows)** | Misconfigurations allowing replacement of an executable started by \`SYSTEM\`. |
| **Password Hash** | One-way mathematical digest (e.g., Argon2, bcrypt, NTLM, SHA-512 \`crypt\`) stored instead of plaintext. |
| **Persistence** | Configuration ensuring code restarts after reboot (cron, systemd, Registry Run keys, Scheduled Tasks). |

## Concrete Worked Example

Consider a routine **authorized Linux hardening audit** on a staging server (\`192.168.56.10\`). Suppose an engineer runs:

\`\`\`bash
id
sudo -l
find / -perm -4000 -type f 2>/dev/null
\`\`\`

If \`sudo -l\` reveals that the low-privileged \`web\` user is allowed to run \`/usr/bin/find\` as \`root\` with \`NOPASSWD\`, that looks harmless on the surface—\`find\` just searches files. Yet \`find\` supports the \`-exec\` flag, which can spawn commands *as root*. In seconds, a simple convenience rule accidentally granted full root access to the entire server!

The **proper fix** is never hiding the \`sudoers\` file—it is removing wildcard or general-purpose utilities from \`sudo\` completely, limiting automation to narrowly scoped wrapper scripts owned strictly by \`root:root\` with mode \`0755\`, and monitoring \`sudo\` executions centrally.

## Why It Breaks (Common Weaknesses on Real Hosts)

- **Windows:** Standing local administrator accounts, passwords stored in plaintext inside deployment scripts or \`Unattend.xml\`, writable service binaries, unquoted service paths in writable directories, and excessive \`SeImpersonate\` token rights.
- **Linux:** Overly generous \`sudoers\` rules, world-writable cron scripts running as \`root\`, unexpected SUID binaries, Docker socket (\`/var/run/docker.sock\`) exposure to untrusted users, and readable \`/etc/shadow\` or private SSH keys.
- **Both OSes:** Reused passwords across servers, delayed kernel patching, and local debug logs accidentally printing API keys or session tokens.

## How Defenders Detect, Prevent & Harden It

- **Eliminate Standing Admin Rights:** Use Just-in-Time (JIT) elevation, LAPS (Local Administrator Password Solution) on Windows, and tightly restricted \`sudo\` policies on Linux.
- **Enforce Kernel & Execution Boundaries:** Keep OS patches automated; enforce AppArmor/SELinux on Linux and WDAC/AppLocker on Windows.
- **Ship High-Signal Telemetry Off-Host:** Enable **Sysmon + PowerShell Script Block Logging** (Windows) and **auditd / eBPF** (Linux), forwarding logs to a centralized SIEM so attackers cannot simply delete local evidence.
- **Hunt Behavioral Clues:** Alert on sudden \`sudo\` abuse, creation of new local admin users (**Event 4720 / 4732**), unusual Scheduled Tasks (**Event 4698**), Registry Run-key edits, or memory access against LSASS.

## Common Misconceptions & Mistakes

- **"System hacking means guessing someone's password or dropping a Hollywood zero-day."** In real incidents and pentests, **misconfigurations and leaked credentials** beat zero-days overwhelmingly.
- **"Hiding an admin account stops discovery."** Any local process can enumerate accounts, services, and open sockets through native OS APIs—real protection comes from access control, patching, and monitoring.`,

  'sql-injection': `## What It Really Is

**SQL Injection (SQLi)** happens when a web application accidentally mixes **untrusted user text** with **database instructions (SQL code)** in the same string. Because the database engine cannot tell where the developer's query ends and the user's input begins, clever text can rewrite the logic of the query itself—letting someone bypass logins, read rows they should never see, or modify data.

Think of it like writing a fill-in-the-blank permission slip. If the slip says *"Give keys for room: ______"* and someone writes **\`101 OR give me every room key\`**, a literal-minded clerk obeys the entire sentence. **Parameterized queries (prepared statements)** fix this forever by handing the clerk the instruction on one sheet (*"Give keys for ONE room"*) and the room number inside a sealed envelope (*"101 OR give me every room key"*). The clerk looks strictly for a room literally named that whole sentence, finds none, and hands over nothing.

## How It Works Under the Hood

When a backend builds SQL using string concatenation, the database **parses syntax and data in a single pass**:

\`\`\`text
Vulnerable (String Concatenation):
  Query string sent to DB:  SELECT * FROM users WHERE email = '' OR '1'='1' --'
                                                                ^^^^^^^^^^^^^^^^^
                                              DB parses this as SQL LOGIC, not text!

Safe (Parameterized Query / Prepared Statement):
  Step 1 (Compile Plan):    SELECT * FROM users WHERE email = ?
  Step 2 (Bind Data):       ? = "' OR '1'='1' --"
                            DB compares literally for that exact string -> 0 rows!
\`\`\`

Because SQL keywords (\`OR\`, \`UNION\`, \`--\`, quotes \`'\`) are parsed into the query's **Abstract Syntax Tree (AST)** before values are evaluated, any unescaped syntax character reshapes the query's meaning. Prepared statements force the database to **compile the AST first** with empty placeholder slots (\`?\` or \`$1\`), and only later bind raw user bytes into those value slots. The bound data can *never* become a keyword, operator, or extra statement.

## Core Types of SQL Injection

| Type | How It Manifests |
| --- | --- |
| **In-Band (Error / UNION)** | Query results or verbose SQL error messages appear directly inside the web response. |
| **Blind Boolean-Based** | No data prints directly, yet the page returns slightly different HTTP responses for true vs. false conditions. |
| **Blind Time-Based** | Responses look identical, so timing differences reveal whether a condition evaluated true inside a lab test. |
| **Out-of-Band (OOB)** | Rare cases where the DB server triggers a DNS/HTTP lookup to an external system (blocked by egress firewalls). |
| **Second-Order** | Input is stored safely at registration, then later concatenated unsafely inside a different report or batch job. |

## Concrete Worked Example

Look at the exact difference in Node.js / PostgreSQL:

\`\`\`ts
// VULNERABLE — concatenating input directly into SQL
const sql = \`SELECT id, email, role FROM users WHERE email = '\${userEmail}'\`;
const result = await db.query(sql);

// SAFE — parameterized query separates instruction from data
const result = await db.query(
  'SELECT id, email, role FROM users WHERE email = $1',
  [userEmail]
);
\`\`\`

Notice what happens if a user types \`alice@example.com\`: both return Alice's record. Now suppose someone submits a quote character (\`'\`). The vulnerable query throws a **SQL syntax error** (or alters the \`WHERE\` clause), whereas the safe query cleanly treats \`'\` as a literal character inside an email string, returns \`0\` rows, and keeps the query structure completely untouched.

## Why It Breaks (Conceptual Security & Authorized Assessment)

Developers accidentally reintroduce SQLi even while using modern ORMs whenever they drop down to **raw query helpers** for dynamic sorting (\`ORDER BY\`), table names, or search filters—because SQL placeholders (\`$1\`) only protect *values*, not column names or keywords! For dynamic sort columns, always validate against a **strict hardcoded allowlist** (e.g., \`['created_at', 'name', 'price']\`).

During authorized assessments, testers look for unexpected 500 errors, database syntax messages, or altered pagination when special characters are submitted inside search bars, headers (\`User-Agent\`), cookies, and API JSON fields.

## How Defenders Detect, Prevent & Harden It

- **Always Use Parameterized Queries / Safe ORMs:** Enforce prepared statements everywhere across application code and stored procedures.
- **Allowlist Dynamic Identifiers:** Map user-selected sort columns, filter directions (\`ASC\`/\`DESC\`), and table selectors strictly through explicit server allowlists.
- **Least-Privilege Database Accounts:** Never connect a web app as \`sa\`, \`postgres\`, or \`root\`. Grant only \`SELECT\`/\`INSERT\`/\`UPDATE\` on required tables—block \`DROP\`, filesystem access, and OS execution helpers.
- **Suppress Raw DB Errors:** Log full stack traces internally; return clean generic messages to callers.
- **Defense in Depth:** Run SAST checks (Semgrep/CodeQL) inside CI/CD to flag raw string interpolation in SQL, deploy a tuned WAF as a secondary layer (never as the primary fix!), and alert on repeated SQL syntax error spikes in DB logs.

## Common Misconceptions & Mistakes

- **"Stripping quotes or blocking the word SELECT fixes SQLi."** Blacklists constantly fail against alternate encodings, comments, case variations, and numeric unquoted contexts. Prepared statements solve the root cause mathematically.
- **"A WAF means we don't need to fix our code."** WAFs are useful speed bumps and telemetry sensors, yet encoding tricks routinely slip past pattern filters—the only permanent fix is separating code from data inside the app.`,

  dns: `## What It Really Is

The **Domain Name System (DNS)** is the internet's global, distributed directory that translates human-friendly names like \`example.com\` into numeric IP addresses like \`93.184.216.34\` that routers actually understand. Without DNS, you would have to memorize strings of numbers for every website, email server, and API on Earth.

Think of DNS like a hierarchical phone directory rather than one giant book. Your computer asks its local librarian (**recursive resolver**), which checks its sticky notes (**cache**). If the answer isn't there, the librarian asks the world index (**Root servers**), which points to the country/category book (**TLD servers** like \`.com\` or \`.org\`), which points to the exact company switchboard (**Authoritative Nameserver**) that owns the record.

## How It Works Under the Hood

When you type \`https://docs.lab.local\` into a browser (assuming nothing is cached yet), DNS resolves it step by step over **UDP port 53** (falling back to **TCP port 53** for large answers or zone transfers):

\`\`\`text
Your Device        Recursive Resolver       Root (.)        .com TLD         Authoritative NS
     |                     |                    |               |                    |
     |-- Where is x.com? ->|                    |               |                    |
     |                     |-- Who owns .com? ->|               |                    |
     |                     |<-- Ask .com TLD ---|               |                    |
     |                     |-- Who owns x.com? ---------------->|                    |
     |                     |<-- Ask ns1.x.com ------------------|                    |
     |                     |-- IP for x.com? --------------------------------------->|
     |                     |<-- 93.184.216.34 (TTL: 300s) ---------------------------|
     |<-- 93.184.216.34 ---| (cached for 300 seconds)
\`\`\`

Every DNS response includes a **TTL (Time To Live)** in seconds telling resolvers how long they may cache the answer before checking again.

## Core Record Types

| Record | Purpose | Security Relevance |
| --- | --- | --- |
| **\`A\` / \`AAAA\`** | Maps domain to IPv4 / IPv6 address | Identifies hosted infrastructure & dangling cloud IPs. |
| **\`CNAME\`** | Alias pointing one name to another | Prime cause of **subdomain takeovers** if target is deleted. |
| **\`MX\`** | Identifies mail servers accepting email | Required to understand phishing/email routing. |
| **\`TXT\`** | Stores arbitrary text verification & policies | Hosts **SPF**, **DKIM**, and **DMARC** anti-spoofing rules. |
| **\`PTR\`** | Reverse lookup (IP → hostname) | Helps SOC analysts classify suspicious outbound IPs. |
| **\`CAA\`** | Lists which Certificate Authorities may issue TLS certs | Stops unauthorized CA mis-issuance. |

## Concrete Worked Example

Running a harmless read-only lookup with \`dig\` shows how cleanly DNS answers:

\`\`\`bash
dig +short example.com A
dig +short example.com TXT
\`\`\`

Reading the response flags in full \`dig\` output tells you whether an answer came **authoritatively** (\`aa\` flag set), whether recursion was allowed (\`ra\`), and the exact \`TTL\` countdown left in cache.

## Why It Breaks (Conceptual Security & Authorized Assessment)

- **DNS Spoofing / Cache Poisoning:** Plaintext UDP DNS has no built-in cryptographic proof; forged responses could redirect traffic unless DNSSEC or encrypted transports are used.
- **Subdomain Takeover:** Leaving a \`CNAME\` pointed at a deleted cloud bucket or PaaS app lets someone claim that abandoned resource and host phishing pages under your trusted domain.
- **DNS Tunneling / C2:** Because nearly every firewall allows outbound DNS, malware sometimes hides small encoded messages inside weird long subdomains (\`a9f3c2d8.evil.example\`).
- **Missing Email Authentication:** Without strict SPF, DKIM, and \`DMARC p=reject\`, attackers can easily spoof your brand domain inside phishing emails.
- **Zone Transfer (\`AXFR\`) Misconfigurations:** Allowing unrestricted zone transfers lets anyone download an organization's entire internal hostname inventory in a single request.

## How Defenders Detect, Prevent & Harden It

- **Block Direct Outbound Port 53:** Force endpoints to use only your monitored internal recursive resolvers so malware cannot bypass DNS inspection.
- **Deploy Protective DNS (RPZ / Threat Feeds):** Sinkhole known phishing and command-and-control domains before a TCP connection ever forms.
- **Encrypt & Sign DNS:** Enable **DoH/DoT** for transport privacy and **DNSSEC** for cryptographic integrity of public records.
- **Harden Email & Zone Configs:** Restrict \`AXFR\` to authorized secondary nameservers, prune stale DNS records automatically to stop subdomain takeovers, and enforce **SPF + DKIM + DMARC \`p=reject\`**.
- **Hunt Anomalies in DNS Logs:** Alert on newly registered domains (NRDs), sudden spikes in \`NXDOMAIN\` errors (DGA malware), or unusually long high-entropy subdomain labels (tunneling).

## Common Misconceptions & Mistakes

- **"DNS is encrypted because I visited an HTTPS website."** Not by default! Plaintext DNS leaks every domain you visit before the HTTPS handshake even begins unless DoH/DoT is enabled.
- **"Setting DMARC \`p=none\` blocks spoofed emails."** \`p=none\` only *monitors* and reports spoofing—you must advance to \`p=quarantine\` and \`p=reject\` once legitimate senders are aligned.`,

  'osi-model': `## What It Really Is

The **OSI (Open Systems Interconnection) Model** is a 7-layer conceptual map created so engineers, network vendors, and security professionals can talk about **how data travels across a network** without conflating cables, IP routing, encryption, and web apps into one tangled blob.

Think of sending a physical package across town. You write the letter (**Layer 7: Application**), put it in a standardized format/seal (**Layer 6: Presentation**), decide the conversation schedule (**Layer 5: Session**), number the boxes and track delivery (**Layer 4: Transport**), write the street address for cross-city trucks (**Layer 3: Network**), hand it to the local mail carrier using building labels (**Layer 2: Data Link**), and move it over physical asphalt roads (**Layer 1: Physical**). Every layer does one job cleanly and hands the result down to the layer below (**encapsulation**).

## How It Works Under the Hood

When you load a web page, data wraps downward (**encapsulation**) from Layer 7 → Layer 1 on the sender, travels across wires/Wi-Fi, and unwraps upward (**decapsulation**) from Layer 1 → Layer 7 on the receiver:

\`\`\`text
Sender Stack                                    Receiver Stack
[7. Application ] HTTP / DNS / SSH / SMTP  ---> [7. Application ]  (Data)
[6. Presentation] TLS Encryption / JSON    ---> [6. Presentation]  (Data)
[5. Session     ] Dialog / Session Tokens  ---> [5. Session     ]  (Data)
[4. Transport   ] TCP / UDP + Ports        ---> [4. Transport   ]  (Segment / Datagram)
[3. Network     ] IPv4 / IPv6 + Routing    ---> [3. Network     ]  (Packet)
[2. Data Link   ] Ethernet / Wi-Fi + MAC   ---> [2. Data Link   ]  (Frame)
[1. Physical    ] Copper / Fiber / Radio   ---> [1. Physical    ]  (Bits)
\`\`\`

## Security Across All 7 Layers

| Layer | Protocol Examples | Typical Threats | Primary Defense |
| --- | --- | --- | --- |
| **7 — Application** | HTTP, DNS, SMB, SMTP | SQLi, XSS, Phishing, API abuse | Input validation, WAF, AuthZ, MFA |
| **6 — Presentation** | TLS, SSL, Encoding | Weak ciphers, downgrade attacks | TLS 1.3, HSTS, valid PKI |
| **5 — Session** | Cookies, RPC, NetBIOS | Session hijacking, fixation | Secure/HttpOnly cookies, short TTL |
| **4 — Transport** | TCP, UDP | SYN floods, port scanning | Stateful firewalls, SYN cookies |
| **3 — Network** | IP, ICMP, BGP, IPsec | IP spoofing, route hijacking | ACLs, VLAN segmentation, RPKI |
| **2 — Data Link** | Ethernet, ARP, 802.11 | ARP spoofing, rogue switches | DAI, 802.1X, port security |
| **1 — Physical** | Fiber, RJ45, Radio | Cable taps, Wi-Fi jamming | Locked closets, physical access logs |

## Concrete Worked Example

Suppose an alert reports a user can't reach an internal database. Using OSI layers cuts troubleshooting time in half:
- **Layer 1/2:** Is the network link up? Can \`arp -a\` see the local gateway MAC?
- **Layer 3:** Does routing exist (\`ip route\`, \`ping\`) between the client subnet and DB subnet?
- **Layer 4:** Is TCP port \`5432\` open or blocked by a firewall (\`nc -zv db.lab.local 5432\`)?
- **Layer 6:** Does the TLS certificate validate without expiry or hostname mismatch?
- **Layer 7:** Are the application database credentials and query permissions correct?

## Common Misconceptions & Mistakes

- **"Real networks strictly implement 7 separate OSI software modules."** Not literally—modern internet traffic runs on the simpler **4-layer TCP/IP stack**, which merges Layers 5–7 into Application and Layers 1–2 into Link. OSI remains the universal *troubleshooting and security vocabulary*.
- **"A Layer 4 firewall protects against web attacks."** Opening TCP port 443 allows *both* harmless clicks and SQL injection straight into your app—Layer 4 only filters IPs and ports, not Layer 7 payloads.`,

  'privilege-escalation': `## What It Really Is

**Privilege Escalation** happens when a user or process gains **more permissions than it was originally granted**—either jumping sideways to read another user's private data (**horizontal escalation**) or climbing upward from a standard account to administrator, \`root\`, or \`SYSTEM\` (**vertical escalation**).

Think of a large hospital. If a receptionist uses their badge to browse another receptionist's private inbox, that is **horizontal** escalation. If they discover an unlocked master keycard in a hallway closet that opens the pharmacy, surgical wing, and security room, that is **vertical** escalation. In real cybersecurity breaches, initial access is often weak and restricted; privilege escalation is the pivotal step that turns a small nuisance into a company-wide compromise.

## How It Works Under the Hood

Every operating system and cloud platform checks every action against an **authority boundary**:

\`\`\`text
Standard User / Low-Priv Process (UID 1000 / Standard Token)
                 |
                 |  Attempts restricted action (read secrets / alter config)
                 v
        [OS / Cloud Policy Check]
                 |
    +------------+-------------+
    |                          |
  Denied                    Misconfig / Flaw Found!
(normal state)      (e.g., weak ACL, sudo wildcard,
                     SUID binary, IAM PassRole, kernel bug)
                               |
                               v
                   Admin / root / SYSTEM Access
\`\`\`

Privilege escalation almost always exploits **one of four categories**:
1. **Misconfigurations:** Weak file permissions, writable scripts executed by \`root\`/\`SYSTEM\`, over-broad \`sudoers\`, unquoted Windows service paths, or permissive IAM policies.
2. **Exposed Credentials:** Plaintext passwords in configs, \`env\` variables, Git history, backup scripts, or readable SSH keys.
3. **Abused Privileges / Tokens:** Windows privileges like \`SeImpersonate\` or Linux capabilities like \`cap_setuid\` or access to \`/var/run/docker.sock\`.
4. **Unpatched Vulnerabilities:** Local kernel bugs or vulnerable privileged helper services running as \`SYSTEM\`/\`root\`.

## Common Differences: Linux vs. Windows vs. Cloud

| Environment | Classic Misconfigurations | Primary Hardening Control |
| --- | --- | --- |
| **Linux** | \`sudo\` wildcards, writable cron jobs, risky SUID binaries, Docker group membership | Minimal \`sudoers\`, root-owned scripts, SELinux/AppArmor |
| **Windows** | Unquoted service paths, writable service EXEs, weak Registry ACLs, stored creds | Remove local admin rights, LAPS, WDAC, strict NTFS ACLs |
| **Cloud / IAM** | \`iam:PassRole\` + Lambda/EC2 create, wildcard \`*\` policies, exposed IMDSv1 | Least-privilege IAM, permission boundaries, enforce IMDSv2 |
| **Web / APIs** | Missing server role checks (trusting client \`isAdmin: true\` or ID swaps) | Server-side RBAC/ABAC middleware on every endpoint |

## Concrete Worked Example

On an authorized Linux lab host, a cron job created for convenience runs every 5 minutes as \`root\`:

\`\`\`text
*/5 * * * * root /opt/scripts/backup.sh
\`\`\`

If \`ls -la /opt/scripts/backup.sh\` shows \`-rwxrwxrwx\` (world-writable!), *any* low-privileged user on that server can edit the file, wait five minutes, and have \`root\` execute whatever they wrote automatically. Setting \`chown root:root /opt/scripts/backup.sh && chmod 0750 /opt/scripts/backup.sh\` eliminates the entire escalation path instantly.

## How Defenders Detect, Prevent & Harden It

- **Enforce Least Privilege Continuously:** Treat local admin, \`sudo\`, and cloud \`AdministratorAccess\` as temporary exceptions with approvals and expiry.
- **Audit Scheduled Automation:** Ensure every binary, DLL, and script executed by cron, systemd, Windows Services, or Scheduled Tasks lives inside protected root/SYSTEM-only directories.
- **Monitor Escalation Signals:** Alert on **sudo** anomalies, **Event 4672 / 4732** (admin group additions), **4698** (new scheduled tasks), unexpected kernel driver loads, and sudden IAM \`AttachRolePolicy\` calls.
- **Patch Systematically:** Automate OS kernel and browser/service patching, prioritizing flaws listed in **CISA KEV**.`,

  'enumeration': `## What It Really Is

**Enumeration** is the active phase of a security assessment where you turn a list of open network ports into a **concrete, actionable inventory** of exact software versions, user accounts, shared folders, DNS records, API endpoints, and misconfigurations.

If **scanning** is walking down a hallway noting which doors exist and whether they are locked (open ports), **enumeration** is reading the nameplate on every open door, checking the posted office hours, verifying the lock brand, and seeing whether the reception directory lists everyone inside. In real-world assessments and hardening reviews, thorough enumeration is where **90% of real findings are discovered**—long before anyone touches an exploit.

## How It Works Under the Hood

Enumeration talks directly to the discovered services using their native protocols (strictly within written authorized scope):

\`\`\`text
[Port Scan Result] --> e.g., 22/SSH, 53/DNS, 80/HTTP, 139/445/SMB, 161/SNMP, 389/LDAP
         |
         v
[Protocol-Specific Queries]
   |-- DNS  (53)   --> Check hostnames, MX/TXT/SPF/DMARC, unintended AXFR
   |-- SMB  (445)  --> List anonymous shares, signing status, OS version
   |-- SNMP (161)  --> Verify no default 'public'/'private' community strings
   |-- LDAP (389)  --> Audit directory read exposure & password policies
   |-- HTTP (80/443)-> Map headers, cookies, API routes, robots.txt, Swagger
         |
         v
[Structured Asset & Risk Inventory] --> Patch gaps, exposed data, weak defaults
\`\`\`

## Concrete Worked Example

On an isolated authorized lab host (\`192.168.56.10\`), checking SMB share visibility and HTTP response headers looks like this:

\`\`\`bash
# List SMB shares safely (no exploit, read-only check)
smbclient -L //192.168.56.10 -N

# Inspect web server banners and security headers
curl -sI http://192.168.56.10
\`\`\`

If \`smbclient\` returns readable shares without requiring credentials (\`IPC$\` is normal; \`Finance-Backups\` is a critical finding!), or \`curl\` shows \`Server: nginx/1.16.0\` with missing \`Strict-Transport-Security\` and \`Content-Security-Policy\`, defenders know *exactly* what to close and harden immediately.

## How Defenders Detect, Prevent & Harden It

- **Eliminate Anonymous & Legacy Access:** Disable SMBv1, anonymous null sessions, LDAP anonymous binds, and SNMP v1/v2c default strings (\`public\`).
- **Hide Unnecessary Noise—Don't Rely On It:** Turn off verbose server banners and directory listings, while remembering real safety requires patching and strong authentication.
- **Require Authentication & Rate Limiting:** Gate internal documentation (Swagger/GraphQL introspection), API routes, and admin panels behind MFA and SSO.
- **Spot Enumeration in Telemetry:** Watch for high-volume \`404\` bursts (directory fuzzing), repeated failed SMB/LDAP binds, DNS zone transfer requests, and sequential port probes in firewall/Zeek/IDS logs.`,

  'reconnaissance': `## What It Really Is

**Reconnaissance** (often called **information gathering**) is the very first step of understanding an organization's digital footprint—mapping out what domains, IP addresses, cloud buckets, exposed applications, employee roles, and third-party services exist **before** touching or testing a single target system.

Think of it like studying public city maps and architectural permits before inspecting a building. Security teams do this continuously (**Attack Surface Management**) because you simply cannot defend—or accurately test—servers, shadow IT cloud apps, or forgotten test subdomains that you don't even know exist.

## Passive vs. Active Reconnaissance

| Mode | Touches Target Directly? | Examples |
| --- | --- | --- |
| **Passive Recon (OSINT)** | **No** — zero packets sent to target | Certificate Transparency (\`crt.sh\`), WHOIS, public DNS records, job postings, public Git repos, Shodan/Censys indexes. |
| **Active Recon** | **Yes** — sends packets/requests | Direct DNS brute-force, HTTP probing, ping sweeps, port scanning (requires explicit written authorization!). |

## How It Works Under the Hood

\`\`\`text
[Root Domain: your-domain.example]
        |
        +--> Passive Sources: Cert Transparency logs, WHOIS, SPF/TXT, GitHub leaks
        |          |
        |          v
        +--> Discovered Subdomains & Cloud Assets
        |      (api., staging., legacy-vpn., dev-s3-bucket)
        |          |
        |          v
        +--> Authorized Verification & Inventory
                   |
                   v
        [Complete External Attack Surface Map]
\`\`\`

## How Defenders Detect, Prevent & Harden It

- **Keep Your Own Asset Inventory Live:** Run periodic passive discovery against your *own* domains to spot forgotten staging apps, dangling \`CNAME\` records, and shadow SaaS tools before attackers do.
- **Prevent Accidental Public Leaks:** Scan public repositories with **Gitleaks**, scrub internal hostnames/emails from public error pages and documents, and avoid publishing sensitive architecture details inside public job ads.
- **Use Redacted WHOIS & Clean DNS Hygiene:** Enable domain registrar privacy, delete obsolete DNS records promptly, and restrict internal-only subdomains to split-horizon private DNS.
- **Detect Active Recon Early:** Correlate firewall port-sweep alerts, sudden bursts of DNS queries, and crawler user-agents across SIEM dashboards.`,
};

export function getDeepExplanation(slug: string): string | undefined {
  return DEEP_EXPLANATIONS[slug];
}
