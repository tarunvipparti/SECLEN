import { SecurityTool } from './types';
import { EXTRA_TOOLS } from './tools-extra';

const CORE_TOOLS: SecurityTool[] = [
  // ===================== RECONNAISSANCE & WEB TESTING =====================
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'Reconnaissance',
    license: 'Open Source',
    roles: ['penetration-tester', 'network-engineer'],
    summary:
      'Industry-standard host discovery, port scanning, and service version fingerprinting utility.',
    plainEnglish:
      'Walks around an approved network knocking gently on doors to list which services are open and what software runs behind them.',
    redTeamUse:
      'Maps authorized IP ranges quickly to identify exposed services, outdated banners, and forgotten staging ports.',
    blueTeamUse:
      'Audits your own external and internal subnets weekly to verify firewalls match documented rules with zero drift.',
    safeCommandLabel: 'Harmless version & port check on localhost / owned lab IP',
    safeCommand: 'nmap -sV -T3 127.0.0.1',
    commands: [
      {
        stage: 'Host Discovery',
        command: 'nmap -sn 192.168.56.0/24',
        purpose: 'Identify live hosts across an approved lab subnet without scanning ports.',
        flags: '-sn disables port scan (ping sweep only)',
      },
      {
        stage: 'Port Scan',
        command: 'nmap -sS -p 1-1000 192.168.56.10',
        purpose: 'Run a fast TCP SYN scan against the first 1,000 ports (requires root/sudo).',
        flags: '-sS half-open SYN scan; -p specifies port range',
      },
      {
        stage: 'TCP Connect',
        command: 'nmap -sT --top-ports 100 127.0.0.1',
        purpose: 'Scan the 100 most common TCP ports using full handshakes without elevated privileges.',
        flags: '-sT full TCP connect; --top-ports picks high-value ports',
      },
      {
        stage: 'Version & Banner',
        command: 'nmap -sV -sC -p 22,80,443 192.168.56.10',
        purpose: 'Fingerprint service software versions and run default safe NSE discovery scripts.',
        flags: '-sV version detection; -sC default safe NSE scripts',
      },
      {
        stage: 'Full Port Audit',
        command: 'nmap -p- -T3 --open 192.168.56.10',
        purpose: 'Audit all 65,535 TCP ports to uncover unexpected or forgotten high-numbered services.',
        flags: '-p- covers 1-65535; -T3 normal pacing; --open hides closed/filtered',
      },
      {
        stage: 'UDP Check',
        command: 'sudo nmap -sU --top-ports 20 192.168.56.10',
        purpose: 'Check critical UDP services such as DNS (53), NTP (123), and SNMP (161).',
        flags: '-sU enables UDP scanning; limit ports to keep runtime fast',
      },
      {
        stage: 'OS Fingerprint',
        command: 'sudo nmap -O --osscan-guess 192.168.56.10',
        purpose: 'Estimate target operating system family from TCP/IP stack responses.',
        flags: '-O enables OS detection; --osscan-guess prints closest match',
      },
      {
        stage: 'Vulnerability Check',
        command: 'nmap --script=vuln -p 80,443 192.168.56.10',
        purpose: 'Run read-only NSE vulnerability check scripts against approved lab services.',
        flags: '--script=vuln invokes Nmap NSE vulnerability category checks',
      },
      {
        stage: 'Save Output',
        command: 'nmap -sV -oA lab-baseline 192.168.56.10',
        purpose: 'Save normal text, XML, and grepable reports together for baseline diffing.',
        flags: '-oA writes .nmap, .xml, and .gnmap files simultaneously',
      },
    ],
    ethicsReminder:
      'Scan exclusively IP ranges you own or hold explicit written authorization to assess.',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    category: 'Web Testing',
    license: 'Free / Commercial',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'Intercepting HTTP proxy and web security testing workbench for inspecting APIs, cookies, headers, and access control.',
    plainEnglish:
      'Acts like a magnifying glass between your browser and a website so authorized testers can inspect every request and response clearly.',
    redTeamUse:
      'Tests authentication flows, CSRF protections, IDOR/BOLA between owned test accounts, and input handling manually.',
    blueTeamUse:
      'Verifies fixes directly during staging reviews and validates response headers (CSP, HSTS, Secure/SameSite cookies).',
    safeCommandLabel: 'Safe proxy verification checklist',
    safeCommand: 'Proxy browser -> 127.0.0.1:8080\nInspect headers: CSP, HSTS, Set-Cookie (HttpOnly; Secure; SameSite=Lax)',
    commands: [
      {
        stage: 'Proxy Binding',
        command: 'Proxy -> Options -> 127.0.0.1:8080',
        purpose: 'Bind Burp strictly to localhost so external hosts cannot route through your proxy.',
        flags: 'Loopback interface 127.0.0.1 avoids accidental exposure on Wi-Fi',
      },
      {
        stage: 'Scope Filter',
        command: 'Target -> Scope -> Add: ^https://staging\\.lab\\.local/.*$',
        purpose: 'Restrict traffic logging and intercept strictly to authorized staging hosts.',
        flags: 'Regex scope filter prevents accidentally capturing unrelated browsing',
      },
      {
        stage: 'CLI Proxy Launch',
        command: 'curl -x http://127.0.0.1:8080 -k https://staging.lab.local/api/health',
        purpose: 'Route a single API test call through Burp to inspect request/response headers.',
        flags: '-x routes via HTTP proxy; -k trusts Burp local lab CA cert',
      },
      {
        stage: 'Repeater Check',
        command: 'Ctrl+R (Send to Repeater) -> Modify test ID -> Compare 200 vs 403',
        purpose: 'Verify BOLA/IDOR authorization boundaries cleanly using two owned test accounts.',
        flags: 'Compare responses side-by-side in Repeater without noisy automation',
      },
      {
        stage: 'Header Audit',
        command: 'Match: Set-Cookie | Check: HttpOnly; Secure; SameSite=Lax',
        purpose: 'Confirm session cookies cannot be read by JavaScript or sent over plaintext HTTP.',
        flags: 'Use Proxy HTTP history filter bar to inspect all cookies at once',
      },
      {
        stage: 'Decoder',
        command: 'Decoder -> Paste JWT header/payload -> Decode as Base64',
        purpose: 'Inspect JWT claims, expiration (exp), and algorithm (alg) without leaving Burp.',
        flags: 'Offline inspection prevents leaking staging tokens to online websites',
      },
    ],
    ethicsReminder:
      'Use exclusively against your own staging apps or explicitly scoped assessment targets.',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    category: 'Web Testing',
    license: 'Open Source',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'Free, open-source web application proxy and automated baseline scanner suited for CI/CD pipelines.',
    plainEnglish:
      'Automated safety inspector that checks web apps for missing security headers, weak cookies, and common configuration bugs.',
    redTeamUse:
      'Provides quick baseline crawling and passive header analysis during authorized web engagements.',
    blueTeamUse:
      'Runs baseline checks automatically inside Git CI pipelines on every staging deployment.',
    safeCommandLabel: 'Passive baseline scan against local/staging dev app',
    safeCommand: 'zap-baseline.py -t http://localhost:3000',
    commands: [
      {
        stage: 'Passive Baseline',
        command: 'zap-baseline.py -t http://localhost:3000',
        purpose: 'Spider a local staging app and run passive-only header and cookie checks safely.',
        flags: '-t target URL; passive mode avoids intrusive payloads',
      },
      {
        stage: 'Docker CI Run',
        command: 'docker run --rm -v $(pwd):/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3000 -r zap-report.html',
        purpose: 'Execute ZAP inside CI/CD without local install and save an HTML report.',
        flags: '-v mounts workspace for report output; -r writes HTML report',
      },
      {
        stage: 'API OpenAPI Scan',
        command: 'zap-api-scan.py -t openapi.yaml -f openapi -r api-report.html',
        purpose: 'Scan REST API endpoints directly from your OpenAPI/Swagger definition file.',
        flags: '-f openapi specifies schema format; -t accepts URL or local file',
      },
      {
        stage: 'JSON Export',
        command: 'zap-baseline.py -t http://localhost:3000 -J zap-findings.json -I',
        purpose: 'Generate machine-readable JSON findings without failing CI on warnings.',
        flags: '-J JSON output path; -I treats warnings as exit code 0',
      },
      {
        stage: 'AJAX Spider',
        command: 'zap-baseline.py -t http://localhost:3000 -j',
        purpose: 'Enable headless browser crawling for modern JavaScript single-page apps.',
        flags: '-j turns on AJAX Spider for client-rendered routes',
      },
      {
        stage: 'Full Staging Scan',
        command: 'zap-full-scan.py -t http://staging.lab.local -m 5',
        purpose: 'Run active checks strictly against an isolated disposable staging environment.',
        flags: '-m 5 caps spider runtime to 5 minutes',
      },
    ],
    ethicsReminder:
      'Run active scan modes only against isolated staging apps you own.',
  },
  {
    id: 'amass',
    name: 'OWASP Amass',
    category: 'Reconnaissance',
    license: 'Open Source',
    roles: ['penetration-tester', 'soc-analyst'],
    summary:
      'In-depth attack surface mapping and passive DNS/Certificate Transparency subdomain discovery tool.',
    plainEnglish:
      'Reads public records to build a tidy map of all websites and subdomains connected to an organization.',
    redTeamUse:
      'Builds comprehensive passive scope inventories before active testing begins.',
    blueTeamUse:
      'Discovers forgotten shadow-IT subdomains and monitors external asset drift continuously.',
    safeCommandLabel: 'Passive-only subdomain discovery for owned domain',
    safeCommand: 'amass enum -passive -d your-owned-domain.example',
    commands: [
      {
        stage: 'Passive Enum',
        command: 'amass enum -passive -d your-owned-domain.example',
        purpose: 'Collect subdomains strictly from public OSINT sources without querying target DNS.',
        flags: 'enum mode; -passive disables active resolution; -d target domain',
      },
      {
        stage: 'Active Verify',
        command: 'amass enum -active -d your-owned-domain.example -o subdomains.txt',
        purpose: 'Verify discovered DNS records and certificates directly inside approved scope.',
        flags: '-active enables zone/cert probing; -o saves results to text file',
      },
      {
        stage: 'ASN & Org Intel',
        command: 'amass intel -org "Your Company Name"',
        purpose: 'Identify registered Autonomous System Numbers (ASNs) and IP blocks owned by your org.',
        flags: 'intel subcommand maps top-level network ownership',
      },
      {
        stage: 'Multiple Domains',
        command: 'amass enum -passive -df scope-domains.txt',
        purpose: 'Run passive asset discovery across a verified list of company domains.',
        flags: '-df reads domain list from file path',
      },
      {
        stage: 'Timeout Bound',
        command: 'amass enum -passive -d your-owned-domain.example -timeout 5',
        purpose: 'Limit scan runtime cleanly inside scheduled CI asset-monitoring jobs.',
        flags: '-timeout stops enumeration after N minutes',
      },
    ],
    ethicsReminder:
      'Verify domain ownership and keep discovery strictly within authorized scope.',
  },
  {
    id: 'ffuf',
    name: 'ffuf',
    category: 'Web Testing',
    license: 'Open Source',
    roles: ['penetration-tester'],
    summary:
      'Fast web content and parameter discovery utility for identifying hidden routes inside authorized scopes.',
    plainEnglish:
      'Checks a list of common webpage names against an authorized staging server to spot forgotten admin or backup folders.',
    redTeamUse:
      'Discovers undocumented API paths and exposed config files during authorized assessments.',
    blueTeamUse:
      'Confirms staging builds do not accidentally expose `.env`, backup archives, or debug endpoints.',
    safeCommandLabel: 'Rate-limited check on owned local test server',
    safeCommand: 'ffuf -u http://localhost:3000/FUZZ -w common-paths.txt -rate 10',
    commands: [
      {
        stage: 'Directory Fuzz',
        command: 'ffuf -u http://localhost:3000/FUZZ -w common-paths.txt -rate 10',
        purpose: 'Probe common paths against a local server with a gentle 10 requests/sec cap.',
        flags: 'FUZZ placeholder gets replaced; -w wordlist; -rate req/sec limit',
      },
      {
        stage: 'Status Filter',
        command: 'ffuf -u http://lab.local/FUZZ -w common.txt -mc 200,301,403 -fc 404',
        purpose: 'Match only meaningful HTTP status codes and hide noisy 404 responses.',
        flags: '-mc match status codes; -fc filter/exclude status codes',
      },
      {
        stage: 'Size Filter',
        command: 'ffuf -u http://lab.local/FUZZ -w common.txt -fs 1248',
        purpose: 'Filter out soft-404 pages that return HTTP 200 with identical byte lengths.',
        flags: '-fs excludes responses with exact body size in bytes',
      },
      {
        stage: 'Extensions',
        command: 'ffuf -u http://lab.local/FUZZ -w names.txt -e .json,.bak,.txt -rate 10',
        purpose: 'Append file extensions to spot forgotten staging config or backup files.',
        flags: '-e comma-separated extension suffixes',
      },
      {
        stage: 'Parameter Check',
        command: 'ffuf -u "http://lab.local/api/items?FUZZ=1" -w params.txt -fs 512',
        purpose: 'Check for undocumented query parameters inside an authorized API review.',
        flags: 'Place FUZZ in query key/value position to inspect response diffs',
      },
      {
        stage: 'Virtual Host',
        command: 'ffuf -u http://192.168.56.10 -H "Host: FUZZ.lab.local" -w vhosts.txt -fw 120',
        purpose: 'Discover alternate internal hostnames configured on a shared reverse proxy.',
        flags: '-H injects custom HTTP header; -fw filters by word count',
      },
      {
        stage: 'JSON Output',
        command: 'ffuf -u http://lab.local/FUZZ -w common.txt -o ffuf-lab.json -of json',
        purpose: 'Save structured results cleanly for remediation tickets and reporting.',
        flags: '-o output file; -of format (json, csv, html, md)',
      },
    ],
    ethicsReminder:
      'Always apply rate limits and restrict strictly to authorized lab/staging targets.',
  },
  {
    id: 'sqlmap',
    name: 'sqlmap',
    category: 'Web Testing',
    license: 'Open Source',
    roles: ['penetration-tester', 'cloud-appsec'],
    summary:
      'Automated tool for verifying SQL injection exposure strictly inside authorized test environments.',
    plainEnglish:
      'Checks whether a test web form properly separates user text from database instructions.',
    redTeamUse:
      'Demonstrates injection risk carefully with non-destructive checks in approved labs—then documents parameterized fixes.',
    blueTeamUse:
      'Re-tests patched endpoints in staging to confirm prepared statements eliminated parser flaws.',
    safeCommandLabel: 'Non-destructive banner check in isolated training lab',
    safeCommand: 'sqlmap -u "http://lab.local/search?q=test" --batch --level=1 --risk=1',
    commands: [
      {
        stage: 'Baseline Check',
        command: 'sqlmap -u "http://lab.local/search?q=test" --batch --level=1 --risk=1',
        purpose: 'Test a single lab parameter conservatively without destructive payloads.',
        flags: '--batch uses safe defaults; --level=1 --risk=1 minimal safe checks',
      },
      {
        stage: 'Specific Param',
        command: 'sqlmap -u "http://lab.local/items?cat=books&id=1" -p id --batch --risk=1',
        purpose: 'Scope testing strictly to one named query parameter to reduce noise.',
        flags: '-p targets only specified parameter name',
      },
      {
        stage: 'Request File',
        command: 'sqlmap -r saved-lab-request.txt --batch --level=1 --risk=1',
        purpose: 'Replay an exported Burp HTTP request file inside an isolated test lab.',
        flags: '-r loads raw HTTP headers, cookies, and JSON/form body',
      },
      {
        stage: 'Verify Banner Only',
        command: 'sqlmap -u "http://lab.local/search?q=test" --batch --banner',
        purpose: 'Confirm database version string only as minimal proof of concept—no data dumping.',
        flags: '--banner reads DBMS version without reading user tables',
      },
      {
        stage: 'Force Technique',
        command: 'sqlmap -u "http://lab.local/search?q=test" --technique=B --batch',
        purpose: 'Test strictly boolean-based responses when validating prepared statement fixes.',
        flags: '--technique selects mode (B=boolean, E=error, T=time)',
      },
      {
        stage: 'Proxy Debug',
        command: 'sqlmap -u "http://lab.local/search?q=test" --proxy=http://127.0.0.1:8080 --batch',
        purpose: 'Route checks through Burp Suite so defenders observe exact WAF/log signatures.',
        flags: '--proxy sends every request through a local intercepting proxy',
      },
    ],
    ethicsReminder:
      'Never point at production databases or systems without written authorization. Never dump real user records.',
  },
  {
    id: 'metasploit',
    name: 'Metasploit Framework',
    category: 'Web Testing',
    license: 'Open Source',
    roles: ['penetration-tester'],
    summary:
      'Modular security validation framework used in authorized labs for verifying patch status and defensive detections.',
    plainEnglish:
      'A structured toolbox helping certified testers double-check whether known vulnerabilities are truly patched inside lab environments.',
    redTeamUse:
      'Validates known CVE remediation and purple-team detection alerting inside controlled scopes.',
    blueTeamUse:
      'Runs harmless lab checks to confirm IDS/EDR alerts fire accurately before real adversaries appear.',
    safeCommandLabel: 'Read-only module search inside lab console',
    safeCommand: 'msfconsole -q -x "search type:auxiliary scanner/http/http_version; exit"',
    commands: [
      {
        stage: 'Launch Console',
        command: 'msfconsole -q',
        purpose: 'Open the interactive Metasploit console cleanly without the startup banner.',
        flags: '-q quiet mode skips ASCII banner',
      },
      {
        stage: 'Search Modules',
        command: 'search type:auxiliary smb_version',
        purpose: 'Locate read-only auxiliary scanners matching a service or CVE keyword.',
        flags: 'search type:auxiliary filters strictly to non-exploit scanners',
      },
      {
        stage: 'Inspect Options',
        command: 'use auxiliary/scanner/http/http_version\nshow options',
        purpose: 'Review required parameters and default settings before running any check.',
        flags: 'use loads module; show options lists configurable variables',
      },
      {
        stage: 'Safe Version Check',
        command: 'set RHOSTS 192.168.56.10\nset RPORT 8080\nrun',
        purpose: 'Execute a benign HTTP header/version audit against an owned lab IP.',
        flags: 'RHOSTS target IP/CIDR; RPORT target TCP port; run executes module',
      },
      {
        stage: 'Verify DB Status',
        command: 'db_status',
        purpose: 'Check whether the local PostgreSQL workspace database is connected for tracking.',
        flags: 'db_status confirms logging of hosts, services, and notes',
      },
      {
        stage: 'Workspace Isolation',
        command: 'workspace -a lab_engagement',
        purpose: 'Isolate each lab or authorized client project into a clean separate workspace.',
        flags: '-a adds and switches to a new workspace',
      },
      {
        stage: 'Patch Check',
        command: 'check',
        purpose: 'Run non-destructive vulnerability check function (where supported) without exploiting.',
        flags: 'check tests preconditions safely before any validation step',
      },
    ],
    ethicsReminder:
      'Operate strictly inside legal, isolated labs or explicitly authorized engagement windows.',
  },

  // ===================== NETWORK ANALYSIS =====================
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'Network Analysis',
    license: 'Open Source',
    roles: ['network-engineer', 'soc-analyst', 'penetration-tester'],
    summary:
      'Deep graphical packet analyzer for inspecting TCP handshakes, TLS versions, DNS queries, and latency issues.',
    plainEnglish:
      'Lets you slow down network traffic frame by frame like slow-motion camera footage to see exactly how two computers talk.',
    redTeamUse:
      'Verifies whether apps accidentally send sensitive tokens over unencrypted HTTP or weak protocols.',
    blueTeamUse:
      'Investigates suspicious DNS tunneling, ARP anomalies, and malware packet captures safely offline.',
    safeCommandLabel: 'Display filter isolating TLS handshakes & DNS',
    safeCommand: 'dns || tls.handshake.type == 1',
    commands: [
      {
        stage: 'DNS & TLS',
        command: 'dns || tls.handshake.type == 1',
        purpose: 'Isolate DNS lookups and TLS ClientHello handshakes (shows SNI hostnames).',
        flags: '|| logical OR; handshake.type == 1 selects ClientHello',
      },
      {
        stage: 'Host Traffic',
        command: 'ip.addr == 192.168.56.10 && tcp.port == 443',
        purpose: 'Filter packets sent to or from one lab host on HTTPS port 443.',
        flags: 'ip.addr matches source OR destination; && logical AND',
      },
      {
        stage: 'Cleartext HTTP',
        command: 'http.request.method == "POST" || ftp || telnet',
        purpose: 'Spot unencrypted login forms or deprecated plaintext protocols immediately.',
        flags: 'http.request.method matches exact HTTP verb string',
      },
      {
        stage: 'TCP Failures',
        command: 'tcp.flags.reset == 1 || tcp.analysis.retransmission',
        purpose: 'Diagnose dropped connections, firewall resets, and packet loss quickly.',
        flags: 'tcp.flags.reset matches RST packets; analysis flags retransmits',
      },
      {
        stage: 'SYN Scan Detection',
        command: 'tcp.flags.syn == 1 && tcp.flags.ack == 0',
        purpose: 'Highlight inbound connection attempts and spot potential port scanning bursts.',
        flags: 'Pure SYN packets without ACK indicate new session openings',
      },
      {
        stage: 'HTTP Search',
        command: 'http contains "Authorization"',
        purpose: 'Audit unencrypted captures for accidental bearer or basic-auth header leaks.',
        flags: 'contains searches raw decoded payload text',
      },
      {
        stage: 'CLI Summary (tshark)',
        command: 'tshark -r capture.pcap -Y "dns.qry.name" -T fields -e dns.qry.name | sort -u',
        purpose: 'Extract a deduplicated list of queried domain names using Wireshark’s CLI companion.',
        flags: '-r input pcap; -Y display filter; -T fields -e prints one field',
      },
    ],
    ethicsReminder:
      'Capture packets solely on networks and interfaces you are authorized to monitor.',
  },
  {
    id: 'tcpdump',
    name: 'tcpdump',
    category: 'Network Analysis',
    license: 'Open Source',
    roles: ['network-engineer', 'soc-analyst'],
    summary:
      'Lightweight command-line packet capture tool built into most Linux servers and network appliances.',
    plainEnglish:
      'A tiny text-based traffic recorder used on headless servers where no desktop screen exists.',
    redTeamUse:
      'Checks local interface reachability and verifies encrypted transport behavior inside labs.',
    blueTeamUse:
      'Captures bounded pcap snapshots rapidly during active network troubleshooting or incident response.',
    safeCommandLabel: 'Capture 20 DNS packets safely on local interface',
    safeCommand: 'sudo tcpdump -i lo -c 20 port 53',
    commands: [
      {
        stage: 'List Interfaces',
        command: 'tcpdump -D',
        purpose: 'Display all network interfaces available for authorized packet capture.',
        flags: '-D prints numbered interface list',
      },
      {
        stage: 'Bounded Capture',
        command: 'sudo tcpdump -i lo -c 20 port 53',
        purpose: 'Capture exactly 20 DNS packets on loopback without filling disk.',
        flags: '-i interface; -c packet count cap; port BPF filter',
      },
      {
        stage: 'Save to PCAP',
        command: 'sudo tcpdump -i eth0 -nn -s 0 -c 500 -w triage.pcap host 192.168.56.10',
        purpose: 'Record full untruncated packets for offline analysis inside Wireshark.',
        flags: '-nn skip DNS/port names; -s 0 full packet; -w output pcap',
      },
      {
        stage: 'Read PCAP',
        command: 'tcpdump -r triage.pcap -nn -q | head -n 25',
        purpose: 'Preview summary flow lines from a saved packet capture file rapidly.',
        flags: '-r reads file; -q quiet concise protocol output',
      },
      {
        stage: 'Inspect ASCII',
        command: 'sudo tcpdump -i lo -A -c 5 tcp port 8080',
        purpose: 'Verify whether local staging API payloads travel as plaintext or encrypted TLS.',
        flags: '-A prints packet payload in ASCII text',
      },
      {
        stage: 'Exclude SSH',
        command: 'sudo tcpdump -i eth0 -nn "not port 22"',
        purpose: 'Prevent your own SSH administration session from flooding live terminal output.',
        flags: 'BPF quote "not port 22" drops SSH traffic from view',
      },
    ],
    ethicsReminder:
      'Store packet captures securely—pcaps may contain sensitive internal metadata.',
  },
  {
    id: 'zeek',
    name: 'Zeek (Bro)',
    category: 'Network Analysis',
    license: 'Open Source',
    roles: ['network-engineer', 'soc-analyst'],
    summary:
      'Passive network security monitor transforming raw wire traffic into clean structured DNS, HTTP, TLS, and SSH logs.',
    plainEnglish:
      'Turns chaotic raw network packets into neat readable spreadsheets showing who spoke to whom and what protocol they used.',
    redTeamUse:
      'Helps purple teams verify which east-west or DNS signals appear clearly in network telemetry.',
    blueTeamUse:
      'Powers high-confidence hunting for beaconing, weak TLS ciphers, and anomalous SMB transfers.',
    safeCommandLabel: 'Inspect DNS logs from a local saved pcap file',
    safeCommand: 'zeek -r sample.pcap && head -n 10 dns.log',
    commands: [
      {
        stage: 'Parse PCAP',
        command: 'zeek -r sample.pcap',
        purpose: 'Convert a packet capture into structured conn.log, dns.log, http.log, and ssl.log files.',
        flags: '-r reads offline pcap file cleanly',
      },
      {
        stage: 'JSON Mode',
        command: 'zeek -r sample.pcap LogAscii::use_json=T',
        purpose: 'Output structured JSON logs ready for direct ingestion into Elastic or Splunk.',
        flags: 'LogAscii::use_json=T replaces TSV format with newline JSON',
      },
      {
        stage: 'Inspect Conn',
        command: 'zeek-cut id.orig_h id.resp_h id.resp_p duration orig_bytes < conn.log | head -n 20',
        purpose: 'Slice specific columns from conn.log to spot long sessions or large uploads.',
        flags: 'zeek-cut extracts named columns from Zeek TSV logs',
      },
      {
        stage: 'Inspect DNS',
        command: 'zeek-cut query qtype_name rcode_name < dns.log | sort | uniq -c | sort -nr | head -n 15',
        purpose: 'Rank top queried domains and NXDOMAIN errors to detect DGA or misconfigs.',
        flags: 'rcode_name=NXDOMAIN highlights failing DNS lookups',
      },
      {
        stage: 'TLS Audit',
        command: 'zeek-cut server_name version cipher < ssl.log | sort -u',
        purpose: 'Audit negotiated TLS versions and flag legacy TLS 1.0/1.1 services.',
        flags: 'version and cipher reveal cryptographic posture per destination',
      },
      {
        stage: 'Check Policy',
        command: 'zeekctl check',
        purpose: 'Validate Zeek cluster configuration syntax before deploying updates.',
        flags: 'zeekctl check dry-runs cluster config without restarting sensors',
      },
    ],
    ethicsReminder:
      'Deploy passively on authorized SPAN/tap ports with clear privacy governance.',
  },
  {
    id: 'suricata',
    name: 'Suricata',
    category: 'Network Analysis',
    license: 'Open Source',
    roles: ['network-engineer', 'soc-analyst'],
    summary:
      'High-speed IDS/IPS engine inspecting network flows against community and custom threat signatures.',
    plainEnglish:
      'Acts like a real-time traffic checkpoint flagging suspicious network signatures the moment they cross a wire.',
    redTeamUse:
      'Validates whether network sensors accurately detect test behaviors during authorized purple-team exercises.',
    blueTeamUse:
      'Generates structured EVE JSON alerts feeding directly into SIEM correlation rules.',
    safeCommandLabel: 'Validate Suricata config syntax before reload',
    safeCommand: 'suricata -T -c /etc/suricata/suricata.yaml',
    commands: [
      {
        stage: 'Config Test',
        command: 'suricata -T -c /etc/suricata/suricata.yaml',
        purpose: 'Verify YAML config and custom rule syntax safely before reloading the engine.',
        flags: '-T test mode validates rules without starting capture; -c config path',
      },
      {
        stage: 'Offline Replay',
        command: 'suricata -r lab-sample.pcap -l ./suricata-out/',
        purpose: 'Replay a packet capture file against rules and write alerts to a local folder.',
        flags: '-r offline pcap input; -l output directory for eve.json',
      },
      {
        stage: 'Update Rules',
        command: 'sudo suricata-update',
        purpose: 'Fetch and merge updated Emerging Threats Open community IDS signatures.',
        flags: 'Updates /var/lib/suricata/rules/suricata.rules cleanly',
      },
      {
        stage: 'Filter Alerts',
        command: 'jq \'select(.event_type=="alert") | {src:.src_ip, dst:.dest_ip, sig:.alert.signature}\' eve.json',
        purpose: 'Extract readable alert summaries from EVE JSON telemetry using jq.',
        flags: 'event_type=="alert" filters out flow/DNS/TLS noise',
      },
      {
        stage: 'Live IDS Mode',
        command: 'sudo suricata -i eth0 -c /etc/suricata/suricata.yaml -D',
        purpose: 'Run passive IDS inspection on an authorized SPAN interface in daemon mode.',
        flags: '-i capture interface; -D run in background daemon mode',
      },
    ],
    ethicsReminder:
      'Test new inline IPS drop rules in alert-only mode first to prevent accidental outages.',
  },

  // ===================== SIEM, MONITORING & ENDPOINT =====================
  {
    id: 'splunk-elastic',
    name: 'Elastic / OpenSearch SIEM',
    category: 'SIEM & Monitoring',
    license: 'Open Source',
    roles: ['soc-analyst', 'grc-lead'],
    summary:
      'Centralized log aggregation, search, normalization, and correlation platform for security operations.',
    plainEnglish:
      'One giant searchable library holding logs from every laptop, firewall, and cloud server so analysts connect dots fast.',
    redTeamUse:
      'Reviews which test events appear clearly and which telemetry pipelines have blind spots.',
    blueTeamUse:
      'Executes sliding-window correlation rules, triage dashboards, and 30-day threat hunts.',
    safeCommandLabel: 'Example correlation query concept (KQL)',
    safeCommand: 'event.code:4625 AND source.ip:* | stats count by user.name',
    commands: [
      {
        stage: 'Failed Logins (KQL)',
        command: 'event.code:4625 AND NOT source.ip:10.0.0.0/8',
        purpose: 'Identify failed Windows authentication events originating outside internal subnets.',
        flags: 'event.code:4625 failed logon; NOT excludes expected subnet',
      },
      {
        stage: 'Process Hunt (KQL)',
        command: 'process.name:("powershell.exe" OR "pwsh.exe") AND process.args:*encoded*',
        purpose: 'Surface PowerShell executions carrying encoded command flags for analyst review.',
        flags: 'Wildcard * matches substring arguments in normalized ECS fields',
      },
      {
        stage: 'SPL Brute Force',
        command: 'index=auth EventCode=4625 | stats count by Account_Name, Source_IP | where count > 10',
        purpose: 'Detect password-spray or brute-force spikes exceeding 10 failures per window.',
        flags: 'stats count aggregates by account and IP; where filters threshold',
      },
      {
        stage: 'Rare Parent-Child',
        command: 'index=edr process.parent.name:winword.exe process.name:(cmd.exe OR powershell.exe)',
        purpose: 'Alert when Office documents unexpectedly spawn command shells.',
        flags: 'Chains parent-child lineage to catch phishing execution early',
      },
      {
        stage: 'DNS Anomaly',
        command: 'event.dataset:dns | stats dc(dns.question.name) as unique_q by source.ip | where unique_q > 500',
        purpose: 'Spot hosts issuing unusually high unique domain counts (tunneling/scanning signal).',
        flags: 'dc() counts distinct values per source IP',
      },
    ],
    ethicsReminder:
      'Enforce role-based access control on SIEM indexes to protect employee and customer privacy.',
  },
  {
    id: 'wazuh',
    name: 'Wazuh',
    category: 'SIEM & Monitoring',
    license: 'Open Source',
    roles: ['soc-analyst', 'network-engineer'],
    summary:
      'Unified open-source XDR and SIEM covering endpoint file integrity, vulnerability detection, and log analysis.',
    plainEnglish:
      'Combines an endpoint watchman, config checker, and central alert board in one free platform.',
    redTeamUse:
      'Validates CIS hardening scores and checks whether simulated local modifications raise timely alerts.',
    blueTeamUse:
      'Monitors SUID/sudoers drift, failed logins, rootkit indicators, and compliance baselines continuously.',
    safeCommandLabel: 'Verify local Wazuh manager status',
    safeCommand: 'systemctl status wazuh-manager --no-pager',
    commands: [
      {
        stage: 'Service Health',
        command: 'systemctl status wazuh-manager --no-pager',
        purpose: 'Confirm the central Wazuh manager daemon is active and healthy.',
        flags: '--no-pager prints status cleanly without opening less',
      },
      {
        stage: 'List Agents',
        command: 'sudo /var/ossec/bin/agent_control -l',
        purpose: 'List all enrolled endpoints and confirm Active/Disconnected agent heartbeats.',
        flags: '-l lists registered endpoint agents and connection status',
      },
      {
        stage: 'Test Log Rule',
        command: 'sudo /var/ossec/bin/wazuh-logtest',
        purpose: 'Paste sample syslog lines interactively to test custom decoder and rule matching.',
        flags: 'Non-destructive sandbox preventing noisy live alert tests',
      },
      {
        stage: 'Check Integrity',
        command: 'sudo /var/ossec/bin/syscheck_control -i 001',
        purpose: 'Inspect File Integrity Monitoring (FIM) change summary for endpoint agent 001.',
        flags: '-i agent ID queries recorded file hash changes',
      },
      {
        stage: 'Verify Alert Log',
        command: 'sudo tail -n 20 /var/ossec/logs/alerts/alerts.json | jq .rule.description',
        purpose: 'Stream recent triggered alert descriptions directly from the manager JSON log.',
        flags: 'jq .rule.description prints concise human-readable titles',
      },
    ],
    ethicsReminder:
      'Deploy endpoint agents solely on company-managed or lab assets with clear consent.',
  },
  {
    id: 'sysmon',
    name: 'Sysmon (Windows)',
    category: 'SIEM & Monitoring',
    license: 'Free / Commercial',
    roles: ['soc-analyst', 'penetration-tester'],
    summary:
      'Windows telemetry service logging rich process creation, command lines, network connections, and registry events.',
    plainEnglish:
      'Gives Windows laptops a detailed flight recorder so analysts can trace exactly which program launched what.',
    redTeamUse:
      'Confirms purple-team simulations produce accurate parent-child lineage telemetry.',
    blueTeamUse:
      'Drives high-signal EDR-style detections using Event ID 1 (process), 3 (network), and 22 (DNS).',
    safeCommandLabel: 'Check running Sysmon service safely',
    safeCommand: 'Get-Service Sysmon64',
    commands: [
      {
        stage: 'Service Status',
        command: 'Get-Service Sysmon64',
        purpose: 'Verify whether the Sysmon64 telemetry driver is installed and running.',
        flags: 'PowerShell cmdlet queries Windows service state safely',
      },
      {
        stage: 'Install Config',
        command: 'Sysmon64.exe -accepteula -i sysmonconfig.xml',
        purpose: 'Install Sysmon with a tuned community XML filtering noisy benign OS chatter.',
        flags: '-accepteula skips prompt; -i imports XML config path',
      },
      {
        stage: 'Update Rules',
        command: 'Sysmon64.exe -c sysmonconfig-updated.xml',
        purpose: 'Apply updated detection rules cleanly without rebooting the Windows host.',
        flags: '-c reloads active Sysmon configuration in place',
      },
      {
        stage: 'Inspect Process Log',
        command: 'Get-WinEvent -LogName "Microsoft-Windows-Sysmon/Operational" -FilterXPath "*[System[EventID=1]]" -MaxEvents 10',
        purpose: 'View the 10 most recent Process Create (Event ID 1) telemetry records.',
        flags: 'EventID=1 captures Image, CommandLine, Hashes, and ParentImage',
      },
      {
        stage: 'Inspect DNS Queries',
        command: 'Get-WinEvent -LogName "Microsoft-Windows-Sysmon/Operational" -FilterXPath "*[System[EventID=22]]" -MaxEvents 10',
        purpose: 'Inspect recent DNS lookup telemetry tied directly to the originating executable.',
        flags: 'EventID=22 maps every DNS query back to process PID and Image',
      },
    ],
    ethicsReminder:
      'Tune noisy benign rules carefully so log volume stays sustainable and privacy-respecting.',
  },
  {
    id: 'osquery',
    name: 'osquery',
    category: 'SIEM & Monitoring',
    license: 'Open Source',
    roles: ['soc-analyst', 'cloud-appsec'],
    summary:
      'Turns Linux, macOS, and Windows system state into queryable SQL tables for rapid fleet visibility.',
    plainEnglish:
      'Lets defenders ask plain questions across thousands of computers—like "which laptops have an old browser?"—in seconds.',
    redTeamUse:
      'Assists defensive posture audits finding unnecessary running services or exposed ports.',
    blueTeamUse:
      'Hunts suspicious cron jobs, listening sockets, and unexpected kernel modules fleet-wide.',
    safeCommandLabel: 'List listening local network ports via SQL',
    safeCommand: 'osqueryi "SELECT pid, port, address FROM listening_ports LIMIT 10;"',
    commands: [
      {
        stage: 'Open Ports',
        command: 'osqueryi "SELECT pid, port, address, protocol FROM listening_ports WHERE port > 0 LIMIT 15;"',
        purpose: 'List active listening TCP/UDP sockets alongside owning process IDs.',
        flags: 'listening_ports virtual table joins cleanly with processes',
      },
      {
        stage: 'Process Check',
        command: 'osqueryi "SELECT pid, name, path, cmdline FROM processes WHERE name LIKE \'%python%\';"',
        purpose: 'Inspect running interpreter processes and full command lines quickly.',
        flags: 'SQL WHERE filters live OS process list in real time',
      },
      {
        stage: 'Scheduled Tasks',
        command: 'osqueryi "SELECT command, path, minute, hour FROM crontab;"',
        purpose: 'Audit Linux/macOS cron jobs to detect unauthorized persistence mechanisms.',
        flags: 'crontab table normalizes system and user cron entries',
      },
      {
        stage: 'Local Users',
        command: 'osqueryi "SELECT uid, username, shell FROM users WHERE uid = 0 OR shell LIKE \'%sh\';"',
        purpose: 'Review interactive user accounts and spot unexpected UID 0 aliases.',
        flags: 'Checks login shells across /etc/passwd consistently',
      },
      {
        stage: 'SSH Config Audit',
        command: 'osqueryi "SELECT key, value FROM ssh_configs WHERE key IN (\'PermitRootLogin\', \'PasswordAuthentication\');"',
        purpose: 'Verify SSH hardening settings across servers in a single uniform query.',
        flags: 'ssh_configs parses sshd_config safely into key/value rows',
      },
      {
        stage: 'JSON Export',
        command: 'osqueryi --json "SELECT * FROM os_version;"',
        purpose: 'Emit query results as clean JSON for automation scripts and CMDB sync.',
        flags: '--json formats output array for downstream tooling',
      },
    ],
    ethicsReminder:
      'Query strictly security-relevant operational tables on managed assets.',
  },

  // ===================== FORENSICS & INCIDENT RESPONSE =====================
  {
    id: 'volatility',
    name: 'Volatility 3',
    category: 'Forensics & IR',
    license: 'Open Source',
    roles: ['soc-analyst'],
    summary:
      'Memory forensics framework analyzing RAM snapshots to reveal hidden processes, injected code, and active sockets.',
    plainEnglish:
      'Reads a frozen snapshot of a computer’s short-term memory to uncover clues that never touched the hard drive.',
    redTeamUse:
      'Helps purple teams verify whether fileless techniques remain detectable in volatile memory.',
    blueTeamUse:
      'Reconstructs running processes, command lines, and network connections during incident triage.',
    safeCommandLabel: 'Inspect process list from an authorized memory dump',
    safeCommand: 'vol -f lab-sample.raw windows.pslist',
    commands: [
      {
        stage: 'OS Summary',
        command: 'vol -f lab-sample.raw windows.info',
        purpose: 'Identify Windows build version, architecture, and capture timestamp from RAM.',
        flags: '-f specifies raw/vmem memory image path',
      },
      {
        stage: 'Process List',
        command: 'vol -f lab-sample.raw windows.pslist',
        purpose: 'List active processes recorded in the kernel doubly-linked process list.',
        flags: 'windows.pslist shows PID, PPID, CreateTime, and ExitTime',
      },
      {
        stage: 'Process Tree',
        command: 'vol -f lab-sample.raw windows.pstree',
        purpose: 'Visualize parent-child execution chains clearly to spot suspicious spawning.',
        flags: 'windows.pstree indents children under parent PIDs',
      },
      {
        stage: 'Command Lines',
        command: 'vol -f lab-sample.raw windows.cmdline',
        purpose: 'Extract exact startup arguments passed to running processes.',
        flags: 'Helps recover obfuscated scripts executed in memory',
      },
      {
        stage: 'Network Sockets',
        command: 'vol -f lab-sample.raw windows.netscan',
        purpose: 'Recover open TCP/UDP sockets, listening ports, and recent closed connections.',
        flags: 'windows.netscan maps sockets back to owning PID',
      },
      {
        stage: 'Injection Hunt',
        command: 'vol -f lab-sample.raw windows.malfind',
        purpose: 'Flag executable memory regions (RWX) suggestive of injected shellcode or DLLs.',
        flags: 'windows.malfind highlights suspicious VAD protections',
      },
    ],
    ethicsReminder:
      'Maintain strict hash integrity and chain-of-custody logs for all forensic images.',
  },
  {
    id: 'cyberchef',
    name: 'CyberChef',
    category: 'Forensics & IR',
    license: 'Open Source',
    roles: ['soc-analyst', 'penetration-tester'],
    summary:
      'Browser-based "Cyber Swiss Army Knife" for safely decoding Base64, URL strings, JWT payloads, and defanging IOCs.',
    plainEnglish:
      'A clean offline workbench for decoding scrambled text, inspecting headers, and safely neutralizing malicious links.',
    redTeamUse:
      'Inspects encoded tokens, JWT structures, and header formats swiftly during authorized reviews.',
    blueTeamUse:
      'Defangs phishing URLs (`hxxp://`), decodes suspicious PowerShell strings safely, and parses timestamps.',
    safeCommandLabel: 'Common analyst recipe chain',
    safeCommand: 'From Base64 -> Decode text (UTF-16LE) -> Defang URL',
    commands: [
      {
        stage: 'PowerShell Decode',
        command: 'Recipe: From Base64 -> Decode text (UTF-16LE)',
        purpose: 'Safely decode Windows PowerShell `-EncodedCommand` strings offline without running them.',
        flags: 'PowerShell uses UTF-16LE encoding inside Base64 blobs',
      },
      {
        stage: 'Defang IOCs',
        command: 'Recipe: Defang URL -> Defang IP Addresses',
        purpose: 'Convert live phishing links into safe text (`hxxps://bad[.]example`) for tickets.',
        flags: 'Prevents analysts from accidentally clicking malicious links',
      },
      {
        stage: 'JWT Inspect',
        command: 'Recipe: JWT Decode',
        purpose: 'Decode JSON Web Token headers and claims locally without sending tokens to third-party sites.',
        flags: 'Reveals alg, sub, iss, and exp timestamp cleanly',
      },
      {
        stage: 'Extract IOCs',
        command: 'Recipe: Extract URLs -> Unique -> Sort',
        purpose: 'Pull deduplicated candidate domains and URLs out of raw email headers or logs.',
        flags: 'Speeds up phishing triage and blocklist creation',
      },
      {
        stage: 'Timestamp Parse',
        command: 'Recipe: From UNIX Timestamp (Seconds)',
        purpose: 'Convert raw epoch numbers found inside logs and JSON alerts into readable UTC dates.',
        flags: 'Supports seconds, milliseconds, and microseconds',
      },
    ],
    ethicsReminder:
      'Run a local offline copy when decoding sensitive internal logs or tokens.',
  },

  // ===================== CLOUD, CONTAINERS & SECRETS =====================
  {
    id: 'trivy',
    name: 'Trivy',
    category: 'Cloud & Container',
    license: 'Open Source',
    roles: ['cloud-appsec', 'grc-lead'],
    summary:
      'All-in-one scanner for container images, file dependencies, Kubernetes manifests, IaC misconfigs, and SBOM exports.',
    plainEnglish:
      'Checks container boxes and app ingredient lists for outdated packages, secrets, and risky settings before launch.',
    redTeamUse:
      'Rapidly flags outdated base images and insecure Kubernetes defaults inside authorized repos.',
    blueTeamUse:
      'Generates CycloneDX SBOMs and blocks vulnerable images automatically inside CI/CD pipelines.',
    safeCommandLabel: 'Scan a local project directory for dependency CVEs',
    safeCommand: 'trivy fs --severity HIGH,CRITICAL .',
    commands: [
      {
        stage: 'Dependency Scan',
        command: 'trivy fs --severity HIGH,CRITICAL .',
        purpose: 'Scan local lockfiles and source folders for high/critical known CVEs.',
        flags: 'fs filesystem mode; --severity filters noise',
      },
      {
        stage: 'Container Image',
        command: 'trivy image --ignore-unfixed alpine:latest',
        purpose: 'Inspect OS and language packages inside a Docker image, showing actionable fixes.',
        flags: '--ignore-unfixed hides CVEs with no upstream patch yet',
      },
      {
        stage: 'IaC Misconfig',
        command: 'trivy config ./terraform',
        purpose: 'Audit Terraform, Dockerfile, and Kubernetes YAML for insecure defaults.',
        flags: 'config mode checks misconfigurations without running cloud APIs',
      },
      {
        stage: 'SBOM Export',
        command: 'trivy fs --format cyclonedx --output sbom.json .',
        purpose: 'Generate a standardized CycloneDX Software Bill of Materials for compliance.',
        flags: '--format cyclonedx outputs standard supply-chain JSON',
      },
      {
        stage: 'CI Gate',
        command: 'trivy image --exit-code 1 --severity CRITICAL my-app:staging',
        purpose: 'Fail a build pipeline cleanly whenever critical unpatched flaws appear.',
        flags: '--exit-code 1 triggers CI failure on matching findings',
      },
    ],
    ethicsReminder:
      'Scan solely repositories and images your team owns or is authorized to audit.',
  },
  {
    id: 'gitleaks',
    name: 'Gitleaks',
    category: 'Cloud & Container',
    license: 'Open Source',
    roles: ['cloud-appsec', 'penetration-tester'],
    summary:
      'Fast pre-commit and repository scanner detecting hardcoded API keys, tokens, and private certificates.',
    plainEnglish:
      'Acts like a watchful editor blocking accidental passwords or API keys before code gets pushed to Git.',
    redTeamUse:
      'Checks authorized repositories and commit histories for leftover credentials requiring immediate rotation.',
    blueTeamUse:
      'Enforces pre-commit hooks and CI checks preventing secret sprawl organization-wide.',
    safeCommandLabel: 'Scan current local repo safely without printing raw secrets',
    safeCommand: 'gitleaks detect --redact --source .',
    commands: [
      {
        stage: 'Full History Scan',
        command: 'gitleaks detect --redact --source .',
        purpose: 'Scan the entire Git commit history while masking matched secret strings safely.',
        flags: '--redact hides sensitive token values from terminal/CI output',
      },
      {
        stage: 'Pre-Commit Staged',
        command: 'gitleaks protect --staged --redact',
        purpose: 'Check only currently staged changes before running `git commit`.',
        flags: 'protect --staged scans uncommitted diff cleanly',
      },
      {
        stage: 'No-Git Directory',
        command: 'gitleaks detect --no-git --redact --source ./configs',
        purpose: 'Scan arbitrary unzipped archives or config directories outside Git.',
        flags: '--no-git scans plain files without reading commit logs',
      },
      {
        stage: 'JSON Report',
        command: 'gitleaks detect --redact --report-format json --report-path leaks.json',
        purpose: 'Write redacted findings into JSON for automated ticketing workflows.',
        flags: '--report-format json; --report-path sets destination file',
      },
      {
        stage: 'Custom Config',
        command: 'gitleaks detect --config .gitleaks.toml --redact',
        purpose: 'Apply custom internal token regexes and documented false-positive allowlists.',
        flags: '--config loads project-specific TOML rules',
      },
    ],
    ethicsReminder:
      'Always use `--redact` in shared CI logs and rotate any genuine exposed credential immediately.',
  },
  {
    id: 'prowler',
    name: 'Prowler',
    category: 'Cloud & Container',
    license: 'Open Source',
    roles: ['cloud-appsec', 'grc-lead'],
    summary:
      'Cloud security posture assessment tool checking AWS, Azure, and GCP accounts against CIS, SOC 2, and ISO benchmarks.',
    plainEnglish:
      'Runs an automated health checkup across cloud accounts spotting public buckets, missing MFA, and wide-open IAM roles.',
    redTeamUse:
      'Performs fast read-only cloud configuration auditing during authorized cloud reviews.',
    blueTeamUse:
      'Continuously monitors IMDSv2 adoption, encryption defaults, and compliance framework posture.',
    safeCommandLabel: 'Check single read-only IAM/IMDS status check',
    safeCommand: 'prowler aws --checks ec2_instance_imdsv2_enabled',
    commands: [
      {
        stage: 'Single Check',
        command: 'prowler aws --checks ec2_instance_imdsv2_enabled',
        purpose: 'Verify whether EC2 instances enforce IMDSv2 to defend against SSRF credential theft.',
        flags: '--checks runs named individual audit controls rapidly',
      },
      {
        stage: 'Compliance Suite',
        command: 'prowler aws --compliance cis_3.0_aws',
        purpose: 'Evaluate an entire AWS account read-only against CIS Benchmark v3.0.',
        flags: '--compliance groups controls by SOC 2, CIS, ISO 27001, or PCI',
      },
      {
        stage: 'Service Scope',
        command: 'prowler aws --services s3 iam',
        purpose: 'Audit only S3 bucket exposure and IAM least-privilege policies quickly.',
        flags: '--services limits checks to named cloud services',
      },
      {
        stage: 'GCP / Azure',
        command: 'prowler gcp --project-ids my-lab-project',
        purpose: 'Run posture assessments across authorized Google Cloud or Azure subscriptions.',
        flags: 'Subcommand selects provider (aws, gcp, azure, kubernetes)',
      },
      {
        stage: 'HTML & CSV Output',
        command: 'prowler aws --services s3 -M html csv',
        purpose: 'Generate executive-ready HTML and spreadsheet exports in one pass.',
        flags: '-M selects output formats (csv, json-ocsf, html)',
      },
    ],
    ethicsReminder:
      'Use strictly read-only IAM audit roles inside explicitly authorized cloud accounts.',
  },
  {
    id: 'semgrep',
    name: 'Semgrep',
    category: 'Cloud & Container',
    license: 'Open Source',
    roles: ['cloud-appsec', 'penetration-tester'],
    summary:
      'Fast static code analysis (SAST) matching custom security patterns across JavaScript, Python, Go, Java, and more.',
    plainEnglish:
      'Reads source code automatically to flag risky patterns like raw SQL concatenation or unsafe HTML sinks before merge.',
    redTeamUse:
      'Accelerates secure code review across large authorized application codebases.',
    blueTeamUse:
      'Enforces safe coding guardrails directly inside pull requests with minimal false-positive noise.',
    safeCommandLabel: 'Run community security rules locally on source folder',
    safeCommand: 'semgrep scan --config auto .',
    commands: [
      {
        stage: 'Auto Ruleset',
        command: 'semgrep scan --config auto .',
        purpose: 'Detect project languages automatically and run curated community security rules.',
        flags: '--config auto loads matching OWASP & language packs',
      },
      {
        stage: 'OWASP Top 10',
        command: 'semgrep scan --config p/owasp-top-ten .',
        purpose: 'Check source files specifically for OWASP Top 10 anti-patterns.',
        flags: 'p/ prefix selects a published registry ruleset',
      },
      {
        stage: 'Custom Local Rule',
        command: 'semgrep scan --config ./rules/no-raw-sql.yml src/',
        purpose: 'Enforce organization-specific secure coding rules committed right beside your code.',
        flags: '--config accepts local YAML rule definitions',
      },
      {
        stage: 'SARIF CI Export',
        command: 'semgrep scan --config p/javascript --sarif -o semgrep.sarif',
        purpose: 'Export results in SARIF format for native GitHub/GitLab code-scanning alerts.',
        flags: '--sarif produces standardized IDE and PR annotation output',
      },
      {
        stage: 'High Severity Gate',
        command: 'semgrep scan --config auto --severity ERROR --error',
        purpose: 'Return non-zero exit code in CI only for high-confidence ERROR findings.',
        flags: '--error fails pipeline when matching findings exist',
      },
    ],
    ethicsReminder:
      'Keep scanned source code private and respect repository access controls.',
  },

  // ===================== GOVERNANCE & RISK =====================
  {
    id: 'mitre-attack',
    name: 'MITRE ATT&CK Navigator',
    category: 'Governance & Risk',
    license: 'Framework',
    roles: ['grc-lead', 'soc-analyst', 'penetration-tester'],
    summary:
      'Shared global matrix mapping real-world adversary tactics and techniques to defensive detections and coverage gaps.',
    plainEnglish:
      'A common dictionary letting defenders, ethical hackers, and executives talk about threats using the exact same labels.',
    redTeamUse:
      'Maps authorized purple-team exercises clearly so defenders verify coverage technique by technique.',
    blueTeamUse:
      'Highlights SIEM detection blind spots visually across Initial Access, Persistence, and Lateral Movement.',
    safeCommandLabel: 'Coverage workflow pattern',
    safeCommand: 'Map Rule -> Tactic (e.g., TA0008 Lateral Movement) -> Technique (T1021 Remote Services)',
    commands: [
      {
        stage: 'Tactic Mapping',
        command: 'Tactic: TA0001 (Initial Access) -> Technique: T1566 (Phishing)',
        purpose: 'Standardize incident reports and executive briefings around shared tactic IDs.',
        flags: 'TAxxxx identifies adversary goal; Txxxx identifies specific technique',
      },
      {
        stage: 'Detection Scoring',
        command: 'Layer Score: 0=Blind Spot | 1=Logged Only | 2=Alerted | 3=Prevented',
        purpose: 'Color-code SIEM/EDR readiness inside Navigator JSON layers for quarterly reviews.',
        flags: 'Export Navigator layer JSON and version-control inside Git',
      },
      {
        stage: 'Lateral Movement',
        command: 'TA0008 -> T1021.002 (SMB/Windows Admin Shares) -> Check Event 5140/4624',
        purpose: 'Link each mapped technique directly to verified blue-team log telemetry.',
        flags: 'Sub-technique (.002) pinpoints exact protocol controls',
      },
      {
        stage: 'D3FEND Countermeasure',
        command: 'ATT&CK T1003 (Credential Dumping) -> D3FEND: Credential Guard / LSASS PPL',
        purpose: 'Pair offensive technique tags with concrete engineered defensive controls.',
        flags: 'Closes the gap between detection gaps and hardening roadmaps',
      },
    ],
    ethicsReminder:
      'Use shared technique IDs purely for structured defense, risk ranking, and authorized testing reports.',
  },
];

export const SECURITY_TOOLS: SecurityTool[] = [...CORE_TOOLS, ...EXTRA_TOOLS];

export const TOTAL_TOOL_COMMANDS = SECURITY_TOOLS.reduce(
  (sum, tool) => sum + (tool.commands ? tool.commands.length : 1),
  0
);

export const TOOL_CATEGORIES = [
  'All',
  'Reconnaissance',
  'Enumeration',
  'Web Testing',
  'System & Password Audit',
  'Network Analysis',
  'SIEM & Monitoring',
  'Forensics & IR',
  'Cloud & Container',
  'Governance & Risk',
] as const;
