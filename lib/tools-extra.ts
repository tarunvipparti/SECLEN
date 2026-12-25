import { SecurityTool } from './types';

export const EXTRA_TOOLS: SecurityTool[] = [
  // ===================== RECONNAISSANCE =====================
  {
    id: 'whois-dig',
    name: 'Whois & Dig',
    category: 'Reconnaissance',
    license: 'Built-in OS',
    roles: ['penetration-tester', 'network-engineer', 'soc-analyst'],
    summary:
      'Essential command-line utilities for querying domain registration records, DNS routing, MX mail servers, and SPF/DMARC controls.',
    plainEnglish:
      'Like looking up a building in the city phonebook to verify who owns it and which mailroom handles its letters.',
    redTeamUse:
      'Maps authorized domain footprints, mail gateways, name servers, and TXT records passively before active testing.',
    blueTeamUse:
      'Audits DNS propagation, validates SPF/DKIM/DMARC anti-spoofing records, and checks suspicious domains during triage.',
    safeCommandLabel: 'Inspect DNS A, MX, and TXT records for your domain',
    safeCommand: 'dig your-domain.example ANY +noall +answer',
    commands: [
      {
        stage: 'Registration',
        command: 'whois your-domain.example',
        purpose: 'Retrieve registrar, creation/expiry dates, and authoritative name servers.',
        flags: 'domain name argument queries public RDAP/WHOIS registry',
      },
      {
        stage: 'DNS Lookup',
        command: 'dig +short A your-domain.example',
        purpose: 'Return only the IPv4 address record concisely.',
        flags: '+short hides headers and prints only the resolved value',
      },
      {
        stage: 'DNS Lookup',
        command: 'dig MX your-domain.example +noall +answer',
        purpose: 'List mail exchange servers responsible for receiving email.',
        flags: 'MX queries mail records; +noall +answer displays only answer lines',
      },
      {
        stage: 'Email Security',
        command: 'dig TXT _dmarc.your-domain.example +short',
        purpose: 'Check DMARC policy (none, quarantine, reject) protecting against spoofing.',
        flags: 'TXT reads text records; _dmarc prefix targets DMARC policy',
      },
      {
        stage: 'Reverse DNS',
        command: 'dig -x 192.168.56.10 +short',
        purpose: 'Resolve an IP address back to its hostname pointer (PTR).',
        flags: '-x automatically formats the IP into an in-addr.arpa reverse lookup',
      },
      {
        stage: 'Zone Audit',
        command: 'dig axfr @ns1.lab.local lab.local',
        purpose: 'Verify whether your own lab DNS server properly blocks unauthorized zone transfers.',
        flags: 'axfr requests full zone transfer; @server specifies authoritative DNS host',
      },
      {
        stage: 'Trace',
        command: 'dig +trace your-domain.example',
        purpose: 'Walk the full DNS delegation path from root servers down to the authoritative server.',
        flags: '+trace performs iterative resolution showing every hop',
      },
    ],
    ethicsReminder:
      'Passive DNS queries are safe, but run zone-transfer (AXFR) checks exclusively against DNS servers you own or have written authorization to audit.',
  },
  {
    id: 'theharvester',
    name: 'theHarvester',
    category: 'Reconnaissance',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'Open-source intelligence (OSINT) aggregator gathering public subdomains, emails, hosts, and ASN metadata from approved public sources.',
    plainEnglish:
      'Collects publicly posted clues about an organization’s internet footprint from search indexes and certificate records in one sweep.',
    redTeamUse:
      'Builds initial passive reconnaissance inventories and highlights exposed employee email patterns before scoping social defense tests.',
    blueTeamUse:
      'Checks what public information about your own brand leaks online so you can reduce external exposure.',
    safeCommandLabel: 'Passive public source check on an owned domain',
    safeCommand: 'theHarvester -d your-domain.example -b crtsh,duckduckgo -l 100',
    commands: [
      {
        stage: 'Passive OSINT',
        command: 'theHarvester -d your-domain.example -b crtsh',
        purpose: 'Discover subdomains from public Certificate Transparency logs without touching target servers.',
        flags: '-d target domain; -b data source backend (crtsh = CT logs)',
      },
      {
        stage: 'Multi-Source',
        command: 'theHarvester -d your-domain.example -b duckduckgo,bing -l 200',
        purpose: 'Aggregate public hosts and email formats across multiple search backends.',
        flags: '-b comma-separated sources; -l limits maximum results per source',
      },
      {
        stage: 'DNS Check',
        command: 'theHarvester -d your-domain.example -b all -n -c',
        purpose: 'Perform optional DNS reverse lookups and brute-check common names strictly in scope.',
        flags: '-n enables reverse DNS lookup; -c runs DNS dictionary check',
      },
      {
        stage: 'Reporting',
        command: 'theHarvester -d your-domain.example -b crtsh -f recon-report',
        purpose: 'Export findings cleanly to JSON and HTML files for engagement documentation.',
        flags: '-f output filename prefix (creates .json and .html reports)',
      },
      {
        stage: 'API Audit',
        command: 'theHarvester -d your-domain.example -b shodan -f shodan-check',
        purpose: 'Pull indexed external asset metadata when an approved analyst API key is configured locally.',
        flags: '-b shodan queries indexed internet banners without direct scanning',
      },
    ],
    ethicsReminder:
      'Use only against domains you own or hold written scope approval for, and respect search provider terms of service.',
  },
  {
    id: 'recon-ng',
    name: 'Recon-ng',
    category: 'Reconnaissance',
    license: 'Open Source',
    roles: ['penetration-tester', 'grc-lead'],
    summary:
      'Modular Python reconnaissance framework with workspace databases for organizing OSINT domains, hosts, and contacts cleanly.',
    plainEnglish:
      'A structured notebook and toolkit that stores every public discovery for a client inside tidy separate project folders.',
    redTeamUse:
      'Tracks multi-domain engagement scopes inside isolated workspaces and deduplicates subdomains automatically.',
    blueTeamUse:
      'Maintains repeatable quarterly external footprint audits for compliance and asset governance reviews.',
    safeCommandLabel: 'Create an isolated reconnaissance workspace',
    safeCommand: 'recon-ng -w lab_assessment',
    commands: [
      {
        stage: 'Workspace',
        command: 'recon-ng -w lab_assessment',
        purpose: 'Launch Recon-ng inside a dedicated isolated project workspace database.',
        flags: '-w workspace name creates or resumes a separate SQLite DB',
      },
      {
        stage: 'Modules',
        command: 'marketplace search domains',
        purpose: 'Browse available reconnaissance modules related to domain discovery.',
        flags: 'marketplace search filters installable modules by keyword',
      },
      {
        stage: 'Install',
        command: 'marketplace install recon/domains-hosts/hackertarget',
        purpose: 'Install a passive domain-to-host enumeration module from the index.',
        flags: 'marketplace install downloads the specified module path',
      },
      {
        stage: 'Configure',
        command: 'modules load recon/domains-hosts/hackertarget\noptions set SOURCE your-domain.example\nrun',
        purpose: 'Load a module, bind the authorized target domain, and populate the workspace DB.',
        flags: 'options set assigns module inputs; run executes the query',
      },
      {
        stage: 'Inspect DB',
        command: 'show hosts',
        purpose: 'Print all discovered and deduplicated hostnames stored in the current workspace.',
        flags: 'show tables/hosts/domains/contacts prints structured records',
      },
      {
        stage: 'Export',
        command: 'modules load reporting/csv\noptions set FILENAME scope-export.csv\nrun',
        purpose: 'Export workspace findings into a clean CSV spreadsheet for defensive review.',
        flags: 'reporting/csv writes selected database tables to disk',
      },
    ],
    ethicsReminder:
      'Keep every organization in its own workspace and query exclusively domains included in written engagement scope.',
  },

  // ===================== ENUMERATION =====================
  {
    id: 'enum4linux-smb',
    name: 'Enum4linux & smbclient',
    category: 'Enumeration',
    license: 'Open Source',
    roles: ['penetration-tester', 'network-engineer', 'soc-analyst'],
    summary:
      'SMB/CIFS and NetBIOS enumeration utilities for inspecting shared folders, SMB signing posture, and null-session exposure.',
    plainEnglish:
      'Checks whether file-sharing servers on an internal office network accidentally let strangers peek at folder lists or user directories.',
    redTeamUse:
      'Identifies misconfigured guest/anonymous file shares, password policy hints, and legacy SMBv1 inside authorized internal labs.',
    blueTeamUse:
      'Verifies Windows and Samba servers reject null sessions, require SMB signing, and expose zero unintended shares.',
    safeCommandLabel: 'List shares cleanly on an authorized lab SMB host',
    safeCommand: 'smbclient -L //192.168.56.10 -N',
    commands: [
      {
        stage: 'Shares',
        command: 'smbclient -L //192.168.56.10 -N',
        purpose: 'List advertised SMB shares anonymously to test whether guest listing is blocked.',
        flags: '-L lists shares; -N sends no password (anonymous/null check)',
      },
      {
        stage: 'Authenticated',
        command: 'smbclient //192.168.56.10/labshare -U labuser',
        purpose: 'Connect to a known authorized share to review directory permissions.',
        flags: '-U specifies a test account username (prompts for password)',
      },
      {
        stage: 'Full Audit',
        command: 'enum4linux -a 192.168.56.10',
        purpose: 'Run baseline enumeration across users, groups, shares, OS info, and password policy.',
        flags: '-a executes standard checks (-U, -S, -G, -P, -o, -i, -n)',
      },
      {
        stage: 'Share Check',
        command: 'enum4linux -S 192.168.56.10',
        purpose: 'Enumerate only shared folders and check read/write exposure flags.',
        flags: '-S focuses strictly on SMB share enumeration',
      },
      {
        stage: 'Policy Audit',
        command: 'enum4linux -P 192.168.56.10',
        purpose: 'Inspect domain password complexity, length, and lockout policy settings.',
        flags: '-P pulls account password policy metadata',
      },
      {
        stage: 'Protocol Check',
        command: 'nmap --script smb2-security-mode -p 445 192.168.56.10',
        purpose: 'Confirm SMB signing is enabled and required to prevent relay attacks.',
        flags: '--script runs targeted NSE signing audit on TCP/445',
      },
    ],
    ethicsReminder:
      'Run SMB enumeration strictly inside isolated lab subnets or approved internal assessments; avoid brute-forcing RIDs on production servers.',
  },
  {
    id: 'netcat',
    name: 'Netcat (nc)',
    category: 'Enumeration',
    license: 'Open Source',
    roles: ['penetration-tester', 'network-engineer', 'soc-analyst'],
    summary:
      'Lightweight TCP/UDP networking utility ("Swiss Army knife") for port checks, banner grabbing, firewall validation, and lab debugging.',
    plainEnglish:
      'A simple walkie-talkie for raw network ports so engineers can test whether a firewall door is open and see what greeting comes back.',
    redTeamUse:
      'Manually verifies reachable ports, captures raw service banners, and tests egress filtering during authorized labs.',
    blueTeamUse:
      'Validates firewall ACLs, tests log forwarder reachability (syslog/SIEM ports), and troubleshoots broken TCP listeners.',
    safeCommandLabel: 'Check if local port 3000 is open without sending data',
    safeCommand: 'nc -zv 127.0.0.1 3000',
    commands: [
      {
        stage: 'Port Check',
        command: 'nc -zv 127.0.0.1 3000',
        purpose: 'Verify whether TCP port 3000 accepts connections without transmitting payload bytes.',
        flags: '-z zero-I/O scan mode; -v verbose output',
      },
      {
        stage: 'Port Range',
        command: 'nc -zv -w 2 192.168.56.10 20-100',
        purpose: 'Quickly test a small TCP port range with a 2-second timeout per port.',
        flags: '-w 2 sets 2-second timeout preventing long hangs',
      },
      {
        stage: 'UDP Check',
        command: 'nc -zuv 192.168.56.10 53',
        purpose: 'Check DNS/UDP port reachability across an internal firewall segment.',
        flags: '-u switches transport protocol from TCP to UDP',
      },
      {
        stage: 'Banner Grab',
        command: 'printf "HEAD / HTTP/1.0\\r\\n\\r\\n" | nc -w 3 127.0.0.1 8080',
        purpose: 'Send a harmless HTTP HEAD request to inspect exposed server response headers.',
        flags: '-w 3 closes cleanly after waiting 3 seconds for response',
      },
      {
        stage: 'Firewall Test',
        command: 'nc -lvnp 9001',
        purpose: 'Open a temporary local listener in an isolated lab to verify outbound firewall rules.',
        flags: '-l listen; -v verbose; -n skip DNS lookup; -p bind port',
      },
      {
        stage: 'Connectivity',
        command: 'nc -vz your-siem.lab.local 6514',
        purpose: 'Confirm an endpoint can reach a TLS syslog collector before configuring agents.',
        flags: '-z scan-only; -v prints success/refused status',
      },
    ],
    ethicsReminder:
      'Use Netcat listeners and banner checks exclusively inside isolated training networks or approved maintenance tests.',
  },
  {
    id: 'nikto',
    name: 'Nikto',
    category: 'Enumeration',
    license: 'Open Source',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'Classic web server configuration scanner checking outdated versions, missing headers, risky HTTP methods, and default files.',
    plainEnglish:
      'Walks through a web server’s public reception desk checking for missing locks, old software signs, and forgotten sample pages.',
    redTeamUse:
      'Provides rapid initial web server hygiene enumeration on staging and lab hosts before deep manual testing.',
    blueTeamUse:
      'Validates Nginx/Apache hardening baselines and confirms server tokens, directory indexing, and TRACE methods are disabled.',
    safeCommandLabel: 'Run baseline header & config check on local dev server',
    safeCommand: 'nikto -h http://127.0.0.1:3000',
    commands: [
      {
        stage: 'Baseline',
        command: 'nikto -h http://127.0.0.1:3000',
        purpose: 'Scan a local or lab web server for common misconfigurations and header gaps.',
        flags: '-h target host URL or IP address',
      },
      {
        stage: 'TLS Target',
        command: 'nikto -h https://staging.lab.local -ssl',
        purpose: 'Force TLS scanning to inspect HTTPS headers and certificate mismatches.',
        flags: '-ssl enables TLS/HTTPS connection mode',
      },
      {
        stage: 'Custom Port',
        command: 'nikto -h 192.168.56.10 -p 80,8080,8443',
        purpose: 'Audit multiple web listeners hosted on the same authorized lab machine.',
        flags: '-p comma-separated TCP ports to test',
      },
      {
        stage: 'Targeted Tuning',
        command: 'nikto -h http://lab.local -Tuning 1,2,3',
        purpose: 'Limit scan noise to interesting files, misconfigurations, and information disclosure.',
        flags: '-Tuning selects check categories (1=files, 2=misconfig, 3=info leak)',
      },
      {
        stage: 'Save Report',
        command: 'nikto -h http://lab.local -Format html -output nikto-lab.html',
        purpose: 'Export findings to an HTML report for team remediation tracking.',
        flags: '-Format sets html/csv/json; -output specifies destination file',
      },
      {
        stage: 'Timeout Control',
        command: 'nikto -h http://lab.local -Pause 1 -timeout 5',
        purpose: 'Throttle requests gently so fragile staging servers stay stable during review.',
        flags: '-Pause waits seconds between requests; -timeout caps socket wait',
      },
    ],
    ethicsReminder:
      'Nikto generates loud, unmistakable log traffic. Always notify system owners and scan only approved staging or lab web servers.',
  },
  {
    id: 'searchsploit',
    name: 'SearchSploit',
    category: 'Enumeration',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'Offline command-line search tool for the Exploit-DB public vulnerability archive, helping map software banners to CVEs quickly.',
    plainEnglish:
      'An offline library catalog that lets security engineers look up whether an old software version has publicly known flaws.',
    redTeamUse:
      'Cross-references discovered lab service versions against known public advisories during vulnerability research.',
    blueTeamUse:
      'Verifies whether newly discovered legacy software inside an inventory maps to high-priority public exploits requiring urgent patching.',
    safeCommandLabel: 'Search offline database for an exact product version',
    safeCommand: 'searchsploit --cve 2021-44228',
    commands: [
      {
        stage: 'Keyword Search',
        command: 'searchsploit apache 2.4',
        purpose: 'Search public vulnerability entries mentioning a software name and branch.',
        flags: 'positional terms are AND-matched against titles',
      },
      {
        stage: 'CVE Lookup',
        command: 'searchsploit --cve 2021-44228',
        purpose: 'Find reference entries associated with a specific CVE identifier.',
        flags: '--cve filters strictly by CVE ID metadata',
      },
      {
        stage: 'Exact Match',
        command: 'searchsploit -e "OpenSSH 8.2"',
        purpose: 'Perform exact string matching to cut down noisy unrelated results.',
        flags: '-e enforces exact phrase match on title',
      },
      {
        stage: 'JSON Export',
        command: 'searchsploit --json nginx 1.18 > findings.json',
        purpose: 'Output structured JSON for importing into risk triage scripts.',
        flags: '--json formats output as machine-readable JSON',
      },
      {
        stage: 'Exclude Noise',
        command: 'searchsploit wordpress --exclude="dos|denial"',
        purpose: 'Filter out denial-of-service entries when prioritizing patch validation.',
        flags: '--exclude drops titles matching pipe-separated keywords',
      },
      {
        stage: 'Update DB',
        command: 'searchsploit -u',
        purpose: 'Sync the local offline archive with the latest public advisory index.',
        flags: '-u updates the local repository mirror',
      },
    ],
    ethicsReminder:
      'Review any advisory code strictly for understanding root causes and writing defensive detections inside isolated labs.',
  },
  {
    id: 'openssl',
    name: 'OpenSSL (s_client)',
    category: 'Enumeration',
    license: 'Open Source',
    roles: ['network-engineer', 'cloud-appsec', 'penetration-tester'],
    summary:
      'Core cryptographic toolkit for inspecting TLS certificates, cipher suites, protocol versions, hashing files, and verifying PKI chains.',
    plainEnglish:
      'A pocket microscope for digital padlocks—checking expiration dates, trusted issuers, and whether websites still allow outdated encryption.',
    redTeamUse:
      'Checks for expired certificates, weak TLS 1.0/1.1 fallbacks, and misconfigured SAN hostnames during transport reviews.',
    blueTeamUse:
      'Troubleshoots certificate chains, computes SHA-256 file hashes for integrity checks, and validates mutual TLS (mTLS) setups.',
    safeCommandLabel: 'Inspect TLS certificate details and expiry date',
    safeCommand: 'openssl s_client -connect your-domain.example:443 -servername your-domain.example </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer',
    commands: [
      {
        stage: 'TLS Handshake',
        command: 'openssl s_client -connect your-domain.example:443 -servername your-domain.example',
        purpose: 'Inspect the live TLS version, negotiated cipher suite, and certificate chain.',
        flags: '-connect host:port; -servername sends SNI hostname',
      },
      {
        stage: 'Expiry Check',
        command: 'openssl s_client -connect your-domain.example:443 </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer',
        purpose: 'Display certificate valid-from, expiry date, and issuing CA cleanly.',
        flags: 'x509 -noout hides PEM block; -dates -issuer prints summary fields',
      },
      {
        stage: 'Verify Legacy TLS',
        command: 'openssl s_client -connect lab.local:443 -tls1_1',
        purpose: 'Confirm that deprecated TLS 1.1 connections are properly rejected by the server.',
        flags: '-tls1_1 attempts legacy protocol handshake for compliance testing',
      },
      {
        stage: 'Local Cert Read',
        command: 'openssl x509 -in server.crt -text -noout',
        purpose: 'Read Subject Alternative Names (SANs), key algorithm, and signatures of a cert file.',
        flags: '-in specifies cert file; -text decodes all X.509 extensions',
      },
      {
        stage: 'File Hashing',
        command: 'openssl dgst -sha256 evidence.tar.gz',
        purpose: 'Generate a cryptographic SHA-256 checksum to protect forensic evidence integrity.',
        flags: 'dgst -sha256 computes SHA-256 digest',
      },
      {
        stage: 'Random Token',
        command: 'openssl rand -hex 32',
        purpose: 'Generate a cryptographically strong 256-bit secret or session key for lab apps.',
        flags: 'rand -hex 32 outputs 32 random bytes as hexadecimal text',
      },
    ],
    ethicsReminder:
      'Safe to run against owned servers and public TLS endpoints; never bypass certificate verification inside production apps.',
  },

  // ===================== WEB TESTING =====================
  {
    id: 'gobuster',
    name: 'Gobuster',
    category: 'Web Testing',
    license: 'Open Source',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'Fast Go-based CLI utility for enumerating web directories, virtual hosts, and DNS subdomains inside approved lab scopes.',
    plainEnglish:
      'Tests a tidy checklist of common folder and subdomain names against your own staging website to catch leftovers before launch.',
    redTeamUse:
      'Uncovers forgotten staging routes, admin consoles, and API versions during scoped web penetration tests.',
    blueTeamUse:
      'Audits newly deployed web servers to ensure backup archives, `.git` folders, and debug paths are inaccessible.',
    safeCommandLabel: 'Rate-limited directory check on localhost dev server',
    safeCommand: 'gobuster dir -u http://127.0.0.1:3000 -w common.txt -t 5 --delay 100ms',
    commands: [
      {
        stage: 'Directories',
        command: 'gobuster dir -u http://127.0.0.1:3000 -w common.txt -t 5',
        purpose: 'Check common web paths against a local staging server with bounded threads.',
        flags: 'dir mode; -u target URL; -w wordlist; -t concurrent threads',
      },
      {
        stage: 'Extensions',
        command: 'gobuster dir -u http://lab.local -w common.txt -x php,bak,txt,json',
        purpose: 'Look for exposed backup, config, or source-adjacent files by extension.',
        flags: '-x appends comma-separated file extensions to each word',
      },
      {
        stage: 'Filter Status',
        command: 'gobuster dir -u http://lab.local -w common.txt -s 200,204,301,403 --exclude-length 1420',
        purpose: 'Show meaningful status codes while filtering repetitive soft-404 response sizes.',
        flags: '-s positive status codes; --exclude-length hides matching byte sizes',
      },
      {
        stage: 'DNS Subdomains',
        command: 'gobuster dns -d lab.local -w subdomains.txt -r 192.168.56.10:53',
        purpose: 'Resolve internal subdomains against an authorized lab DNS resolver.',
        flags: 'dns mode; -d base domain; -r custom DNS resolver IP',
      },
      {
        stage: 'Virtual Hosts',
        command: 'gobuster vhost -u http://192.168.56.10 -w vhosts.txt --append-domain',
        purpose: 'Discover alternate websites sharing the same IP via HTTP Host headers.',
        flags: 'vhost mode checks Host header routing',
      },
      {
        stage: 'Throttled Save',
        command: 'gobuster dir -u http://lab.local -w common.txt --delay 200ms -o gobuster-out.txt',
        purpose: 'Run gently with per-request pacing and write results to an audit log.',
        flags: '--delay adds wait interval; -o saves findings to file',
      },
    ],
    ethicsReminder:
      'Always constrain threads and apply delays strictly against staging apps or explicitly approved engagement scopes.',
  },

  // ===================== SYSTEM & PASSWORD AUDIT =====================
  {
    id: 'john-the-ripper',
    name: 'John the Ripper',
    category: 'System & Password Audit',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'Offline password strength auditing utility verifying whether sample password hashes withstand dictionary and policy rule tests.',
    plainEnglish:
      'A stress-tester for password vaults that checks whether your organization’s password rules actually stop common guessable passwords.',
    redTeamUse:
      'Demonstrates weak password policy impact offline using authorized test hashes rather than locking live user accounts.',
    blueTeamUse:
      'Audits synthetic or rotated lab password hashes periodically to tune minimum length and banned-password lists.',
    safeCommandLabel: 'Audit a synthetic local SHA-256 test hash file',
    safeCommand: 'john --wordlist=sample-common.txt --format=raw-sha256 test-hashes.txt',
    commands: [
      {
        stage: 'Dictionary Test',
        command: 'john --wordlist=sample-common.txt test-hashes.txt',
        purpose: 'Test authorized sample hashes against a curated wordlist of weak passwords.',
        flags: '--wordlist path to dictionary file',
      },
      {
        stage: 'Format Explicit',
        command: 'john --format=bcrypt --wordlist=sample-common.txt lab-bcrypt.txt',
        purpose: 'Specify exact hash format (bcrypt, raw-sha256, NT) to verify hashing resistance.',
        flags: '--format overrides auto-detection for exact algorithm',
      },
      {
        stage: 'Policy Rules',
        command: 'john --wordlist=sample-common.txt --rules=Best64 test-hashes.txt',
        purpose: 'Simulate predictable capitalization and number suffixes to test password policy strength.',
        flags: '--rules applies deterministic mutation rules to base words',
      },
      {
        stage: 'Show Results',
        command: 'john --show test-hashes.txt',
        purpose: 'Print which synthetic test hashes matched weak dictionary entries.',
        flags: '--show displays previously matched entries from john.pot',
      },
      {
        stage: 'List Formats',
        command: 'john --list=formats | grep -i argon',
        purpose: 'Inspect supported hash algorithms and verify modern KDF support.',
        flags: '--list=formats prints compiled algorithm support',
      },
      {
        stage: 'Benchmark',
        command: 'john --test=5 --format=bcrypt',
        purpose: 'Benchmark how slow bcrypt is on your hardware to validate defensive work factors.',
        flags: '--test runs built-in speed benchmark for N seconds',
      },
    ],
    ethicsReminder:
      'Audit exclusively synthetic hashes or hashes explicitly provided inside written security audit engagements. Never harvest real user credentials.',
  },
  {
    id: 'hashcat',
    name: 'Hashcat',
    category: 'System & Password Audit',
    license: 'Open Source',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'High-speed offline hash benchmarking and password recovery engine demonstrating why slow KDFs (Argon2id, bcrypt, scrypt) matter.',
    plainEnglish:
      'Shows defenders how fast modern graphics cards test weak hashes—proving why fast MD5 hashes fail and Argon2id wins.',
    redTeamUse:
      'Runs authorized offline password policy audits against approved sample hashes inside isolated hardware rigs.',
    blueTeamUse:
      'Benchmarks hashing algorithms (MD5 vs bcrypt vs Argon2id) to select durable password storage parameters for production apps.',
    safeCommandLabel: 'Benchmark bcrypt vs MD5 speed locally (no hashes needed)',
    safeCommand: 'hashcat -b -m 3200',
    commands: [
      {
        stage: 'Benchmark',
        command: 'hashcat -b -m 3200',
        purpose: 'Measure offline verification speed against bcrypt (mode 3200) to justify high cost factors.',
        flags: '-b benchmark mode; -m 3200 selects bcrypt hash type',
      },
      {
        stage: 'Compare MD5',
        command: 'hashcat -b -m 0',
        purpose: 'Compare how millions-of-times faster legacy MD5 (mode 0) is compared to bcrypt.',
        flags: '-m 0 selects raw MD5 for educational speed comparison',
      },
      {
        stage: 'Dictionary Lab',
        command: 'hashcat -m 1400 -a 0 lab-sha256.txt sample-words.txt',
        purpose: 'Test authorized synthetic SHA-256 hashes using straight dictionary mode.',
        flags: '-m 1400 SHA-256; -a 0 straight wordlist attack mode',
      },
      {
        stage: 'Mask Policy',
        command: 'hashcat -m 1400 -a 3 lab-sha256.txt ?u?l?l?l?d?d?d?d',
        purpose: 'Illustrate why predictable patterns (Word1234) fall rapidly to structured masks.',
        flags: '-a 3 mask mode (?u upper, ?l lower, ?d digit)',
      },
      {
        stage: 'Identify Mode',
        command: 'hashcat --example-hashes | grep -A 3 -i "sha256"',
        purpose: 'Verify exact numeric hash mode IDs alongside synthetic example formats.',
        flags: '--example-hashes prints built-in test vectors for every mode',
      },
      {
        stage: 'Show Potfile',
        command: 'hashcat -m 1400 lab-sha256.txt --show',
        purpose: 'Display matched synthetic entries from the local potfile cleanly.',
        flags: '--show prints already-cracked hash:plain pairs',
      },
    ],
    ethicsReminder:
      'Use Hashcat strictly for defensive KDF benchmarking and authorized offline password policy audits using approved test hashes.',
  },
  {
    id: 'hydra',
    name: 'Hydra (Auth Audit)',
    category: 'System & Password Audit',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'Protocol authentication testing utility used inside labs to verify account lockout, MFA enforcement, and SIEM brute-force alerts.',
    plainEnglish:
      'Tests whether a lab login door politely locks after a few wrong guesses and immediately rings the security alarm.',
    redTeamUse:
      'Validates rate limiting, lockout thresholds, and SSH key-only enforcement inside approved lab targets.',
    blueTeamUse:
      'Generates controlled failed-login bursts in staging to verify Event ID 4625 and fail2ban/SIEM alerting rules fire.',
    safeCommandLabel: 'Controlled 4-attempt lockout alert test on local lab SSH',
    safeCommand: 'hydra -l testuser -P tiny-4-words.txt -t 1 -V ssh://127.0.0.1',
    commands: [
      {
        stage: 'SSH Alert Test',
        command: 'hydra -l testuser -P tiny-4-words.txt -t 1 -V ssh://127.0.0.1',
        purpose: 'Trigger a tiny controlled burst of failed logins on localhost to verify fail2ban/SIEM rules.',
        flags: '-l single user; -P tiny list; -t 1 single thread; -V verbose attempts',
      },
      {
        stage: 'HTTP Basic',
        command: 'hydra -l demo -P tiny-4-words.txt -t 2 127.0.0.1 http-get /admin',
        purpose: 'Verify an internal staging admin portal enforces rate limiting on HTTP Basic Auth.',
        flags: 'http-get targets HTTP Basic authentication on given route',
      },
      {
        stage: 'Stop on Match',
        command: 'hydra -l labuser -P lab-list.txt -f -t 1 ftp://192.168.56.10',
        purpose: 'Confirm whether an isolated lab FTP server accepts weak default credentials.',
        flags: '-f exits immediately upon first valid match',
      },
      {
        stage: 'Custom Port',
        command: 'hydra -l labuser -P tiny-4-words.txt -s 2222 -t 1 ssh://192.168.56.10',
        purpose: 'Test lockout controls against a non-standard SSH port inside an isolated lab.',
        flags: '-s overrides default protocol TCP port',
      },
      {
        stage: 'Save Log',
        command: 'hydra -l labuser -P tiny-4-words.txt -t 1 -o hydra-audit.log ssh://127.0.0.1',
        purpose: 'Write audit timestamp records for correlating with blue-team SIEM alerts.',
        flags: '-o exports run output to file',
      },
    ],
    ethicsReminder:
      'Never run authentication spraying or brute-force tools against real accounts or third-party systems. Always verify lockout policies first so you do not cause outages.',
  },
  {
    id: 'bloodhound',
    name: 'BloodHound (Read-Only AD Graph)',
    category: 'System & Password Audit',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst', 'cloud-appsec'],
    summary:
      'Graph-based Active Directory relationship mapper exposing hidden group nesting, ACL misconfigurations, and privilege escalation chains.',
    plainEnglish:
      'Draws a subway map of office permissions so defenders immediately spot secret shortcuts connecting normal staff accounts to Domain Admin.',
    redTeamUse:
      'Identifies least-privilege flaws and chained ACL delegations across authorized Active Directory assessments.',
    blueTeamUse:
      'Audits AD hygiene quarterly (Tier 0 separation, Kerberoastable SPNs, overly broad GenericAll rights) using graph queries.',
    safeCommandLabel: 'Launch BloodHound CE container locally for offline graph review',
    safeCommand: 'docker compose up -d && echo "Open http://localhost:8080"',
    commands: [
      {
        stage: 'Graph UI',
        command: 'docker compose up -d',
        purpose: 'Start BloodHound Community Edition and Neo4j graph storage locally inside Docker.',
        flags: 'up -d launches local containers in detached background mode',
      },
      {
        stage: 'Lab Collection',
        command: 'bloodhound-python -u labuser -p "LabPass!" -d lab.local -dc dc01.lab.local -c All --zip',
        purpose: 'Collect read-only AD object and ACL metadata inside an isolated training lab.',
        flags: '-d domain; -dc domain controller; -c All collectors; --zip bundles JSON',
      },
      {
        stage: 'Cypher Audit',
        command: 'MATCH p=shortestPath((u:User)-[*1..]->(g:Group {name:"DOMAIN ADMINS@LAB.LOCAL"})) RETURN p',
        purpose: 'Find unintended shortest permission paths from standard users to Domain Admins.',
        flags: 'shortestPath Cypher query traverses ACL and group edges in Neo4j',
      },
      {
        stage: 'SPN Hygiene',
        command: 'MATCH (u:User {hasspn:true, enabled:true}) RETURN u.name, u.serviceprincipalnames',
        purpose: 'List active user accounts with Service Principal Names for Kerberoasting hardening review.',
        flags: 'hasspn:true identifies accounts eligible for Kerberos TGS tickets',
      },
      {
        stage: 'Unconstrained',
        command: 'MATCH (c:Computer {unconstraineddelegation:true}) RETURN c.name',
        purpose: 'Locate non-DC servers with risky unconstrained delegation enabled.',
        flags: 'unconstraineddelegation:true flags delegation exposure',
      },
    ],
    ethicsReminder:
      'Operate strictly in authorized Active Directory engagements or dedicated home labs; protect exported AD graph ZIPs as sensitive security data.',
  },
  {
    id: 'linpeas-winpeas',
    name: 'LinPEAS / WinPEAS (Audit Concept)',
    category: 'System & Password Audit',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'Host hardening and local privilege-escalation auditing scripts highlighting writable service files, risky SUID binaries, and misconfigured sudo rules.',
    plainEnglish:
      'An automated local checklist that inspects a lab machine for unlocked side doors—like an admin script anyone is allowed to edit.',
    redTeamUse:
      'Accelerates authorized post-foothold configuration review inside isolated CTF/lab VMs to report exact hardening gaps.',
    blueTeamUse:
      'Audits golden Linux/Windows base images before production rollout to eliminate weak file permissions and unquoted service paths.',
    safeCommandLabel: 'Run non-destructive fast audit check inside isolated lab VM',
    safeCommand: 'bash linpeas.sh -s -a | tee linpeas-lab-audit.txt',
    commands: [
      {
        stage: 'Fast Linux Audit',
        command: 'bash linpeas.sh -s',
        purpose: 'Run stealth/fast local hardening review inside an owned lab VM highlighting key risks.',
        flags: '-s skips slower exhaustive checks for quick baseline output',
      },
      {
        stage: 'Save Linux Output',
        command: 'bash linpeas.sh -a > linpeas-lab.txt',
        purpose: 'Capture complete Linux hardening audit output for offline remediation review.',
        flags: '-a includes deeper environment and capability checks',
      },
      {
        stage: 'Manual SUID Check',
        command: 'find / -perm -4000 -type f 2>/dev/null',
        purpose: 'List SUID root binaries manually on Linux without running third-party scripts.',
        flags: '-perm -4000 matches setuid bit; -type f limits to regular files',
      },
      {
        stage: 'Manual Sudo Check',
        command: 'sudo -l',
        purpose: 'Verify which exact commands the current user is permitted to elevate via sudo.',
        flags: '-l lists allowed/forbidden sudo rules for current user',
      },
      {
        stage: 'Windows Audit',
        command: 'winPEASx64.exe quiet systeminfo servicesinfo',
        purpose: 'Run targeted Windows golden-image review checking service permissions and OS patch level.',
        flags: 'quiet suppresses banner; modules scope checks to system and services',
      },
      {
        stage: 'Unquoted Paths',
        command: 'wmic service get name,displayname,pathname,startmode | findstr /i "auto" | findstr /i /v "C:\\Windows\\\\"',
        purpose: 'Check Windows auto-start services natively for unquoted executable path risks.',
        flags: 'findstr filters out standard Windows system paths',
      },
    ],
    ethicsReminder:
      'Run privilege-audit scripts strictly on lab VMs, golden images, or hosts explicitly authorized for internal configuration review.',
  },
];
