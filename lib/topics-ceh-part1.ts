import { SecurityTopic } from './types';

export const CEH_TOPICS_PART1: SecurityTopic[] = [
  // ===================== PENETRATION TESTER: CLASSIC ETHICAL HACKING PHASES =====================
  {
    id: 'footprinting-passive-osint',
    roleId: 'penetration-tester',
    order: 7,
    title: 'Footprinting & Passive Reconnaissance (OSINT)',
    subtitle:
      'Collect publicly exposed domain, DNS, technology, and organizational clues without sending a single probe packet to the target.',
    difficulty: 'Foundational',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Limit OSINT strictly to lawful public sources for authorized assessments or defensive self-audits. Respect privacy regulations and never harass or dox individuals.',
    keyTerms: [
      {
        term: 'Passive Recon (OSINT)',
        definition:
          'Open-Source Intelligence gathering information from public registries, DNS records, search indexes, and job boards without touching target servers.',
      },
      {
        term: 'WHOIS / RDAP',
        definition:
          'Public domain registration records showing registrar, creation dates, name servers, and contact metadata.',
      },
      {
        term: 'Certificate Transparency',
        definition:
          'Public append-only logs of TLS certificates issued by authorities, often exposing forgotten subdomains.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Reading public signs from the sidewalk before ever knocking',
        explanation:
          'Footprinting is the quiet homework phase of ethical hacking. Before touching any computer directly, analysts gather clues already sitting in plain sight—public websites, DNS phone-book entries, job postings mentioning tech stacks, and press releases—to map what needs protecting.',
        keyPoints: [
          'Passive recon touches zero target servers, so it stays completely non-intrusive.',
          'Public job ads often reveal exact cloud vendors, frameworks, and tools in use.',
          'Every organization should run OSINT on itself to spot accidental public leaks.',
        ],
        analogyOrExample:
          'Reading a store’s posted hours, public map, and delivery schedule gives you a full picture without stepping inside.',
        actionChecklist: [
          'Document public DNS records (A, AAAA, MX, TXT, NS) for your own domain.',
          'Audit public Git repositories and documentation for leaked internal hostnames.',
          'Enable domain privacy protection on public registrar records.',
        ],
      },
      technical: {
        headline: 'DNS record harvesting, ASN mapping, CT logs, and metadata hygiene',
        explanation:
          'Technical footprinting correlates WHOIS/RDAP ownership, BGP Autonomous System Numbers (ASNs), DNS records (`MX`, `SPF`, `TXT`, `DMARC`, `NS`), Certificate Transparency logs (`crt.sh`), and HTTP header disclosures. Combined, these define the candidate external IP footprint and software ecosystem prior to approved active scanning.',
        keyPoints: [
          'Check `TXT` records carefully—SPF and verification tags often enumerate SaaS vendors.',
          'Inspect public document metadata (PDF/DOCX author, software version) before publishing.',
          'Cross-reference discovered ASNs against the signed Rules of Engagement CIDR list.',
        ],
        analogyOrExample:
          'A single public SPF TXT record frequently reveals every email marketing, CRM, and billing vendor authorized to send mail.',
        actionChecklist: [
          'Map root domain, subdomains, MX relays, and name servers cleanly.',
          'Strip internal author paths and software versions from public PDFs.',
          'Verify every discovered third-party SaaS belongs on the corporate inventory.',
        ],
      },
      redteam: {
        headline: 'Building an accurate, authorized blueprint before active engagement',
        explanation:
          'Seasoned assessors spend focused time on passive footprinting because smart targeting saves hours later. Discovering an older subsidiary domain, exposed staging portal, or public cloud storage URL in search indexes frames the exact scope to verify first once active testing opens.',
        keyPoints: [
          'Never touch discovered IPs until ownership confirms they fall inside scope.',
          'Document source URLs and timestamps so defenders can remediate public leaks cleanly.',
          'Report leaked credentials or internal docs discovered publicly right away.',
        ],
        analogyOrExample:
          'Finding a forgotten subdomain mentioned in an old blog post often uncovers unpatched assets skipped by main-site audits.',
        actionChecklist: [
          'Keep OSINT collection structured inside dated markdown or CSV notes.',
          'Flag exposed employee email formats to strengthen phishing defenses.',
          'Confirm subsidiary and cloud-hosted IP ownership before active probing.',
        ],
      },
      blueteam: {
        headline: 'Shrinking your public digital footprint proactively',
        explanation:
          'Defenders run recurring OSINT self-audits to see what strangers see. Remove stale DNS records pointing to decommissioned cloud hosts (preventing subdomain takeover), scrub unnecessary version leaks from public docs, and monitor CT logs for lookalike phishing domains.',
        keyPoints: [
          'Dangling DNS CNAME records pointing to deleted cloud apps enable subdomain takeover.',
          'Monitor Certificate Transparency streams for typosquatted brand domains.',
          'Keep public job descriptions high-level instead of listing internal firewall versions.',
        ],
        analogyOrExample:
          'Cleaning old addresses out of the public directory prevents prank mail from landing at empty storefronts.',
        actionChecklist: [
          'Audit DNS zones quarterly and delete dangling CNAME/A records.',
          'Deploy metadata scrubbing on public press-release PDFs and docs.',
          'Register obvious brand typosquat domains defensively.',
        ],
      },
      executive: {
        headline: 'Seeing your organization the way outsiders see it first',
        explanation:
          'Most external incidents start with clues an organization forgot were public. Periodic digital-footprint reviews give leadership a plain inventory of exposed brands, SaaS tools, and forgotten web properties—before attackers piece them together.',
        keyPoints: [
          'Shadow IT and M&A subsidiaries account for major unexpected public exposure.',
          'Low-cost hygiene cuts external targeting attractiveness significantly.',
          'Simple policy guidance stops staff from oversharing internal tooling publicly.',
        ],
        analogyOrExample:
          'Checking your own curb appeal at dusk quickly highlights dark corners and open windows.',
        actionChecklist: [
          'Require annual external footprint reviews including acquired brands.',
          'Establish clean guidelines on public code snippets and tech-stack sharing.',
          'Maintain one central owner registry for all company domains.',
        ],
      },
    },
    scenes: [
      {
        id: 'osi-1',
        index: 0,
        title: 'Define Organization Target',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Start with root domains owned by the authorized organization.',
        nodeLabels: ['Root Domain', 'Scope Sheet', 'Public Index', 'No Probes'],
        statusLabel: 'Passive Only',
        statusTone: 'nominal',
        narration:
          'Footprinting begins with zero direct packets sent to the target—just the authorized organization’s name, domains, and public records.',
        perspectiveNotes: {
          beginner: 'Stand across the street reading public signs before walking over.',
          technical: 'Establish seed domains and corporate ASNs strictly from signed scope.',
          redteam: 'Keep notes clean with source links and exact capture dates.',
          blueteam: 'Run this exact exercise against your own brand quarterly.',
          executive: 'Shows leadership the real public picture outsiders observe.',
        },
      },
      {
        id: 'osi-2',
        index: 1,
        title: 'DNS & WHOIS Enumeration',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Query A, MX, NS, and TXT records revealing infrastructure layout.',
        nodeLabels: ['WHOIS/RDAP', 'DNS Records', 'MX & SPF', 'Name Servers'],
        statusLabel: 'Public Records',
        statusTone: 'nominal',
        narration:
          'Public DNS and registrar lookups reveal mail providers, DNS hosts, cloud integrations, and SPF verification records in plain sight.',
        perspectiveNotes: {
          beginner: 'The public phone book lists which vendors handle mail and phones.',
          technical: 'Inspect TXT, CNAME, NS, and SOA records for vendor and dangling cues.',
          redteam: 'Flag potential dangling CNAMEs for responsible verification.',
          blueteam: 'Prune stale records immediately to stop subdomain takeover.',
          executive: 'Gives a quick check on brand and domain governance.',
        },
      },
      {
        id: 'osi-3',
        index: 2,
        title: 'CT Logs & Public Code',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Certificate Transparency reveals forgotten staging or legacy subdomains.',
        nodeLabels: ['CT Logs', 'Subdomains', 'Job Posts', 'Tech Stack'],
        statusLabel: 'Clues Mapped',
        statusTone: 'warning',
        narration:
          'Certificate Transparency logs, public repositories, and job postings frequently reveal forgotten staging servers and underlying software stacks.',
        perspectiveNotes: {
          beginner: 'Old flyers and posted receipts sketch out the tools inside.',
          technical: 'Enumerate SAN hostnames and match public repositories for leaked configs.',
          redteam: 'Prioritize legacy or unlinked hosts for approved testing.',
          blueteam: 'Subscribe to CT alerts catching rogue lookalike domains fast.',
          executive: 'Reveals shadow IT spun up outside normal IT tracking.',
        },
      },
      {
        id: 'osi-4',
        index: 3,
        title: 'Filter Unscoped Assets',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Separate third-party SaaS and out-of-scope IPs strictly before scanning.',
        nodeLabels: ['Raw List', 'Verify Owner', 'Drop Out-Scope', 'Final Map'],
        statusLabel: 'Scope Cleaned',
        statusTone: 'warning',
        narration:
          'Before moving to active checks, ethical assessors remove third-party vendors and unapproved IPs so testing never crosses legal boundaries.',
        perspectiveNotes: {
          beginner: 'Mark which buildings belong to neighbors so you stay on the right lot.',
          technical: 'Verify ASN/CIDR ownership against the signed Rules of Engagement.',
          redteam: 'Never probe shared SaaS or CDN edges without written clearance.',
          blueteam: 'Document clear third-party boundaries inside asset registers.',
          executive: 'Eliminates accidental legal or partner disruption risk.',
        },
      },
      {
        id: 'osi-5',
        index: 4,
        title: 'Clean Blueprint Ready',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Structured inventory feeds both remediation and authorized scanning.',
        nodeLabels: ['Asset Sheet', 'Remove Leaks', 'Approved Plan', 'Protected'],
        statusLabel: 'Mapped Safely',
        statusTone: 'protected',
        narration:
          'The finished footprint becomes a clear map—helping defenders remove accidental leaks and guiding ethical hackers straight to priority systems.',
        perspectiveNotes: {
          beginner: 'Now everyone shares an honest map of every public clue.',
          technical: 'Transition cleanly into authorized network scanning with exact targets.',
          redteam: 'Deliver public exposure findings even before active testing wraps.',
          blueteam: 'Turn discovered leaks into immediate DNS and doc cleanup tickets.',
          executive: 'Predictable external hygiene protecting brand trust.',
        },
      },
    ],
    codeComparison: {
      title: 'Public Metadata Hygiene: Leaky vs. Clean DNS & Public Files',
      language: 'text',
      vulnerableLabel: 'Leaky External Footprint',
      vulnerableSnippet: `CNAME old-promo.example -> deleted-cloud-app.platform.net  # takeover risk
TXT   "internal-debug-note=staging-db-10.4.2.9"
PDF   Author: "j.smith@corp"  Producer: "OldTool 1.4"`,
      secureLabel: 'Cleaned External Footprint',
      secureSnippet: `# Deleted stale CNAME immediately upon app retirement
TXT   "v=spf1 include:_spf.mail-provider.example -all"
PDF   Metadata scrubbed prior to publication`,
      explanation:
        'Removing dangling DNS records, internal hints in TXT records, and author/version metadata shrinks passive intelligence available to outsiders.',
    },
    quiz: [
      {
        question: 'What defines passive reconnaissance (OSINT) compared to active scanning?',
        options: [
          'It uses faster port-scanning packets',
          'It gathers information strictly from public sources without interacting directly with target servers',
          'It requires disabling corporate firewalls',
          'It modifies DNS records automatically',
        ],
        correctIndex: 1,
        rationale:
          'Passive recon relies exclusively on public registries, CT logs, search indexes, and documents without sending probe packets to the target.',
      },
      {
        question: 'Why are dangling DNS CNAME records pointing to deleted cloud apps risky?',
        options: [
          'They slow down local Wi-Fi',
          'Someone else may claim the deleted cloud app name and serve malicious content under your trusted subdomain (subdomain takeover)',
          'They erase email backups',
          'They disable MFA on laptops',
        ],
        correctIndex: 1,
        rationale:
          'Leaving DNS records pointed at released third-party resources allows unauthorized takeover of that trusted subdomain.',
      },
    ],
  },
  {
    id: 'network-scanning-discovery',
    roleId: 'penetration-tester',
    order: 8,
    title: 'Network Scanning & Host Discovery',
    subtitle:
      'Discover live systems, understand TCP/UDP port states, and fingerprint operating systems safely inside approved lab ranges.',
    difficulty: 'Foundational',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Network scanning generates active traffic that triggers IDS/firewall alerts. Scan strictly subnets covered by explicit written authorization.',
    keyTerms: [
      {
        term: 'SYN Stealth Scan (-sS)',
        definition:
          'Half-open TCP scan sending SYN and reading SYN-ACK (open) or RST (closed) before resetting the connection without completing the handshake.',
      },
      {
        term: 'Port States',
        definition:
          'Open (service accepts connections), Closed (host responds RST, no listener), or Filtered (firewall drops probes silently).',
      },
      {
        term: 'TCP Connect Scan (-sT)',
        definition:
          'Completes the full three-way handshake via OS sockets—works without raw-packet privileges but logs more noticeably.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking which rooms have lights on and which doors stay bolted',
        explanation:
          'After footprinting gives you street addresses, scanning checks which machines are actually awake and which service ports are listening—like noting whether a building accepts front-door visitors, delivery bays, or keeps everything locked tight.',
        keyPoints: [
          'Open ports are not automatically vulnerabilities—they just reveal running services.',
          'Firewalls often drop packets silently, showing ports as "filtered."',
          'Gentle scan pacing protects fragile office printers and legacy gear.',
        ],
        analogyOrExample:
          'Checking every numbered office door tells you where staff actually work versus empty closets.',
        actionChecklist: [
          'Confirm permitted target CIDRs and excluded fragile hosts first.',
          'Save XML/grepable outputs so results compare cleanly across scans.',
          'Investigate unexpected open ports right away—especially databases and admin consoles.',
        ],
      },
      technical: {
        headline: 'Interpreting ICMP, SYN/RST/no-response behavior, and OS TTL/window cues',
        explanation:
          'Host discovery combines ARP (on local LANs), ICMP echo, and targeted TCP ACK/SYN pings when ICMP is blocked. Port scanners differentiate Open (`SYN-ACK`), Closed (`RST`), and Filtered (timeout/ICMP unreachable). Version probes (`-sV`) query protocol greetings, while OS detection (`-O`) inspects IP TTL, TCP window size, and option ordering.',
        keyPoints: [
          'ICMP blocked does not mean a host is offline—use `-Pn` cautiously inside scope.',
          'UDP scanning (`-sU`) is much slower due to rate-limited ICMP unreachable replies.',
          'Version detection banners can misreport Linux distributions that backport security fixes.',
        ],
        analogyOrExample:
          'A `SYN` receiving `RST` proves a firewall let the packet reach the host OS even though no app listens there.',
        actionChecklist: [
          'Use `-T3` default pacing instead of aggressive `-T5` near fragile gear.',
          'Scan key UDP ports (53, 123, 161) separately from full TCP sweeps.',
          'Follow up discovered ports with manual verification to eliminate false alarms.',
        ],
      },
      redteam: {
        headline: 'Smart, noise-conscious scanning aligned with engagement goals',
        explanation:
          'Rather than hammering all 65,535 ports on every IP at once, disciplined assessors scan top service ports first, inspect results carefully, and expand targeted deep checks only against priority hosts—keeping downtime risk zero and field notes spotless.',
        keyPoints: [
          'Always pass explicit output flags (`-oA`) so zero scan work gets lost.',
          'Watch IDS/SOC coordination windows during purple-team validation.',
          'Check IPv6 ranges too when included in scope—they often carry fewer rules.',
        ],
        analogyOrExample:
          'Finding a single open port 9100 or 2375 quickly reveals high-priority misconfigurations worth reviewing immediately.',
        actionChecklist: [
          'Exclude legacy OT/ICS or medical devices strictly from active probes.',
          'Correlate open ports with authorized owner inventory.',
          'Never exploit discovered services until verifying scope permits it.',
        ],
      },
      blueteam: {
        headline: 'Detecting horizontal and vertical sweeps via NetFlow and IDS',
        explanation:
          'Port scanning produces distinct asymmetric traffic: one source contacting dozens of destination ports (`vertical scan`) or identical ports across dozens of hosts (`horizontal sweep`) with high RST/drop counts. Catching scans early alerts defenders before exploitation begins.',
        keyPoints: [
          'Track distinct destination ports per source IP inside 60-second windows.',
          'Run scheduled self-scans internally to verify firewall compliance.',
          'Close unused services directly at the host OS—not just the edge firewall.',
        ],
        analogyOrExample:
          'Someone trying 40 consecutive apartment door handles inside 10 seconds pops right out on lobby cameras.',
        actionChecklist: [
          'Enable scan-threshold alerting on perimeter firewalls and Suricata.',
          'Compare weekly authorized self-scan diffs against last known baseline.',
          'Investigate any internal workstation initiating unexpected horizontal sweeps.',
        ],
      },
      executive: {
        headline: 'Eliminating unnecessary open doors before anyone knocks',
        explanation:
          'Every open port represents ongoing maintenance, patching, and monitoring cost. Periodic authorized network scanning verifies teams run lean, intentional exposure—keeping accidental databases and forgotten consoles safely off the internet.',
        keyPoints: [
          'Smaller exposed port counts reduce patching emergencies significantly.',
          'Continuous internal scans verify vendor deployments stay within policy.',
          'Clear asset ownership speeds closing newly spotted gaps fast.',
        ],
        analogyOrExample:
          'Locking unused side entrances cuts the number of doors guards have to watch.',
        actionChecklist: [
          'Mandate recurring authorized perimeter and internal subnet scans.',
          'Track time-to-close for unintended newly exposed ports.',
          'Require security sign-off before opening any new public firewall port.',
        ],
      },
    },
    scenes: [
      {
        id: 'scn-1',
        index: 0,
        title: 'Host Discovery Sweep',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Identify which IPs in the authorized range are alive.',
        nodeLabels: ['Scanner', 'ARP / ICMP', 'Live Hosts', 'Offline Skip'],
        statusLabel: 'Finding Hosts',
        statusTone: 'nominal',
        narration:
          'First, network scanning identifies live hosts inside the authorized range using ARP on local networks or ICMP and TCP pings across subnets.',
        perspectiveNotes: {
          beginner: 'Knock lightly to see which offices even have lights on today.',
          technical: 'Combine ICMP echo with TCP SYN/ACK probes where ping is blocked.',
          redteam: 'Keep excluded fragile devices completely off target lists.',
          blueteam: 'Notice unusual ICMP/ARP sweep bursts inside user VLANs.',
          executive: 'Accurate inventory reveals forgotten live servers quickly.',
        },
      },
      {
        id: 'scn-2',
        index: 1,
        title: 'TCP SYN Probe Sent',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Scanner sends SYN packets to test common TCP service ports.',
        nodeLabels: ['Scanner', 'SYN Port 443', 'Target OS', 'Check Reply'],
        statusLabel: 'Probing Ports',
        statusTone: 'nominal',
        narration:
          'Next, the scanner sends SYN packets toward prioritized ports to observe how each target responds—without needing to open a full session.',
        perspectiveNotes: {
          beginner: 'Checking which doors unlock when you gently test the handle.',
          technical: 'SYN scan (`-sS`) reads responses cleanly and sends RST to close.',
          redteam: 'Use balanced `-T3` timing so legacy hardware stays stable.',
          blueteam: 'Firewalls log high-rate uncompleted SYNs immediately.',
          executive: 'Controlled cadence verifies defenses safely with zero downtime.',
        },
      },
      {
        id: 'scn-3',
        index: 2,
        title: 'Open, Closed & Filtered States',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'SYN-ACK means Open; RST means Closed; silent timeout means Filtered.',
        nodeLabels: ['SYN-ACK Open', 'RST Closed', 'Drop Filtered', 'Port Map'],
        statusLabel: 'States Mapped',
        statusTone: 'warning',
        narration:
          'Responses reveal three distinct states: SYN-ACK confirms an open service, RST shows a closed port, and silence usually indicates a firewall filter.',
        perspectiveNotes: {
          beginner: 'Unlocked, bolted shut, or blocked by a front-desk gate.',
          technical: 'Compare TCP responses with separate targeted UDP probes.',
          redteam: 'Document filtered ports carefully—rate-limiting can mimic drops.',
          blueteam: 'Prefer explicit firewall drops on unexposed admin ports.',
          executive: 'Confirms perimeter controls actively hide internal services.',
        },
      },
      {
        id: 'scn-4',
        index: 3,
        title: 'Service & Version Fingerprinting',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Query open ports politely to identify running software versions.',
        nodeLabels: ['Open Port', 'Banner Probe', 'Software Ver', 'Audit List'],
        statusLabel: 'Inventory Built',
        statusTone: 'critical',
        narration:
          'For confirmed open ports, version detection inspects protocol greetings to log exact software names, flagging outdated or unexpected services.',
        perspectiveNotes: {
          beginner: 'Reading the nameplate on every open office door.',
          technical: 'Double-check banners against vendor backport patch logs.',
          redteam: 'Prioritize legacy dashboards and unauthenticated internal services.',
          blueteam: 'Disable unnecessary daemons directly at the host OS.',
          executive: 'Turns technical lists into clear patching priorities.',
        },
      },
      {
        id: 'scn-5',
        index: 4,
        title: 'Saved Output & Enumeration Handoff',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Timestamped XML/text report feeds deeper authorized enumeration.',
        nodeLabels: ['Save -oA', 'Diff Baseline', 'Close Extras', 'Protected'],
        statusLabel: 'Ready & Clean',
        statusTone: 'protected',
        narration:
          'Saving structured output allows week-over-week baseline diffing—closing unused ports and guiding clean, targeted enumeration next.',
        perspectiveNotes: {
          beginner: 'Keep the clipboard checklist tidy so nothing gets missed next month.',
          technical: 'Compare current XML scans with previous baselines automatically.',
          redteam: 'Move straight to targeted service enumeration on confirmed open ports.',
          blueteam: 'Verify every remaining open port has a named team owner.',
          executive: 'Demonstrates disciplined exposure reduction over time.',
        },
      },
    ],
    codeComparison: {
      title: 'Network Scan Pacing: Noisy Aggressive vs. Controlled Authorized Audit',
      language: 'bash',
      vulnerableLabel: 'Reckless Unscoped Scan (Disruptive Risk)',
      vulnerableSnippet: `# Avoid: maximum speed risks crashing fragile devices
nmap -T5 -p- 0.0.0.0/0`,
      secureLabel: 'Scoped Authorized Baseline Scan',
      secureSnippet: `# Safe: lab-scoped, paced, versioned, and saved cleanly
nmap -sS -sV -T3 --top-ports 1000 -oA lab-baseline 192.168.56.10`,
      explanation:
        'Scoping strictly to approved targets, keeping `-T3` polite pacing, and saving structured output produces accurate, safe inventory results.',
    },
    quiz: [
      {
        question: 'In a TCP SYN scan, what does receiving a RST (Reset) packet indicate?',
        options: [
          'The port is actively open and serving HTTPS',
          'The host is reachable, but no service is listening on that port (Closed)',
          'The scanner crashed',
          'The firewall completely hid the host',
        ],
        correctIndex: 1,
        rationale:
          'A TCP RST response confirms the packet bypassed filtering and reached the OS, which politely replied that nothing listens on that port.',
      },
      {
        question: 'Why should aggressive timing like `-T5` be avoided during routine assessments?',
        options: [
          'It disables all encryption',
          'High packet bursts can overwhelm older network devices, printers, or production services and skew filtered results',
          'It hides open ports permanently',
          'It only scans IPv6',
        ],
        correctIndex: 1,
        rationale:
          'Polite timing (`-T3`) protects availability and avoids dropped packets causing inaccurate scan reports.',
      },
    ],
  },
  {
    id: 'service-enumeration-deep',
    roleId: 'penetration-tester',
    order: 9,
    title: 'Enumeration (SMB, SNMP, LDAP, DNS & SMTP)',
    subtitle:
      'Extract rich structural details from open services—shares, directory objects, community strings, and mail policies—to find misconfigurations.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 04s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Active enumeration interacts directly with internal directory and file-sharing protocols. Run strictly on authorized test networks and never open confidential files.',
    keyTerms: [
      {
        term: 'Enumeration',
        definition:
          'Active follow-up phase after port scanning that queries open services directly for usernames, shares, group memberships, and configuration details.',
      },
      {
        term: 'Null Session (SMB)',
        definition:
          'Legacy Windows/Samba flaw allowing unauthenticated connections to query share lists or account names.',
      },
      {
        term: 'SNMP Community String',
        definition:
          'Cleartext password-like string used by legacy SNMPv1/v2c (often mistakenly left at default `public` or `private`).',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Politely asking open reception desks what directories they hand out',
        explanation:
          'Port scanning only tells you a reception desk is open (like SMB file sharing or LDAP directories). Enumeration steps up to the desk and checks what information is accidentally sitting on the public counter—open shared folders, default passwords, or overly chatty email servers.',
        keyPoints: [
          'Enumeration often finds high-impact misconfigurations without any fancy exploit.',
          'Default read strings like SNMP `public` leak entire internal hardware maps.',
          'Turning off anonymous browsing closes most enumeration leaks immediately.',
        ],
        analogyOrExample:
          'Asking a building directory for a full list of employees and unlocked supply closets shouldn’t work without showing a badge.',
        actionChecklist: [
          'Disable anonymous/null SMB sessions and restrict guest file shares.',
          'Upgrade SNMPv1/v2c to encrypted, authenticated SNMPv3.',
          'Block unauthorized DNS zone transfers (`AXFR`) to untrusted IPs.',
        ],
      },
      technical: {
        headline: 'Querying NetBIOS/SMB (139/445), SNMP (161/udp), LDAP (389/636), and SMTP (25)',
        explanation:
          'Each exposed protocol reveals specific misconfigurations: SMB may allow anonymous share enumeration (`smbclient -L`) or readable scripts; SNMPv2c with `public` leaks routing tables, software lists, and running PIDs; unauthenticated LDAP exposes directory structure; DNS `AXFR` leaks entire internal zones; and SMTP `VRFY`/`EXPN` reveals valid mailboxes.',
        keyPoints: [
          'Enforce SMB signing and disable legacy SMBv1 completely.',
          'Require LDAPS (636) with authenticated binds; disallow anonymous root queries.',
          'Restrict SMTP `VRFY`/`EXPN` and enforce uniform responses on login forms.',
        ],
        analogyOrExample:
          'One misconfigured DNS server allowing `dig axfr` hands over hundreds of internal hostnames in a single packet.',
        actionChecklist: [
          'Audit SMB share ACLs so `Everyone` never holds read/write on sensitive shares.',
          'Disable SMBv1 and restrict UDP 161 strictly to monitoring management VLANs.',
          'Confirm DNS secondary zone transfers permit only authenticated slave IPs.',
        ],
      },
      redteam: {
        headline: 'Systematic protocol-by-protocol checks turning raw ports into findings',
        explanation:
          'Enumeration bridges scanning and reporting: methodical testers keep a crisp checklist per open port. Demonstrating an anonymous share listing or default SNMP string clearly lets defenders fix real exposure quickly—without ever reading sensitive documents.',
        keyPoints: [
          'Stop immediately upon confirming readable share names; never download real PII.',
          'Check both TCP and UDP services (SNMP on 161/udp is frequently forgotten).',
          'Document exact hardening commands alongside every misconfigured protocol.',
        ],
        analogyOrExample:
          'Finding an anonymous read share containing old deployment docs yields a cleaner, higher-value fix than running noisy exploit attempts.',
        actionChecklist: [
          'Follow a per-protocol checklist (SMB, SNMP, LDAP, DNS, SMTP, NFS).',
          'Keep enumeration respectful and avoid locking out real user accounts.',
          'Verify fixes by re-running the exact read-only query after remediation.',
        ],
      },
      blueteam: {
        headline: 'Disabling legacy defaults and alerting on unauthorized directory queries',
        explanation:
          'Hardening eliminates low-hanging enumeration noise. Disable null sessions, upgrade to SNMPv3 and LDAPS, lock DNS transfers using TSIG keys, and monitor Windows/Linux logs for spikes in failed anonymous binds or unusual directory enumeration bursts.',
        keyPoints: [
          'Alert on unexpected LDAP queries requesting large dumps of privileged groups.',
          'Audit SMB shares quarterly removing stale open migration folders.',
          'Verify firewalls block SMB (445) and LDAP (389) from reaching the public internet.',
        ],
        analogyOrExample:
          'Turning off legacy anonymous access removes 80% of enumeration chatter instantly.',
        actionChecklist: [
          'Disable anonymous SMB/LDAP access via group policy and baseline scripts.',
          'Migrate all network gear off default SNMPv1/v2c community strings.',
          'Restrict DNS zone transfers strictly to authorized secondary servers.',
        ],
      },
      executive: {
        headline: 'Fixing simple "unlocked lobby brochure" leaks before bigger attacks',
        explanation:
          'Adversaries love overly helpful networks because they map crown-jewel systems for free. Upgrading legacy defaults like SMBv1, anonymous shares, and unauthenticated SNMP is low-cost hygiene that makes internal environments far harder to navigate.',
        keyPoints: [
          'Legacy defaults persist quietly for years unless audited systematically.',
          'Upgrading protocols (SNMPv3, LDAPS, SMBv3) strengthens both privacy and audits.',
          'Eliminates easy discovery steps used by automated ransomware toolkits.',
        ],
        analogyOrExample:
          'Locking the office phone directory behind a reception badge keeps strangers from plotting routes inside.',
        actionChecklist: [
          'Verify zero legacy SMBv1 or default SNMP strings remain on critical segments.',
          'Require annual internal network hygiene reviews covering directory services.',
          'Track remediation progress across legacy network devices.',
        ],
      },
    },
    scenes: [
      {
        id: 'enm-1',
        index: 0,
        title: 'Target Open Services Identified',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Scan reveals SMB (445), SNMP (161/udp), LDAP (389), and DNS (53).',
        nodeLabels: ['SMB 445', 'SNMP 161', 'LDAP 389', 'DNS 53'],
        statusLabel: 'Services Ready',
        statusTone: 'nominal',
        narration:
          'Enumeration begins right after scanning, focusing on open directory, file-sharing, and network-management services.',
        perspectiveNotes: {
          beginner: 'List which reception desks are open so you know where to check.',
          technical: 'Remember UDP 161 (SNMP) alongside classic TCP directory ports.',
          redteam: 'Work methodically through a clean per-protocol checklist.',
          blueteam: 'Ensure none of these internal protocols face the public internet.',
          executive: 'Legacy internal services often carry forgotten default settings.',
        },
      },
      {
        id: 'enm-2',
        index: 1,
        title: 'SMB & Share Audit',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Check whether anonymous sessions list shared folders openly.',
        nodeLabels: ['Lab Client', 'SMB 445', 'Share List', 'Null Block'],
        statusLabel: 'Checking Shares',
        statusTone: 'warning',
        narration:
          'Checking SMB verifies whether anonymous callers can list shared folders, read sensitive ACLs, or negotiate outdated SMBv1.',
        perspectiveNotes: {
          beginner: 'Confirm locked filing cabinets won’t open without showing a badge.',
          technical: 'Verify `RestrictNullSessAccess`, SMB signing, and disabled SMBv1.',
          redteam: 'List share permissions cleanly without opening private documents.',
          blueteam: 'Alert on unexpected anonymous share connections.',
          executive: 'Stops ransomware from mapping shared drives effortlessly.',
        },
      },
      {
        id: 'enm-3',
        index: 2,
        title: 'SNMP & DNS Exposure Check',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Default `public` SNMP strings or open DNS AXFR leak full maps.',
        nodeLabels: ['SNMP public', 'Device Table', 'DNS AXFR', 'Zone Leak'],
        statusLabel: 'Default Found',
        statusTone: 'critical',
        narration:
          'Legacy SNMPv2c using default `public` strings leaks device rosters, while unrestricted DNS zone transfers hand over entire domain maps.',
        perspectiveNotes: {
          beginner: 'Default passwords like "public" turn private maps into open flyers.',
          technical: 'Upgrade to SNMPv3 authPriv and lock AXFR using IP allowlists + TSIG.',
          redteam: 'Confirm exposure cleanly with read-only metadata queries.',
          blueteam: 'Alert on unexpected AXFR requests from non-secondary IPs.',
          executive: 'Low-cost config upgrades shut down broad reconnaissance leaks.',
        },
      },
      {
        id: 'enm-4',
        index: 3,
        title: 'LDAP & SMTP Review',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Verify anonymous LDAP binds and SMTP user-check commands are off.',
        nodeLabels: ['LDAP Bind', 'Root DSE', 'SMTP VRFY', 'Hardened'],
        statusLabel: 'Auditing Auth',
        statusTone: 'warning',
        narration:
          'Inspecting LDAP confirms directories demand authenticated encrypted binds, while mail servers disable chatty commands like `VRFY` and `EXPN`.',
        perspectiveNotes: {
          beginner: 'Make sure the receptionist doesn’t confirm private employee lists.',
          technical: 'Enforce LDAPS (636) with channel binding and restrict anon binds.',
          redteam: 'Note whether anonymous binds expose usernames or password policy.',
          blueteam: 'Monitor directory logs for sudden bulk user enumeration spikes.',
          executive: 'Protects staff rosters from targeted phishing campaigns.',
        },
      },
      {
        id: 'enm-5',
        index: 4,
        title: 'Hardened Directory Baseline',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Anonymous access closed; encrypted SNMPv3, SMBv3, and LDAPS active.',
        nodeLabels: ['SMBv3 Sign', 'SNMPv3 Auth', 'LDAPS Only', 'Protected'],
        statusLabel: 'Hardened',
        statusTone: 'protected',
        narration:
          'Closing anonymous access and enforcing modern signed protocols leaves automated enumeration tools with virtually nothing useful to read.',
        perspectiveNotes: {
          beginner: 'Every desk now checks a verified badge before sharing info.',
          technical: 'Re-run authorized checks confirming all anonymous queries fail.',
          redteam: 'Clean retests verify misconfigurations are permanently shut.',
          blueteam: 'Maintain quarterly baseline checks across new servers.',
          executive: 'Measurable hygiene gains reducing internal attack velocity.',
        },
      },
    ],
    codeComparison: {
      title: 'Service Hardening: Chatty Defaults vs. Authenticated Modern Config',
      language: 'text',
      vulnerableLabel: 'Permissive Legacy Configuration',
      vulnerableSnippet: `SMB: allow_anonymous = yes, min_protocol = SMB1
SNMP: rocommunity public 0.0.0.0/0
DNS: allow-transfer { any; };`,
      secureLabel: 'Hardened Authenticated Configuration',
      secureSnippet: `SMB: map_to_guest = never, server_signing = mandatory, min_protocol = SMB3
SNMP: SNMPv3 authPriv (SHA-256 + AES-128) from MGMT_VLAN only
DNS: allow-transfer { key tsig-secondary; 10.10.0.12; };`,
      explanation:
        'Disabling anonymous binds, legacy SMBv1, default SNMP strings, and open DNS transfers closes classic enumeration leaks systematically.',
    },
    quiz: [
      {
        question: 'Why should organizations migrate from SNMPv1/v2c to SNMPv3?',
        options: [
          'SNMPv3 removes all IP addresses from devices',
          'SNMPv1/v2c send cleartext community strings (often default "public"), whereas SNMPv3 adds strong authentication and encryption',
          'SNMPv3 automatically installs OS patches',
          'SNMPv2c blocks network monitoring completely',
        ],
        correctIndex: 1,
        rationale:
          'SNMPv3 `authPriv` mode encrypts management data and enforces authenticated credentials instead of cleartext shared strings.',
      },
      {
        question: 'What information does an unrestricted DNS zone transfer (AXFR) accidentally expose?',
        options: [
          'Local printer ink levels',
          'A complete list of DNS records and internal hostnames within the zone',
          'Database row backups',
          'Employee laptop screen captures',
        ],
        correctIndex: 1,
        rationale:
          'AXFR replicates entire DNS zones for secondary servers and should be restricted strictly to authorized peer servers.',
      },
    ],
  },
  {
    id: 'system-hacking-password-audit',
    roleId: 'penetration-tester',
    order: 10,
    title: 'System Hacking & Password Auditing',
    subtitle:
      'Understand the post-access lifecycle—credential auditing, privilege escalation, persistence checks, and covering-tracks detection—from a defensive lens.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Audit password strength exclusively on authorized test hashes inside your organization. Never crack stolen credentials or alter real system audit logs.',
    keyTerms: [
      {
        term: 'Salted Slow Hash',
        definition:
          'Modern password storage (Argon2id, bcrypt, scrypt) combining a unique random salt with tunable memory/CPU cost to slow offline guessing.',
      },
      {
        term: 'Persistence Mechanism',
        definition:
          'Scheduled tasks, startup keys, cron jobs, or SSH authorized_keys entries used to survive system reboots.',
      },
      {
        term: 'Log Integrity',
        definition:
          'Streaming security logs off-host immediately so tampering with local files cannot hide prior activity.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'From weak locks to hidden spare keys—and how defenders shut every step',
        explanation:
          'In classic ethical hacking methodology, "System Hacking" describes what happens right after finding a way in: checking weak passwords, trying to step up to administrator, hiding a spare key to return later, and attempting to erase footprints. Knowing each step lets defenders break the chain early.',
        keyPoints: [
          'Strong unique passwords plus MFA neutralize weak-credential reuse.',
          'Least privilege blocks stepping up to full machine administrator.',
          'Sending logs off-device right away stops anyone from hiding footprints.',
        ],
        analogyOrExample:
          'Even if a spare key gets left behind, security cameras recording offsite preserve the entire timeline.',
        actionChecklist: [
          'Store passwords strictly using slow salted hashes like Argon2id or bcrypt.',
          'Enforce MFA so guessed or reused passwords alone cannot sign in.',
          'Forward critical OS logs off-host automatically to a tamper-resistant SIEM.',
        ],
      },
      technical: {
        headline: 'Offline hash strength, credential-hygiene audits, and persistence telemetry',
        explanation:
          'Weak legacy hashes (MD5, unsalted SHA-1, NTLM) allow billions of guesses per second on modern hardware, whereas Argon2id enforces memory-hard work factors. Post-access, attackers inspect persistence locations (Windows Run keys, WMI subscriptions, services, Linux cron/systemd timers, SSH `authorized_keys`) and attempt clearing Event Logs (`wevtutil cl`).',
        keyPoints: [
          'Migrate away from fast unsalted digests toward Argon2id with unique salts.',
          'Monitor Event ID 1102 (audit log cleared) and 7045 (new service) continuously.',
          'Block local password storage in plaintext configs, scripts, and environment dumps.',
        ],
        analogyOrExample:
          'An audit-log cleared event (Event 1102) shipped off-host seconds before deletion becomes an unmistakable red-alert beacon.',
        actionChecklist: [
          'Audit active directories for weak/reused/compromised passwords via approved k-anonymity feeds.',
          'Baseline startup items, cron jobs, and authorized SSH keys across servers.',
          'Alert immediately on any attempt to clear or stop logging daemons.',
        ],
      },
      redteam: {
        headline: 'Mapping the full post-access chain ethically inside scoped engagements',
        explanation:
          'During authorized assessments, teams validate password policy resilience (checking offline against approved exported test hashes only), privilege boundaries, and whether persistence attempts or log-tampering tests trigger SOC alerts promptly.',
        keyPoints: [
          'Never delete real security logs or leave unremoved persistence after an engagement.',
          'Share exact timestamps of every authorized check for blue-team correlation.',
          'Prioritize remediation around weak password storage and missing MFA first.',
        ],
        analogyOrExample:
          'Demonstrating a single weak service-account password inside a scoped audit justifies migrating to long randomly generated managed secrets.',
        actionChecklist: [
          'Keep an exact cleanup log removing every authorized test artifact before closeout.',
          'Avoid storing cracked plaintext passwords inside unencrypted report files.',
          'Verify off-host log forwarding catches simulated tamper events.',
        ],
      },
      blueteam: {
        headline: 'Breaking every stage: auth, privilege, persistence, and anti-tamper',
        explanation:
          'Defenders enjoy an asymmetric advantage when monitoring all four stages simultaneously. Even if an attacker slips past one barrier (a reused password), MFA, least-privilege permissions, persistence-monitoring baselines, and immutable remote SIEM logging stop them cold.',
        keyPoints: [
          'Alert instantly on Event 1102 (log cleared) or stopped `auditd`/`rsyslog` agents.',
          'Run periodic sweeps detecting newly added local admin accounts or SSH keys.',
          'Ban commonly breached passwords natively at account-creation time.',
        ],
        analogyOrExample:
          'Four independent checkpoints mean an intruder must beat every layer quietly—one slip triggers response.',
        actionChecklist: [
          'Stream Windows Security/Sysmon and Linux auditd logs off-host in real time.',
          'Alert on creation of unexpected local administrator or sudo-group members.',
          'Enforce FIDO2/hardware MFA across all privileged accounts.',
        ],
      },
      executive: {
        headline: 'Eliminating single points of failure with defense in depth',
        explanation:
          'Breaches rarely hinge on Hollywood-style magic—they rely on simple chained gaps: a weak password, excessive admin rights, unmonitored startup scripts, and overwritten local logs. Funding MFA, password managers, and central logging breaks that entire chain economically.',
        keyPoints: [
          'Enterprise password managers + passkeys end employee password fatigue.',
          'Centralized off-host logging preserves truth for legal and insurance investigations.',
          'Clean privilege separation keeps small account errors contained.',
        ],
        analogyOrExample:
          'Cloud dashcams that upload immediately prevent anyone from erasing video of a break-in.',
        actionChecklist: [
          'Roll out enterprise password managers and phishing-resistant MFA universally.',
          'Confirm off-host immutable log storage covers all critical servers.',
          'Schedule regular password-hygiene checks on service accounts.',
        ],
      },
    },
    scenes: [
      {
        id: 'sys-1',
        index: 0,
        title: 'Credential Auditing',
        durationSec: 13,
        diagramStage: 0,
        visualCaption: 'Compare fast weak hashes against slow memory-hard Argon2id hashing.',
        nodeLabels: ['Password', 'Salt + Argon2', 'Work Factor', 'Safe Digest'],
        statusLabel: 'Auth Strength',
        statusTone: 'nominal',
        narration:
          'System access often starts with weak credentials. Slow, salted hashing like Argon2id paired with MFA defeats offline guessing and credential reuse.',
        perspectiveNotes: {
          beginner: 'Strong unique passphrases plus a second lock stop simple guesses.',
          technical: 'Replace MD5/SHA-1/NTLM with Argon2id or bcrypt using random salts.',
          redteam: 'Audit only approved exported test hashes inside isolated labs.',
          blueteam: 'Block known-breached passwords directly during password changes.',
          executive: 'Passkeys and password managers cut account-takeover costs sharply.',
        },
      },
      {
        id: 'sys-2',
        index: 1,
        title: 'Privilege Escalation Check',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Verify ordinary accounts cannot jump to admin/root via sloppy rules.',
        nodeLabels: ['User Account', 'ACL / Sudo', 'Admin Gate', 'Blocked'],
        statusLabel: 'Checking Scope',
        statusTone: 'warning',
        narration:
          'Next, assessors verify whether a low-privilege account can step up to administrator via weak file permissions, unpatched bugs, or broad sudo rights.',
        perspectiveNotes: {
          beginner: 'Confirm normal keys never unlock the building manager’s safe.',
          technical: 'Review sudoers, SUID flags, writable services, and patch levels.',
          redteam: 'Stop upon proving a gap; document exact least-privilege fixes.',
          blueteam: 'Alert on unexpected group additions or elevation events.',
          executive: 'Least privilege caps the damage of any single app flaw.',
        },
      },
      {
        id: 'sys-3',
        index: 2,
        title: 'Persistence Mechanisms',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Monitor startup keys, cron jobs, services, and SSH authorized_keys.',
        nodeLabels: ['Run Key', 'Cron / Timer', 'New Service', 'EDR Alert'],
        statusLabel: 'Persistence Check',
        statusTone: 'critical',
        narration:
          'To survive reboots, attackers add hidden startup tasks, new services, or extra SSH keys—all visible to baseline file and registry monitoring.',
        perspectiveNotes: {
          beginner: 'Spot anyone secretly slipping a spare key under the doormat.',
          technical: 'Track Windows Event 7045, 4698, Run keys, systemd, and cron diffs.',
          redteam: 'Document and remove any authorized test artifacts completely.',
          blueteam: 'Run automated startup-item diff sweeps across critical servers.',
          executive: 'Prevents evicted intruders from quietly walking back in.',
        },
      },
      {
        id: 'sys-4',
        index: 3,
        title: 'Log Tampering Attempt',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Clearing local logs fails because copies already streamed off-host.',
        nodeLabels: ['Clear Log Try', 'Event 1102', 'Remote SIEM', 'Preserved'],
        statusLabel: 'Tamper Caught',
        statusTone: 'warning',
        narration:
          'Attempting to erase local audit logs fails against modern defense: deleting them emits a high-priority alarm while offsite copies remain intact.',
        perspectiveNotes: {
          beginner: 'Cloud security cameras keep recording even if someone unplugs the monitor.',
          technical: 'Forward audit logs continuously over TLS to append-only SIEM storage.',
          redteam: 'Never clear real audit logs during legitimate assessments.',
          blueteam: 'Page immediately on Event ID 1102 or sudden agent heartbeat loss.',
          executive: 'Protects legal admissibility and post-incident clarity.',
        },
      },
      {
        id: 'sys-5',
        index: 4,
        title: 'Layered Chain Broken',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Strong hashing, MFA, least privilege, and remote logs block takeover.',
        nodeLabels: ['Argon2 + MFA', 'Least Priv', 'Remote Logs', 'Protected'],
        statusLabel: 'Defended',
        statusTone: 'protected',
        narration:
          'Breaking any single step helps—breaking all four with MFA, least privilege, baseline monitoring, and remote logging stops takeover decisively.',
        perspectiveNotes: {
          beginner: 'Multiple independent safety checks keep systems steady.',
          technical: 'Verify each layer periodically through safe purple-team drills.',
          redteam: 'Clean retests show resilient hardening across every phase.',
          blueteam: 'Maintain crisp playbooks tied to each post-access signal.',
          executive: 'Predictable, auditable security investment across the fleet.',
        },
      },
    ],
    codeComparison: {
      title: 'Password Storage: Weak Fast Digest vs. Salted Argon2id',
      language: 'ts',
      vulnerableLabel: 'Weak Unsalted Fast Hash (Avoid)',
      vulnerableSnippet: `// Unsafe: trivial to guess billions/sec offline
import { createHash } from 'crypto';
const hash = createHash('md5').update(password).digest('hex');`,
      secureLabel: 'Modern Memory-Hard Salted Hashing',
      secureSnippet: `// Safe: unique salt + tuned memory & time cost (Argon2id)
import argon2 from 'argon2';
const hash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536, // 64 MiB
  timeCost: 3,
});`,
      explanation:
        'Fast hashes like MD5/SHA-1 expose weak passwords rapidly if leaked. Argon2id binds each digest to a unique salt and high memory cost.',
    },
    quiz: [
      {
        question: 'Why does streaming security logs off-host to a central SIEM stop "covering tracks"?',
        options: [
          'It disables all passwords on the server',
          'Deleting local logs cannot erase copies already stored remotely—and emits a high-signal tamper alert',
          'It makes log files invisible',
          'It replaces operating system updates',
        ],
        correctIndex: 1,
        rationale:
          'Remote append-only log forwarding preserves forensic truth even if a local host is wiped or cleared.',
      },
      {
        question: 'Which password hashing approach best defends against fast offline GPU cracking?',
        options: [
          'Plaintext inside a restricted file',
          'Unsalted MD5',
          'Memory-hard salted hashing such as Argon2id',
          'Base64 encoding',
        ],
        correctIndex: 2,
        rationale:
          'Unique salts defeat rainbow tables while Argon2id’s tunable memory/CPU cost slows brute-force guessing drastically.',
      },
    ],
  },
  {
    id: 'session-hijacking-cookies',
    roleId: 'penetration-tester',
    order: 11,
    title: 'Session Hijacking & Cookie Security',
    subtitle:
      'Protect active authenticated sessions from token theft, fixation, replay, and insecure storage across web and API apps.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Test session handling exclusively with your own test browser sessions in authorized environments. Never capture, replay, or disclose another user’s cookies.',
    keyTerms: [
      {
        term: 'Session Hijacking',
        definition:
          'Taking over an already-authenticated user’s session token or cookie without needing to know their password or MFA code.',
      },
      {
        term: 'Session Fixation',
        definition:
          'Forcing a victim to sign in with a pre-known session ID because the server failed to rotate IDs upon login.',
      },
      {
        term: 'Cookie Attributes',
        definition:
          '`Secure` (HTTPS only), `HttpOnly` (hidden from JS), and `SameSite` (limits cross-site sending).',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Guard the wristband just as tightly as the front-door ticket',
        explanation:
          'Once you pass the login check, the website gives your browser a secret wristband (session token) so you don’t retype your password on every page. If someone steals that wristband, they step right into your account without knowing your password. Secure cookies, fresh IDs on login, and quick expiration keep it safe.',
        keyPoints: [
          'A stolen active session skips both the password and the initial MFA prompt.',
          'Always mint a brand-new session ID right after a user signs in.',
          'Real logout must erase the session on the server—not just delete the cookie locally.',
        ],
        analogyOrExample:
          'A coat-check claim ticket acts like money until invalidated; swapping it for a fresh stub keeps old stubs useless.',
        actionChecklist: [
          'Set `Secure`, `HttpOnly`, and `SameSite=Lax` on every session cookie.',
          'Regenerate session IDs immediately on login and privilege changes.',
          'Enforce both idle timeouts and absolute maximum session lifetimes.',
        ],
      },
      technical: {
        headline: 'CSPRNG entropy, login ID rotation, server-side revocation, and cookie scope',
        explanation:
          'Generate opaque session tokens using at least 128 bits of CSPRNG entropy—never sequential integers or predictable hashes. Rotate the session ID immediately upon authentication or role elevation (preventing fixation), store sessions in HttpOnly+Secure+SameSite cookies (never `localStorage` where XSS reads freely), and invalidate server-side Redis/DB rows immediately on logout or password reset.',
        keyPoints: [
          'Avoid placing session IDs inside URL query strings (leaked via logs and Referer).',
          'Set explicit `Domain` and `Path` scopes to limit cookie sharing across subdomains.',
          'Consider binding high-risk actions (billing/admin) to fresh step-up verification.',
        ],
        analogyOrExample:
          'Changing a password while leaving old session rows active inside Redis lets a hijacked browser stay logged in indefinitely.',
        actionChecklist: [
          'Use cryptographically random >= 128-bit session identifiers.',
          'Revoke all existing sessions whenever a password, email, or MFA setting changes.',
          'Monitor token reuse anomalies across sudden IP/device-fingerprint shifts.',
        ],
      },
      redteam: {
        headline: 'Testing fixation, cookie flags, logout invalidation, and idle expiry',
        explanation:
          'Authorized web reviews check four exact session behaviors using owned test accounts: do session IDs change after login, do cookies carry all protective flags, does replaying an old cookie fail after clicking Logout, and do sessions expire cleanly after idle timeout?',
        keyPoints: [
          'A surprising number of apps clear only the browser cookie while leaving server sessions valid.',
          'Check whether password changes terminate concurrent test sessions cleanly.',
          'Verify cookies never leak over plaintext HTTP on legacy subdomains.',
        ],
        analogyOrExample:
          'Replaying your own copied test cookie right after clicking Logout immediately reveals client-only logout flaws.',
        actionChecklist: [
          'Perform every replay test strictly with owned test sessions.',
          'Inspect `Set-Cookie` headers on login, refresh, and logout routes.',
          'Deliver clear server-side revocation code snippets in findings.',
        ],
      },
      blueteam: {
        headline: 'Detecting replay storms, infostealer cookie abuse, and fast revocation',
        explanation:
          'Infostealer malware frequently targets saved browser cookies to bypass MFA. Pair endpoint security with IdP risk monitoring that detects sudden ASN/country jumps mid-session and offers one-click global session revocation for incident responders.',
        keyPoints: [
          'Provide users a "Sign out of all devices" button backed by server revocation.',
          'Require step-up MFA for sensitive changes even inside active sessions.',
          'Alert when a single session token suddenly jumps between distant networks.',
        ],
        analogyOrExample:
          'Revoking refresh tokens globally within 60 seconds stops infostealer sessions cold.',
        actionChecklist: [
          'Expose self-service active session review and revoke controls.',
          'Alert on sudden geographic or browser-client shifts within an active session.',
          'Shorten session lifetimes sharply for administrator consoles.',
        ],
      },
      executive: {
        headline: 'Stopping MFA-bypassing cookie theft cleanly across the workforce',
        explanation:
          'Even strong passwords and MFA falter if session cookies linger forever on compromised laptops. Shortened admin sessions, healthy device enforcement, and instant global logout cut real-world session-hijacking exposure dramatically.',
        keyPoints: [
          'Infostealer cookie theft is a leading driver of SaaS account takeovers.',
          'Balanced session timeouts protect sensitive apps without annoying everyday staff.',
          'FIDO2/device-bound tokens make stolen sessions far harder to replay externally.',
        ],
        analogyOrExample:
          'Automatic badge resets every shift keep lost badges harmless.',
        actionChecklist: [
          'Mandate shorter session lifetimes for admin and finance dashboards.',
          'Ensure IT can revoke every active session for an account in one click.',
          'Pair SaaS SSO with managed device health verification.',
        ],
      },
    },
    scenes: [
      {
        id: 'ses-1',
        index: 0,
        title: 'Fresh High-Entropy Login',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Login rotates the session ID using 128+ bits of random entropy.',
        nodeLabels: ['Login OK', 'Rotate ID', 'CSPRNG Token', 'Set Cookie'],
        statusLabel: 'Issued Safely',
        statusTone: 'nominal',
        narration:
          'Right after verifying login credentials, the server mints a brand-new random session ID—never reusing any pre-login identifier.',
        perspectiveNotes: {
          beginner: 'Handing out a brand-new stamped wristband prevents old stubs working.',
          technical: 'Rotation stops session fixation; 128+ bits blocks guessing.',
          redteam: 'Compare pre-login and post-login session IDs during assessments.',
          blueteam: 'Log session creation events safely without printing raw tokens.',
          executive: 'Eliminates fixation flaws built cleanly into login frameworks.',
        },
      },
      {
        id: 'ses-2',
        index: 1,
        title: 'Hardened Cookie Attributes',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'HttpOnly, Secure, and SameSite guard transport and DOM access.',
        nodeLabels: ['Secure HTTPS', 'HttpOnly', 'SameSite=Lax', 'Scoped Path'],
        statusLabel: 'Flags Applied',
        statusTone: 'nominal',
        narration:
          'Protective cookie flags force encrypted HTTPS delivery, hide tokens from client-side scripts, and limit cross-site attachment.',
        perspectiveNotes: {
          beginner: 'Keep the wristband sealed inside an envelope readable only by the door.',
          technical: 'Avoid storing bearer session secrets inside `localStorage`.',
          redteam: 'Flag missing Secure, HttpOnly, or overly broad domain scopes.',
          blueteam: 'Check cookie attributes automatically on every staging build.',
          executive: 'Browser defaults shrink theft risk at minimal engineering cost.',
        },
      },
      {
        id: 'ses-3',
        index: 2,
        title: 'Session Theft / Replay Risk',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'If a token leaks, weak revocation lets replays bypass password & MFA.',
        nodeLabels: ['Copied Token', 'Distant IP', 'No Revoke', 'Bypass Risk'],
        statusLabel: 'Replay Threat',
        statusTone: 'critical',
        narration:
          'If an active cookie leaks via malware or missing flags, replaying it skips login completely—unless servers detect anomalies and revoke fast.',
        perspectiveNotes: {
          beginner: 'A photocopied wristband sneaks straight past the ticket booth.',
          technical: 'Long-lived unrevoked tokens widen infostealer replay windows.',
          redteam: 'Test strictly with owned test sessions to prove logout kills replay.',
          blueteam: 'Alert on mid-session geographic leaps and revoke immediately.',
          executive: 'Admin sessions deserve noticeably shorter renewal windows.',
        },
      },
      {
        id: 'ses-4',
        index: 3,
        title: 'Server-Side Logout & Rotation',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Logout or password change destroys the server session record instantly.',
        nodeLabels: ['Logout Click', 'Delete Row', 'Clear Cookie', '401 Denied'],
        statusLabel: 'Revoked Clean',
        statusTone: 'warning',
        narration:
          'Real logout deletes the session record on the server—so any copied old cookie immediately fails with HTTP 401 on the very next request.',
        perspectiveNotes: {
          beginner: 'Canceling the stub at the main desk makes photocopies worthless.',
          technical: 'Invalidate Redis/DB rows on logout, password change, or MFA reset.',
          redteam: 'Replay test confirms old token fails right after sign-out.',
          blueteam: 'Keep one-click "revoke all sessions" ready inside SOC tools.',
          executive: 'Fast containment when any laptop goes missing or infected.',
        },
      },
      {
        id: 'ses-5',
        index: 4,
        title: 'Step-Up & Idle Timeout',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Bounded lifetimes and step-up checks protect critical actions.',
        nodeLabels: ['Idle Expiry', 'Max TTL', 'Step-Up MFA', 'Protected'],
        statusLabel: 'Session Secure',
        statusTone: 'protected',
        narration:
          'Pairing server-side revocation with idle expiration and step-up checks on sensitive actions keeps active sessions tightly governed.',
        perspectiveNotes: {
          beginner: 'Sensitive changes double-check it’s really you before running.',
          technical: 'Combine sliding idle timeouts with hard absolute expiration caps.',
          redteam: 'Confirm expired sessions cannot be refreshed silently forever.',
          blueteam: 'Tune timeout windows differently for user vs. admin roles.',
          executive: 'Balanced security protecting accounts without daily friction.',
        },
      },
    ],
    codeComparison: {
      title: 'Logout Flow: Client-Only Clear vs. Server-Side Revocation',
      language: 'ts',
      vulnerableLabel: 'Incomplete Logout (Server Session Still Active)',
      vulnerableSnippet: `// Unsafe: clears browser cookie only; stolen copy still works
res.cookies.delete('session_id');`,
      secureLabel: 'Secure Revocation & Login Rotation',
      secureSnippet: `// Safe: invalidates session server-side, then clears cookie
const sid = req.cookies.get('session_id')?.value;
if (sid) await sessionStore.revoke(sid);
res.cookies.set('session_id', '', { httpOnly: true, secure: true, maxAge: 0 });`,
      explanation:
        'Deleting the backing server record ensures any copied or intercepted cookie stops working immediately upon logout.',
    },
    quiz: [
      {
        question: 'What vulnerability occurs when a web app fails to generate a brand-new session ID after login?',
        options: ['DNS poisoning', 'Session fixation', 'SYN flooding', 'Typosquatting'],
        correctIndex: 1,
        rationale:
          'If an app reuses a pre-login session ID after authentication, an attacker who supplied that ID inherits the logged-in session.',
      },
      {
        question: 'Why is clearing only the browser cookie on logout insufficient?',
        options: [
          'Browsers refuse to delete cookies',
          'Any previously copied token remains valid until the server explicitly revokes its session record',
          'Deleting cookies breaks HTTPS',
          'Logout resets user passwords automatically',
        ],
        correctIndex: 1,
        rationale:
          'True logout must invalidate the server-side session entry (or refresh token) so replayed copies fail immediately.',
      },
    ],
  },
  {
    id: 'buffer-overflow-memory-safety',
    roleId: 'penetration-tester',
    order: 12,
    title: 'Buffer Overflow & Memory Corruption Fundamentals',
    subtitle:
      'See how writing past fixed memory buffers corrupts program state—and how bounds checking, ASLR, DEP, and safe languages eliminate it.',
    difficulty: 'Advanced',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'query-ast',
    ethicsNote:
      'Study memory-safety concepts strictly inside isolated educational VMs using benign training binaries—never target live services with crash inputs.',
    keyTerms: [
      {
        term: 'Stack Buffer Overflow',
        definition:
          'Writing more bytes into a fixed-size stack buffer than allocated, overwriting adjacent local variables or return pointers.',
      },
      {
        term: 'ASLR & DEP/NX',
        definition:
          'OS mitigations that randomize memory layout (ASLR) and mark data regions non-executable (DEP/NX) to block classic exploitation.',
      },
      {
        term: 'Stack Canary',
        definition:
          'Secret random guard value placed before the saved return address; any overflow triggers safe termination before returning.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Pouring a full gallon into a measuring cup spills onto nearby counters',
        explanation:
          'Computers store your name, settings, and "where to go next" right next to each other inside labeled boxes of memory. In older languages like C, if a program forgets to check how much fits inside a 16-letter box and pours in 100 letters, the extra bytes spill right over neighboring boxes—crashing or hijacking the program.',
        keyPoints: [
          'Checking input length stops overflow spills right at the doorway.',
          'Modern languages (Rust, Go, Java, Python, TypeScript) check bounds automatically.',
          'OS protections (canaries, ASLR, NX) act as sturdy backup guardrails.',
        ],
        analogyOrExample:
          'Writing a whole paragraph across a tiny postal-code box smudges out the street address printed beside it.',
        actionChecklist: [
          'Prefer memory-safe languages for new network-facing services whenever possible.',
          'Replace unbounded C calls (`strcpy`, `gets`) with bounded length-checked functions.',
          'Compile native binaries with modern hardening flags enabled.',
        ],
      },
      technical: {
        headline: 'Stack frames, bounds checks, and modern compiler/OS exploit mitigations',
        explanation:
          'Each function call allocates a stack frame containing local buffers, saved frame pointer, and return address. Unbounded copies overwrite adjacent stack state. Defense layers operate together: bounds-checked APIs (`strncpy`/`snprintf` carefully), compiler stack canaries (`-fstack-protector-strong`), PIE/ASLR randomization, non-executable stacks (`NX/DEP`), and `FORTIFY_SOURCE` + Control-Flow Integrity.',
        keyPoints: [
          'Heap overflows, use-after-free, and integer overflows belong to the same memory-safety family.',
          'AddressSanitizer (ASan) and fuzzing (libFuzzer/AFL) catch bugs automatically in CI.',
          'Modern compilers reject deprecated unsafe functions like `gets()` outright.',
        ],
        analogyOrExample:
          'Enabling `-fstack-protector-strong -D_FORTIFY_SOURCE=2 -fPIE -pie` raises exploitation difficulty dramatically on legacy C/C++ builds.',
        actionChecklist: [
          'Run fuzzing + AddressSanitizer continuously on C/C++ parsers.',
          'Verify binary hardening (`checksec`) in build pipelines before release.',
          'Isolate legacy native parsers inside minimal sandboxed worker processes.',
        ],
      },
      redteam: {
        headline: 'Evaluating binary hardening posture and crash resilience safely',
        explanation:
          'Authorized binary and embedded assessments check whether compiled services actually enable ASLR/PIE, NX, RELRO, and stack canaries—and verify parser inputs are safely bounded inside isolated test environments without crashing production.',
        keyPoints: [
          'Missing compiler hardening flags are often easy, high-leverage defensive wins.',
          'Fuzzing belongs strictly in offline lab copies—never against live customer instances.',
          'Highlight migration paths toward memory-safe parsers for risky network inputs.',
        ],
        analogyOrExample:
          'Running a read-only `checksec` audit immediately exposes a legacy helper binary compiled without stack canaries or PIE.',
        actionChecklist: [
          'Test binary hardening flags solely on authorized copies.',
          'Use isolated fuzzing rigs to uncover boundary crashes cleanly.',
          'Pair bug reports with exact bounds-checking patches and compiler flags.',
        ],
      },
      blueteam: {
        headline: 'Spotting abnormal service crashes and enforcing hardening defaults',
        explanation:
          'Memory corruption probes frequently trigger repeated segfaults or core dumps before working reliably. Monitor process restart loops and segfault spikes on internet-facing daemons, keep OS kernels patched, and enforce container seccomp isolation.',
        keyPoints: [
          'Sudden repeated daemon crashes (`SIGSEGV`) warrant rapid triage.',
          'Running services non-root inside read-only containers caps blast radius.',
          'Automated vulnerability scanners flag aging native libraries (e.g., OpenSSL, zlib).',
        ],
        analogyOrExample:
          'Repeated unexpected worker restarts at 3 a.m. often flag active malformed-input fuzzing or a bug.',
        actionChecklist: [
          'Alert on unexpected spikes in `SIGSEGV` / service crash-restart counts.',
          'Enforce OS-level ASLR and patch cycles across all native-code hosts.',
          'Keep native parsing dependencies minimal and updated via SBOM tracking.',
        ],
      },
      executive: {
        headline: 'Investing in memory safety to retire an entire class of critical flaws',
        explanation:
          'Decades of data from major software vendors show roughly two-thirds of critical low-level vulnerabilities stem from memory-safety errors. Choosing memory-safe languages for new systems and fuzzing legacy C/C++ components cuts emergency zero-day exposure sharply.',
        keyPoints: [
          'Memory-safe defaults eliminate whole families of costly security patches.',
          'Sandboxing legacy native parsers limits damage if a rare bug surfaces.',
          'Automated CI fuzzing catches defects privately long before release.',
        ],
        analogyOrExample:
          'Building new bridges with modern steel standards prevents entire categories of wear compared to repairing old timber.',
        actionChecklist: [
          'Default new internet-facing services to memory-safe languages.',
          'Fund fuzzing and sanitizer testing for critical C/C++ components.',
          'Track binary-hardening compliance on embedded and native products.',
        ],
      },
    },
    scenes: [
      {
        id: 'bof-1',
        index: 0,
        title: 'Fixed Stack Buffer Allocated',
        durationSec: 13,
        diagramStage: 0,
        visualCaption: 'Function reserves 16 bytes right beside local state and return pointer.',
        nodeLabels: ['Input Box', '16B Buffer', 'Stack Canary', 'Return Addr'],
        statusLabel: 'Memory Layout',
        statusTone: 'nominal',
        narration:
          'When a native function runs, it reserves a fixed-size buffer right next to other variables and the return address telling the CPU where to go next.',
        perspectiveNotes: {
          beginner: 'Small labeled boxes sit shoulder to shoulder inside memory.',
          technical: 'Classic stack frames place buffers adjacent to saved control pointers.',
          redteam: 'Review whether binary compiles with modern hardening protections.',
          blueteam: 'Prefer memory-safe runtimes for untrusted network parsers.',
          executive: 'Understanding layout explains why memory safety dominates CVEs.',
        },
      },
      {
        id: 'bof-2',
        index: 1,
        title: 'Unchecked Input Overflows',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Writing 64 bytes into a 16-byte buffer spills over neighboring boxes.',
        nodeLabels: ['64B Input', 'No Len Check', 'Buffer Full', 'Spillover'],
        statusLabel: 'Bounds Violated',
        statusTone: 'critical',
        narration:
          'If older code copies data blindly without checking its length, extra bytes spill straight past the buffer wall and overwrite neighboring data.',
        perspectiveNotes: {
          beginner: 'Pouring a pitcher into a teacup spills onto everything next to it.',
          technical: 'Unbounded calls like `strcpy` / `gets` omit destination capacity checks.',
          redteam: 'Verify bounds strictly inside isolated offline fuzzing labs.',
          blueteam: 'Watch service logs for sudden repeated segfault crashes.',
          executive: 'Unchecked native inputs drive many historic zero-day patches.',
        },
      },
      {
        id: 'bof-3',
        index: 2,
        title: 'Stack Canary Detects Tamper',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Overwritten secret guard triggers safe abort before returning.',
        nodeLabels: ['Spill Bytes', 'Canary Hit', 'Value Altered', 'Safe Abort'],
        statusLabel: 'Canary Triggered',
        statusTone: 'warning',
        narration:
          'A stack canary sits like a tripwire right before the return address. If an overflow smudges it, the program halts immediately instead of continuing corrupted.',
        perspectiveNotes: {
          beginner: 'A wax seal breaks cleanly, warning the computer to stop right away.',
          technical: 'Compile with `-fstack-protector-strong` to guard vulnerable frames.',
          redteam: 'Check compiled binaries to confirm canaries aren’t accidentally off.',
          blueteam: 'Unexpected aborts alert defenders cleanly to malformed inputs.',
          executive: 'Cheap compiler defaults neutralize entire classes of classic bugs.',
        },
      },
      {
        id: 'bof-4',
        index: 3,
        title: 'ASLR & NX Backup Walls',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Randomized addresses and non-executable memory stop injected code.',
        nodeLabels: ['ASLR Random', 'NX / DEP', 'No Code Exec', 'Hardened OS'],
        statusLabel: 'Mitigations On',
        statusTone: 'nominal',
        narration:
          'Modern operating systems add two more walls: ASLR shuffles memory addresses on every launch, and NX marks data buffers strictly non-executable.',
        perspectiveNotes: {
          beginner: 'Moving the rooms around each launch makes guesses impossible.',
          technical: 'Pair PIE/ASLR with full RELRO and non-executable stack/heap pages.',
          redteam: 'Verify production binaries ship with all flags enabled.',
          blueteam: 'Enforce hardened container/OS baselines universally.',
          executive: 'Defense-in-depth keeps legacy software safer during transitions.',
        },
      },
      {
        id: 'bof-5',
        index: 4,
        title: 'Bounds Checking & Safe Languages',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Length checks, fuzzing, and memory-safe languages retire the root bug.',
        nodeLabels: ['Safe Bounds', 'ASan Fuzz', 'Safe Language', 'Protected'],
        statusLabel: 'Root Fixed',
        statusTone: 'protected',
        narration:
          'Enforcing strict length checks, running automated fuzzing with sanitizers, and choosing memory-safe languages fixes the root cause for good.',
        perspectiveNotes: {
          beginner: 'Use a measuring cup that refuses to overfill in the first place.',
          technical: 'Combine safe Rust/Go/TS runtimes with CI fuzzing for legacy C.',
          redteam: 'Retests confirm oversized inputs truncate or reject safely.',
          blueteam: 'Keep dependencies monitored via automated SBOM feeds.',
          executive: 'Long-term investment sharply lowering future zero-day churn.',
        },
      },
    ],
    codeComparison: {
      title: 'Buffer Copy: Unbounded Legacy C vs. Bounds-Checked Safe Handling',
      language: 'c',
      vulnerableLabel: 'Unsafe Unbounded Copy',
      vulnerableSnippet: `void greet(const char *input) {
  char buf[16];
  strcpy(buf, input); // Overflow if input >= 16 bytes
}`,
      secureLabel: 'Safe Bounded Copy (Plus Compiler Hardening)',
      secureSnippet: `void greet(const char *input) {
  char buf[16];
  snprintf(buf, sizeof(buf), "%s", input); // Always NUL-terminated & bounded
}
// Build flags: -fstack-protector-strong -D_FORTIFY_SOURCE=2 -fPIE -pie`,
      explanation:
        'Using `snprintf` with `sizeof(buf)` guarantees writes never exceed allocated memory, backed up by compiler stack canaries and PIE/ASLR.',
    },
    quiz: [
      {
        question: 'What is the job of a compiler stack canary?',
        options: [
          'To encrypt database backups automatically',
          'To detect stack overflow tampering right before returning and terminate the program safely',
          'To double Wi-Fi transfer speeds',
          'To replace input validation inside SQL queries',
        ],
        correctIndex: 1,
        rationale:
          'A random guard value sits between local buffers and the saved return address; any overflow corrupts it and triggers a safe abort.',
      },
      {
        question: 'What does DEP / NX (No-Execute) prevent inside a process?',
        options: [
          'Reading configuration files',
          'Executing data regions (like the stack or heap) directly as CPU instructions',
          'Sending HTTP GET requests',
          'Opening normal TLS sockets',
        ],
        correctIndex: 1,
        rationale:
          'Marking writable memory pages non-executable stops injected payload bytes stored inside data buffers from running as code.',
      },
    ],
  },
];
