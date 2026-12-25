import { SecurityTopic } from './types';

export const CEH_TOPICS_PART2: SecurityTopic[] = [
  // ===================== SOC ANALYST (+3) =====================
  {
    id: 'malware-threats-analysis',
    roleId: 'soc-analyst',
    order: 7,
    title: 'Malware Threats & Safe Behavioral Analysis',
    subtitle:
      'Classify viruses, worms, trojans, spyware, and fileless malware—and inspect suspicious files safely inside isolated sandboxes.',
    difficulty: 'Foundational',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Never run suspicious binaries on personal or corporate devices. Conduct static or dynamic inspection exclusively inside air-gapped, authorized analysis sandboxes.',
    keyTerms: [
      {
        term: 'Trojan vs. Worm',
        definition:
          'A Trojan disguises itself as useful software to trick users; a Worm spreads automatically across networks without user clicks.',
      },
      {
        term: 'Static vs. Dynamic Analysis',
        definition:
          'Static inspects hashes, strings, and headers without running the file; Dynamic observes behavior inside an isolated sandbox.',
      },
      {
        term: 'IOC',
        definition:
          'Indicator of Compromise—forensic clues like SHA-256 hashes, contacted domains, mutex names, or dropped file paths.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Knowing the difference between a disguise, a burglar, and a chain letter',
        explanation:
          'Not all bad software acts the same. Some pretend to be a free PDF tool (trojan), some jump automatically across office networks (worm), some secretly record keystrokes (spyware), and ransomware locks files for money. Identifying how one behaves helps stop it quickly.',
        keyPoints: [
          'Always treat unexpected attachments and "cracked" downloads skeptically.',
          'Static clues inspect a file safely without double-clicking it.',
          'Quick backups and updates blunt nearly every malware family.',
        ],
        analogyOrExample:
          'Inspecting a suspicious parcel with an X-ray scanner first (static) is much safer than shaking it open on your desk (dynamic).',
        actionChecklist: [
          'Install software strictly from verified official app stores or vendor sites.',
          'Keep OS, browser, and endpoint security definitions updated automatically.',
          'Report unfamiliar pop-ups or unexpected file changes right away.',
        ],
      },
      technical: {
        headline: 'Hash triage, strings/imports review, entropy, and isolated sandbox detonation',
        explanation:
          'Tiered triage starts with harmless static inspection: compute SHA-256 hashes, check digital signatures, inspect PE/ELF headers and imported APIs, extract readable strings, and check section entropy (packing hints). Only when needed, detonate inside a disposable, snapshotted sandbox VM lacking production credentials or bridged network routes.',
        keyPoints: [
          'High section entropy often indicates packed or obfuscated payloads.',
          'Watch dynamic behaviors: persistence writes, DNS callbacks, and process injection.',
          'Remember malware sometimes checks for VM artifacts to stay quiet in sandboxes.',
        ],
        analogyOrExample:
          'Checking imports for unusual memory-allocation + remote-thread calls flags potential code-injection capability before execution.',
        actionChecklist: [
          'Compute SHA-256 hash and check threat-intel prevalence prior to detonation.',
          'Use isolated, snapshot-reverted sandbox VMs with no corporate VPN bridge.',
          'Extract concrete IOCs (domains, URLs, mutexes, file paths) into detection rules.',
        ],
      },
      redteam: {
        headline: 'Validating malware defenses safely with harmless standard test files',
        explanation:
          'Defenders should never wait for real malware to discover whether email filters or EDR block downloads. Authorized teams validate controls using completely harmless industry test strings (like the EICAR test file) inside approved folders.',
        keyPoints: [
          'Never introduce live real-world malware into production corporate networks.',
          'Harmless EICAR checks confirm antivirus scanning and SIEM alerting cleanly.',
          'Verify attachment allowlists block risky macro-enabled formats by default.',
        ],
        analogyOrExample:
          'Testing smoke detectors with a harmless canned spray proves alarms ring safely without lighting a real fire.',
        actionChecklist: [
          'Use strictly harmless EICAR / approved canary artifacts for control tests.',
          'Coordinate alerts with the SOC so harmless tests aren’t mistaken for crises.',
          'Confirm both blocking action and SIEM telemetry fire reliably.',
        ],
      },
      blueteam: {
        headline: 'Extracting actionable IOCs and pivoting across fleet telemetry',
        explanation:
          'Single file hashes become stale fast—focus on durable behaviors and infrastructure IOCs (contacted domains, persistence paths, abnormal parent-child trees). Search the entire fleet immediately to verify whether any sibling host encountered the same campaign.',
        keyPoints: [
          'Block confirmed malicious hashes/domains across EDR, proxy, and DNS.',
          'Disable untrusted Office macros and risky script attachments at the mail gateway.',
          'Document cleanly using shared standards like MITRE ATT&CK technique IDs.',
        ],
        analogyOrExample:
          'Blocking the shipping warehouse address (domain/behavior) catches far more shipments than checking one box label (file hash).',
        actionChecklist: [
          'Block high-risk executable extensions inside inbound email attachments.',
          'Sweep SIEM/EDR logs for any matching domain, mutex, or file-path IOC.',
          'Keep golden sandbox snapshots offline and clean between samples.',
        ],
      },
      executive: {
        headline: 'Stopping disruptive infections before they reach critical business data',
        explanation:
          'Malware enters organizations mostly through everyday email attachments, infected downloads, or unpatched browsers. Layered controls—application allowlisting, email filtering, modern EDR, and regular patching—reduce major disruption risk predictably.',
        keyPoints: [
          'No single tool stops 100% of malware; layered prevention + fast detection wins.',
          'Removing local admin rights from daily users stops most silent installs cold.',
          'Keep staff comfortable reporting suspicious downloads quickly without blame.',
        ],
        analogyOrExample:
          'Preventing guests from bringing mystery boxes inside cuts lobby incidents drastically.',
        actionChecklist: [
          'Remove standing local administrator rights from everyday office laptops.',
          'Ensure email gateways filter risky macro/archive attachments automatically.',
          'Track endpoint patch freshness and EDR coverage weekly.',
        ],
      },
    },
    scenes: [
      {
        id: 'mal-1',
        index: 0,
        title: 'Suspicious File Arrives',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Unknown attachment or download flagged prior to execution.',
        nodeLabels: ['Attachment', 'Mail Filter', 'Quarantine', 'Analyst Queue'],
        statusLabel: 'Sample Isolated',
        statusTone: 'nominal',
        narration:
          'A suspicious attachment arrives and gets held aside before reaching user desktops—starting safe investigation without touching live systems.',
        perspectiveNotes: {
          beginner: 'Keep the mystery package locked in the mailroom instead of opening it.',
          technical: 'Preserve original SHA-256 hash and email delivery metadata.',
          redteam: 'Validate quarantine controls using harmless EICAR test files.',
          blueteam: 'Check how many other mailboxes received the exact same sample.',
          executive: 'Early gateway filtering prevents costly laptop rebuilds.',
        },
      },
      {
        id: 'mal-2',
        index: 1,
        title: 'Static Inspection First',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Inspect hashes, signatures, strings, and headers without running code.',
        nodeLabels: ['SHA-256', 'Signature', 'Strings/Imports', 'Entropy'],
        statusLabel: 'Static Review',
        statusTone: 'nominal',
        narration:
          'Analysts examine the file safely while it sits still—checking hashes, publisher signatures, readable strings, and unusual packing entropy.',
        perspectiveNotes: {
          beginner: 'X-ray the sealed parcel before deciding whether to open it.',
          technical: 'Unsigned high-entropy files importing injection APIs raise red flags.',
          redteam: 'Note obfuscation techniques that evade simple string checks.',
          blueteam: 'Fast static triage clears harmless vendor updates immediately.',
          executive: 'Quick triage frees analysts to focus on genuine threats.',
        },
      },
      {
        id: 'mal-3',
        index: 2,
        title: 'Isolated Sandbox Detonation',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Observe runtime persistence, DNS calls, and file drops safely.',
        nodeLabels: ['Disposable VM', 'No Prod Link', 'File Writes', 'DNS Beacon'],
        statusLabel: 'Observing Behavior',
        statusTone: 'warning',
        narration:
          'Inside a disposable offline sandbox, running the file safely reveals what persistence keys it creates, what files it drops, and where it tries to call.',
        perspectiveNotes: {
          beginner: 'Test unknown chemicals strictly inside a sealed glass lab hood.',
          technical: 'Revert VM snapshots cleanly after capturing syscall and PCAP traces.',
          redteam: 'Recognize evasion checks searching for sandbox timers or drivers.',
          blueteam: 'Record behavioral patterns—not just easily changed file hashes.',
          executive: 'Zero risk to real customer systems or corporate networks.',
        },
      },
      {
        id: 'mal-4',
        index: 3,
        title: 'IOC Extraction & Fleet Hunt',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Pull domains, hashes, and paths to sweep every managed endpoint.',
        nodeLabels: ['Extract IOCs', 'Block Proxy', 'Fleet Sweep', '0 Others'],
        statusLabel: 'Hunting Fleet',
        statusTone: 'critical',
        narration:
          'Extracted domains, hashes, and behavioral rules immediately push out to blockers and sweep the entire fleet to confirm no sibling device ran it.',
        perspectiveNotes: {
          beginner: 'Warn every security door right away what clues to watch for.',
          technical: 'Pair hash blocks with durable Sigma/YARA behavioral signatures.',
          redteam: 'Feed new behaviors cleanly into future validation tests.',
          blueteam: 'Verify DNS, proxy, and mail gateways stay synchronized.',
          executive: 'Stops one-off lures from becoming wide organizational outbreaks.',
        },
      },
      {
        id: 'mal-5',
        index: 4,
        title: 'Defenses Updated Cleanly',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Sandbox reset, detections deployed, and staff alerted safely.',
        nodeLabels: ['Reset VM', 'Deploy Rules', 'Mail Blocked', 'Protected'],
        statusLabel: 'Protected',
        statusTone: 'protected',
        narration:
          'The disposable sandbox wipes clean, new behavioral detections stay active fleet-wide, and similar lures get blocked automatically from then on.',
        perspectiveNotes: {
          beginner: 'Every lesson makes the company immune to the exact same trick tomorrow.',
          technical: 'Version detection signatures and tag matching MITRE ATT&CK IDs.',
          redteam: 'Confirms strong iterative improvement over time.',
          blueteam: 'Archive concise summary report inside knowledge base.',
          executive: 'Compounding defense value with every analyzed threat.',
        },
      },
    ],
    codeComparison: {
      title: 'Indicator Quality: Fragile Hash Only vs. Durable Behavioral Rule',
      language: 'yaml',
      vulnerableLabel: 'Fragile Single-Hash Block',
      vulnerableSnippet: `rule: block_sample_v1
sha256: "e3b0c44298fc1c149afbf4c8996fb924..."
# Recompiling the file with 1 extra byte defeats this rule`,
      secureLabel: 'Durable Behavioral YARA/Sigma Approach',
      secureSnippet: `rule: suspicious_office_drop_and_persist
condition:
  parent_process in [winword, excel]
  and creates_file_in: "%APPDATA%\\\\*.exe"
  and modifies_registry: "CurrentVersion\\\\Run"`,
      explanation:
        'Single hashes catch exact copies, while behavioral rules detect entire malware families even after attackers tweak or repack binaries.',
    },
    quiz: [
      {
        question: 'How does static malware analysis differ from dynamic analysis?',
        options: [
          'Static analysis runs the file on every employee laptop first',
          'Static inspects metadata, hashes, and strings without executing the file; dynamic observes behavior while running inside an isolated sandbox',
          'Dynamic analysis works only on printed paper',
          'Static analysis automatically fixes corrupted drives',
        ],
        correctIndex: 1,
        rationale:
          'Always start with safer static inspection before optionally executing unknown code inside a disposable, isolated sandbox.',
      },
      {
        question: 'Why are behavioral indicators usually stronger than a single file hash?',
        options: [
          'Hashes cannot be computed on Windows',
          'Changing even one tiny byte creates a completely new hash, whereas core malicious behaviors remain consistent',
          'Behavioral rules disable antivirus software',
          'Hashes expire after 24 hours',
        ],
        correctIndex: 1,
        rationale:
          'Minor recompiles or padding alter SHA-256 digests trivially, while suspicious persistence and process chains stay catchable.',
      },
    ],
  },
  {
    id: 'ids-firewall-honeypots',
    roleId: 'soc-analyst',
    order: 8,
    title: 'Evading IDS, Firewalls & Honeypots (Defense Lens)',
    subtitle:
      'Recognize how traffic obfuscation tries to slip past inspection—and how modern stateful sensors and deception traps catch it.',
    difficulty: 'Advanced',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Study evasion patterns purely to harden defensive sensors and run authorized purple-team gap assessments—never evade monitoring without explicit permission.',
    keyTerms: [
      {
        term: 'IDS vs. IPS',
        definition:
          'Intrusion Detection System passively alerts on suspicious traffic; Intrusion Prevention System sits inline to actively block it.',
      },
      {
        term: 'Honeypot',
        definition:
          'Harmless decoy system or service holding zero real data whose only purpose is detecting unauthorized probing immediately.',
      },
      {
        term: 'Packet Fragmentation / Encoding',
        definition:
          'Splitting or encoding traffic patterns attempting to slip past simple stateless signature checks.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Why smart alarms and decoy doors outsmart sneaky tricks',
        explanation:
          'Simple alarm sensors can miss someone wearing a disguise or sneaking slowly. Defenders fight back by combining multiple viewpoints—network sensors, laptop checks, and decoy "honeypot" rooms nobody legitimate should ever enter. Touching a decoy sounds a crystal-clear alarm instantly.',
        keyPoints: [
          'No single security box sees everything—layered checks cover blind spots.',
          'Honeypots have zero normal traffic, so alerts carry near-zero false alarms.',
          'Full packet reassembly catches split or disguised messages cleanly.',
        ],
        analogyOrExample:
          'Putting a spotless velvet rope leading to an empty fake vault catches anyone who shouldn’t be wandering backstage.',
        actionChecklist: [
          'Keep IDS/IPS signatures and protocol reassembly parsers updated.',
          'Avoid relying solely on perimeter checks—pair with endpoint telemetry.',
          'Deploy lightweight internal canary tokens or decoy accounts thoughtfully.',
        ],
      },
      technical: {
        headline: 'Stream reassembly, TLS blind spots, normalization, and canary deception',
        explanation:
          'Classic evasion tricks target stateless parsers via IP fragmentation, overlapping TCP segments, HTTP URL encoding variants, case/comment obfuscation, or tunneling over allowed TLS/DNS channels. Modern engines like Suricata and Zeek defeat basic tricks via full TCP stream reassembly, HTTP URI normalization, and JA3/JA4 TLS client fingerprinting paired with internal honeytokens.',
        keyPoints: [
          'TLS encrypts payload contents—rely on endpoint telemetry + TLS metadata/JA4.',
          'Normalize URL encoding (`%2e%2e`) before matching detection patterns.',
          'Never bridge honeypots with real production credentials or lateral reachability.',
        ],
        analogyOrExample:
          'A single decoy admin account monitored for any login attempt catches internal reconnaissance silently with virtually zero noise.',
        actionChecklist: [
          'Verify Suricata stream reassembly and HTTP normalization limits match traffic.',
          'Isolate honeypots strictly inside dedicated sandbox VLANs with zero pivot access.',
          'Pair perimeter network monitoring with EDR host-level inspection.',
        ],
      },
      redteam: {
        headline: 'Validating sensor blind spots during purple-team collaboration',
        explanation:
          'Authorized evasion testing verifies whether monitoring catches realistic normalized variants—not just naive textbook strings. Sharing exact results helps detection engineers replace brittle single-string alerts with resilient normalized and behavioral rules.',
        keyPoints: [
          'Focus on improving real detection quality rather than "winning" against the blue team.',
          'Confirm honeypot alerts page promptly without causing real outages.',
          'Check whether encrypted east-west traffic leaves adequate endpoint visibility.',
        ],
        analogyOrExample:
          'Showing a literal URL rule missed standard encoding lets engineers switch to normalized path matching immediately.',
        actionChecklist: [
          'Align test objectives explicitly with the SOC lead in advance.',
          'Document exact detection gaps alongside clear rule upgrades.',
          'Verify deception assets never expose real organizational data.',
        ],
      },
      blueteam: {
        headline: 'High-signal deception and defense-in-depth beyond brittle signatures',
        explanation:
          'Chasing every encoding trick with manual regexes exhausts SOC teams. Instead, layer normalized network parsers, behavioral endpoint detections, and zero-noise internal deception (decoy files, decoy accounts, fake internal DNS entries) that trigger unmistakable alarms regardless of disguise.',
        keyPoints: [
          'Canary tokens work brilliantly even when attackers encrypt everything over TLS.',
          'Alert immediately on any interaction with unused decoy shares or accounts.',
          'Continuously inspect sensor drop rates so heavy traffic never blinds IDS.',
        ],
        analogyOrExample:
          'Even wearing sunglasses, anyone who tries opening a clearly fake decoy safe gets caught on camera immediately.',
        actionChecklist: [
          'Place at least one decoy credential/share alert inside key internal segments.',
          'Monitor IDS packet-drop counters during peak traffic hours.',
          'Combine network telemetry with host EDR for full encrypted-traffic coverage.',
        ],
      },
      executive: {
        headline: 'Cutting attacker dwell time dramatically with smart low-cost decoys',
        explanation:
          'Traditional perimeter walls alone struggle against disguised encrypted traffic. Pairing modern layered visibility with simple, isolated internal decoys gives organizations an unmistakable early tripwire—dramatically reducing breach duration and cost.',
        keyPoints: [
          'Low-maintenance canary tokens deliver remarkably high alert accuracy.',
          'Keep deception strictly passive and isolated—never "hack back."',
          'Balanced visibility across network and endpoint avoids dangerous blind spots.',
        ],
        analogyOrExample:
          'A silent alarm attached to an unused decoy drawer costs little yet spots intruders before valuables vanish.',
        actionChecklist: [
          'Confirm isolated deception/canary coverage exists inside critical environments.',
          'Ensure perimeter sensors are complemented by full endpoint EDR coverage.',
          'Review purple-team detection score improvements quarterly.',
        ],
      },
    },
    scenes: [
      {
        id: 'ev-1',
        index: 0,
        title: 'Perimeter Signature Check',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'IDS/IPS inspects incoming traffic against normalized protocol rules.',
        nodeLabels: ['Traffic In', 'IDS / IPS', 'Rule Engine', 'App Server'],
        statusLabel: 'Inspecting',
        statusTone: 'nominal',
        narration:
          'Inline firewalls and IDS sensors inspect traffic for known attack patterns—yet simple string checks struggle against clever disguises.',
        perspectiveNotes: {
          beginner: 'Simple guards reading only exact words miss sneaky nicknames.',
          technical: 'Stateless packet rules fail against split streams or URL encoding.',
          redteam: 'Assess whether rules normalize requests prior to matching.',
          blueteam: 'Verify packet-drop rates stay near zero during busy bursts.',
          executive: 'Perimeter boxes work best inside a layered security model.',
        },
      },
      {
        id: 'ev-2',
        index: 1,
        title: 'Obfuscation & Splitting Attempt',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Fragmentation, URL encoding, or encryption masks raw signatures.',
        nodeLabels: ['Encoded Req', 'Fragmented', 'Stateless Miss', 'Risk Path'],
        statusLabel: 'Evasion Pattern',
        statusTone: 'warning',
        narration:
          'Splitting packets, encoding characters, or tunneling inside TLS tries to slip past naive signature filters looking only at single raw lines.',
        perspectiveNotes: {
          beginner: 'Breaking a secret note into tiny ripped pieces tries to fool simple scanners.',
          technical: 'TCP overlap, Unicode/hex encoding, and encrypted payloads hide strings.',
          redteam: 'Test encoding variants ethically solely to tighten sensor rules.',
          blueteam: 'Use TLS metadata (JA4) and endpoint EDR where payloads stay encrypted.',
          executive: 'Explains why relying on one old firewall box fails modern threats.',
        },
      },
      {
        id: 'ev-3',
        index: 2,
        title: 'Stream Reassembly Catches It',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Modern engine reassembles streams and decodes paths before inspecting.',
        nodeLabels: ['Reassemble', 'Normalize URI', 'Match Rule', 'Alert Raised'],
        statusLabel: 'Disguise Stripped',
        statusTone: 'nominal',
        narration:
          'Modern sensors reassemble full TCP conversations and normalize URL encodings first—stripping disguises cleanly before running detection rules.',
        perspectiveNotes: {
          beginner: 'Taping the ripped pieces back together makes the real message obvious.',
          technical: 'Suricata/Zeek reassemble streams and decode HTTP layers cleanly.',
          redteam: 'Verify normalized detections fire consistently on alternate encodings.',
          blueteam: 'Tune reassembly memory limits carefully for high throughput.',
          executive: 'Upgraded sensors sharply reduce quiet blind spots.',
        },
      },
      {
        id: 'ev-4',
        index: 3,
        title: 'Honeypot Tripwire Touched',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Probing touches an isolated decoy holding zero real user data.',
        nodeLabels: ['Probe Hit', 'Honeypot VM', 'Zero Real Data', 'High Alert'],
        statusLabel: 'Decoy Triggered',
        statusTone: 'critical',
        narration:
          'Because legitimate employees never touch an isolated honeypot or canary account, a single connection instantly raises an unmistakable alarm.',
        perspectiveNotes: {
          beginner: 'Anyone trying the fake vault door immediately gives themselves away.',
          technical: 'Isolate honeypots strictly so intruders can never pivot outward.',
          redteam: 'Purple-team checks confirm decoy alerts reach responders in seconds.',
          blueteam: 'Enjoy near-zero false positives even inside encrypted networks.',
          executive: 'One of the highest-accuracy early warning investments available.',
        },
      },
      {
        id: 'ev-5',
        index: 4,
        title: 'Layered Detection Active',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Normalized IDS + EDR + deception close blind spots uniformly.',
        nodeLabels: ['Normalized IDS', 'Endpoint EDR', 'Canary Decoys', 'Protected'],
        statusLabel: 'High Visibility',
        statusTone: 'protected',
        narration:
          'Combining normalized network sensors, host-level EDR, and isolated deception catches intruders no matter how cleverly they disguise traffic.',
        perspectiveNotes: {
          beginner: 'Multiple angles ensure no sneaky detour goes unnoticed.',
          technical: 'Cross-correlate network alerts, JA4 fingerprints, and process trees.',
          redteam: 'Continuous purple teaming keeps detections sharp against new tricks.',
          blueteam: 'Maintain crisp runbooks tied to canary and sensor alerts.',
          executive: 'Confident, resilient detection reducing real breach dwell time.',
        },
      },
    ],
    codeComparison: {
      title: 'Detection Quality: Naive Literal vs. Normalized Protocol Rule',
      language: 'text',
      vulnerableLabel: 'Brittle Raw String Match',
      vulnerableSnippet: `alert tcp any any -> any 80 (msg:"Traversal"; content:"../etc/passwd";)
# Bypassed by URL encoding (%2e%2e%2f) or split packets`,
      secureLabel: 'Normalized Modern Suricata Rule',
      secureSnippet: `alert http any any -> any any (msg:"Normalized Traversal";
  flow:established,to_server; http.uri; content:"../";
  threshold:type limit, track by_src, count 1, seconds 60;)`,
      explanation:
        'Matching on `flow:established` and normalized `http.uri` buffers forces stream reassembly and decoding before evaluation, stopping basic evasion.',
    },
    quiz: [
      {
        question: 'Why do internal honeypots generate far fewer false positives than regular firewall logs?',
        options: [
          'They block all electricity',
          'No legitimate employee or app has any real reason to interact with a decoy asset, so any touch is suspicious',
          'They turn off encryption completely',
          'They ignore network packets',
        ],
        correctIndex: 1,
        rationale:
          'Honeypots sit outside real workflows, making almost every connection attempt a sharp, high-confidence alert.',
      },
      {
        question: 'How do modern IDS engines defeat basic URL-encoding evasion tricks?',
        options: [
          'By disconnecting the internet completely',
          'By reassembling TCP streams and normalizing HTTP encodings before applying rules',
          'By trusting unverified IP headers',
          'By deleting firewall logs nightly',
        ],
        correctIndex: 1,
        rationale:
          'Protocol-aware normalization decodes encodings into canonical form before running signature checks.',
      },
    ],
  },
  {
    id: 'active-directory-kerberos',
    roleId: 'soc-analyst',
    order: 9,
    title: 'Active Directory & Kerberos Security (Kerberoasting)',
    subtitle:
      'Protect corporate identity directories by spotting abnormal Kerberos ticket requests, enforcing strong service passwords, and adopting gMSAs.',
    difficulty: 'Advanced',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Evaluate Active Directory security strictly within authorized engagements using approved read-only tools. Never extract or crack real service tickets outside written scope.',
    keyTerms: [
      {
        term: 'Kerberos TGS',
        definition:
          'Ticket-Granting Service ticket issued by the Domain Controller encrypted with the target service account’s secret key.',
      },
      {
        term: 'Kerberoasting',
        definition:
          'Requesting TGS tickets for accounts with Service Principal Names (SPNs) and attempting slow offline guessing against weak service passwords.',
      },
      {
        term: 'gMSA',
        definition:
          'Group Managed Service Account—Windows feature generating long, complex, automatically rotated passwords no human needs to remember.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Replacing weak shared service passwords with automatic unguessable vaults',
        explanation:
          'Inside large companies, Active Directory acts like the central passport office handing out temporary passes (Kerberos tickets) for email, printers, and databases. If a service account uses a short guessable password, someone could request a pass and quietly test guesses offline. Using automatic super-long rotating passwords stops that cold.',
        keyPoints: [
          'Service accounts often hold high power yet keep aging human-chosen passwords.',
          'Managed service accounts (gMSAs) use huge random passwords rotated automatically.',
          'Monitoring unusual bursts of ticket requests catches snooping early.',
        ],
        analogyOrExample:
          'Swapping a sticky-note shop lock code ("Summer2024!") for a bank-grade rotating vault code makes offline guessing hopeless.',
        actionChecklist: [
          'Migrate SPN service accounts to gMSAs whenever supported.',
          'Where gMSAs aren’t possible, enforce 25+ character unique random passwords.',
          'Disable weak legacy RC4 Kerberos encryption in favor of AES-256.',
        ],
      },
      technical: {
        headline: 'Event 4769 RC4 downgrade monitoring, AES enforcement, and gMSA adoption',
        explanation:
          'Any authenticated domain user may legitimately request a Kerberos TGS ticket (`Event ID 4769`) for an SPN-registered account. Classic Kerberoasting requests RC4-HMAC (`0x17`) encrypted tickets because RC4 cracks faster offline than AES (`0x12`). Defenders monitor Event 4769 bursts, alert on `TicketEncryptionType == 0x17`, migrate service accounts to gMSAs, and drop excessive admin group membership from SPN accounts.',
        keyPoints: [
          'Never place SPN-bearing service accounts inside Domain Admins unnecessarily.',
          'Enforce AES-128/256 Kerberos encryption cleanly across domain controllers.',
          'Deploy decoy honeypot SPN accounts for zero-noise Kerberoasting alerts.',
        ],
        analogyOrExample:
          'Seeing one standard laptop user request 25 RC4-encrypted TGS tickets across unrelated SPNs inside 30 seconds is a textbook alert.',
        actionChecklist: [
          'Audit all accounts carrying `servicePrincipalName` attributes quarterly.',
          'Configure SIEM rules alerting on Event 4769 with RC4 (`0x17`) encryption.',
          'Strip privileged group rights from legacy application service accounts.',
        ],
      },
      redteam: {
        headline: 'Auditing directory hygiene and weak SPN privileges inside scope',
        explanation:
          'During authorized internal AD assessments, testers map SPN exposure, privilege delegation paths, and legacy RC4 support—helping IT prioritize converting aging human-managed service passwords into gMSAs before real adversaries exploit them.',
        keyPoints: [
          'Never attempt offline cracking against unauthorized customer domains.',
          'Flag over-privileged service accounts sitting inside Domain Admins first.',
          'Verify honey-SPN canary alerts fire cleanly to the SOC.',
        ],
        analogyOrExample:
          'Showing three unused legacy SPN accounts still sitting in Domain Admins gives AD owners an immediate, zero-cost cleanup win.',
        actionChecklist: [
          'Verify written internal AD testing scope explicitly.',
          'Recommend concrete gMSA migration steps and AES enforcement policies.',
          'Validate Event 4769 alerting latency jointly with defenders.',
        ],
      },
      blueteam: {
        headline: 'Detecting Event 4769 bursts, disabling RC4, and deploying honey-SPNs',
        explanation:
          'Kerberoasting touches the Domain Controller right out in the open. Alert on abnormal Event 4769 fan-out, RC4 downgrade requests, and any ticket requested against a dedicated decoy SPN account. Combine with regular SPN privilege pruning.',
        keyPoints: [
          'Filter noisy legitimate service-account self-renewals carefully to keep alerts crisp.',
          'Check for `msDS-SupportedEncryptionTypes` missing AES flags.',
          'Watch related identity threats too: AS-REP Roasting (`4768` pre-auth disabled).',
        ],
        analogyOrExample:
          'A single request touching an unused decoy SPN generates a crisp, undeniable alert immediately.',
        actionChecklist: [
          'Enable Domain Controller auditing for Kerberos Ticket Operations (`4768`/`4769`).',
          'Audit and re-enable Kerberos pre-authentication on any account missing it.',
          'Track percentage of service accounts converted to gMSAs.',
        ],
      },
      executive: {
        headline: 'Safeguarding the master identity backbone behind corporate IT',
        explanation:
          'Active Directory underpins almost every employee login, file share, and server. Modernizing service passwords to automatic managed accounts and enforcing modern encryption removes a notoriously common path from one laptop phish to full corporate takeover.',
        keyPoints: [
          'Tiered identity administration keeps compromised laptops away from domain controllers.',
          'Automated gMSA passwords cut both breach risk and manual password-change outages.',
          'Include AD health assessments inside annual security audits.',
        ],
        analogyOrExample:
          'Protecting the central passport office protects every building across the campus at once.',
        actionChecklist: [
          'Sponsor tiered-admin separation for domain controller access.',
          'Approve quarterly AD hygiene checks tracking legacy encryption & SPN privileges.',
          'Fund modern IAM federation for newer cloud applications.',
        ],
      },
    },
    scenes: [
      {
        id: 'krb-1',
        index: 0,
        title: 'Domain User Queries SPNs',
        durationSec: 13,
        diagramStage: 0,
        visualCaption: 'Normal LDAP lookup lists registered corporate service accounts.',
        nodeLabels: ['Domain User', 'LDAP Directory', 'SPN List', 'Target Service'],
        statusLabel: 'SPN Lookup',
        statusTone: 'nominal',
        narration:
          'Every Kerberos user legitimately checks directory records to locate services like SQL servers or intranets registered with Service Principal Names.',
        perspectiveNotes: {
          beginner: 'Checking the office directory for where the printer and mail services live.',
          technical: 'Authenticated LDAP queries enumerate `servicePrincipalName` attributes.',
          redteam: 'Audit which SPN accounts sit unnecessarily inside privileged groups.',
          blueteam: 'Prune stale unused SPNs from legacy retired apps regularly.',
          executive: 'Good directory hygiene shrinks high-value targets immediately.',
        },
      },
      {
        id: 'krb-2',
        index: 1,
        title: 'TGS Ticket Requested',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'DC issues Event 4769 ticket encrypted using the service account key.',
        nodeLabels: ['User Request', 'Domain Ctrl', 'TGS Issued', 'Event 4769'],
        statusLabel: 'Ticket Issued',
        statusTone: 'warning',
        narration:
          'The Domain Controller issues a Kerberos service ticket encrypted using that service account’s password hash—and records Event 4769.',
        perspectiveNotes: {
          beginner: 'The passport office hands over a sealed ticket locked with that service’s password.',
          technical: 'Watch bursts requesting legacy RC4-HMAC (`0x17`) encryption.',
          redteam: 'Never crack real corporate service tickets outside written scope.',
          blueteam: 'Alert on abnormal SPN ticket fan-out or RC4 downgrade requests.',
          executive: 'Weak legacy service passwords expose the core directory backbone.',
        },
      },
      {
        id: 'krb-3',
        index: 2,
        title: 'Weak Password Risk vs. Honey-SPN',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Short passwords invite offline guessing; decoy SPNs sound alarms instantly.',
        nodeLabels: ['Weak Secret', 'RC4 Risk', 'Decoy SPN', 'SOC Alert'],
        statusLabel: 'Alert Triggered',
        statusTone: 'critical',
        narration:
          'Human-chosen passwords risk offline guessing attacks—while a single decoy honeypot SPN immediately catches unauthorized ticket harvesting.',
        perspectiveNotes: {
          beginner: 'Short simple lock codes crack fast; a fake door rings the bell right away.',
          technical: 'RC4 lacks AES iteration defense; honey-SPNs yield near-zero noise.',
          redteam: 'Highlight high-privilege SPNs needing fastest remediation.',
          blueteam: 'Investigate any Event 4769 touching a decoy SPN immediately.',
          executive: 'Turns sneaky silent activity into clear actionable alerts.',
        },
      },
      {
        id: 'krb-4',
        index: 3,
        title: 'AES-256 & gMSA Migration',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Long auto-rotated gMSA keys and AES-256 defeat offline guessing.',
        nodeLabels: ['Drop RC4', 'Enable AES', 'gMSA Account', 'Auto Rotate'],
        statusLabel: 'Hardening AD',
        statusTone: 'warning',
        narration:
          'Converting service accounts to Group Managed Service Accounts replaces weak human passwords with massive, randomly rotated keys backed by AES-256.',
        perspectiveNotes: {
          beginner: 'Automatic bank-grade combinations nobody ever has to write down.',
          technical: 'Configure 120-character gMSA secrets rotated smoothly every 30 days.',
          redteam: 'Verify RC4 downgrade requests are rejected after migration.',
          blueteam: 'Track conversion percentage quarterly across every domain.',
          executive: 'Reduces outages too—no more forgotten manual password expirations.',
        },
      },
      {
        id: 'krb-5',
        index: 4,
        title: 'Tiered Privileged Isolation',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'No unnecessary admin rights on SPNs; continuous 4769 alerting active.',
        nodeLabels: ['Least Priv', 'Tier-0 Guard', 'AES + gMSA', 'Protected'],
        statusLabel: 'AD Hardened',
        statusTone: 'protected',
        narration:
          'Combining gMSAs, AES-256 enforcement, tiered admin separation, and Event 4769 monitoring locks down corporate identity decisively.',
        perspectiveNotes: {
          beginner: 'Modern unguessable locks plus tight room separation protect everyone.',
          technical: 'Audit `4768` pre-auth settings alongside `4769` RC4 telemetry.',
          redteam: 'Retests confirm clean modern Kerberos posture.',
          blueteam: 'Continuous low-noise alerting watches the identity crown jewels.',
          executive: 'Resilient identity foundation supporting safe enterprise growth.',
        },
      },
    ],
    codeComparison: {
      title: 'Service Account Hardening: Weak Static vs. gMSA + AES Detection',
      language: 'yaml',
      vulnerableLabel: 'Weak Legacy Service Account',
      vulnerableSnippet: `account: svc_billing
password: human_chosen_static_password
encryption: RC4_HMAC (0x17) allowed
groups: [Domain Admins]  # Over-privileged`,
      secureLabel: 'Hardened gMSA + SIEM Alert',
      secureSnippet: `account: gMSA_billing$   # 120-char auto-rotated password
encryption: AES256_CTS_HMAC_SHA1_96 only
groups: [BillingDBReadOnly]
siem_alert: EventID == 4769 AND TicketEncryptionType == "0x17"`,
      explanation:
        'Removing unnecessary admin rights, adopting auto-rotated gMSAs, and alerting on RC4 downgrades shuts down Kerberoasting cleanly.',
    },
    quiz: [
      {
        question: 'Why do Group Managed Service Accounts (gMSAs) neutralize Kerberoasting?',
        options: [
          'They disable all corporate email',
          'They automatically manage and rotate extremely long random passwords impervious to offline guessing',
          'They turn off Kerberos encryption completely',
          'They grant every user Domain Admin rights',
        ],
        correctIndex: 1,
        rationale:
          'Because gMSAs generate massive randomized secrets and rotate them automatically, offline ticket cracking becomes infeasible.',
      },
      {
        question: 'Which Windows Event ID should SOC teams monitor for suspicious Kerberos service-ticket requests?',
        options: ['Event ID 4769', 'Event ID 1000 (app crash)', 'Event ID 6005 (startup)', 'Event ID 12'],
        correctIndex: 0,
        rationale:
          'Event ID 4769 logs every Kerberos TGS request, including the encryption type (`0x17` RC4 vs. AES), making anomalies clearly detectable.',
      },
    ],
  },

  // ===================== NETWORK SECURITY ENGINEER (+2) =====================
  {
    id: 'packet-sniffing-protocol-hygiene',
    roleId: 'network-engineer',
    order: 7,
    title: 'Packet Sniffing & Protocol Hygiene',
    subtitle:
      'See what travels exposed over cleartext protocols—and eliminate accidental leaks by replacing HTTP, Telnet, and FTP everywhere.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Capture and inspect network packets strictly on interfaces and networks where you have explicit authorization. Store pcap files securely.',
    keyTerms: [
      {
        term: 'Cleartext Protocol',
        definition:
          'Legacy protocol transmitting credentials or data unencrypted (HTTP, Telnet, FTP, SNMPv1/v2c, unencrypted SMTP/LDAP).',
      },
      {
        term: 'Promiscuous Mode',
        definition:
          'Network card mode passing all observed frames on a segment to the analyzer instead of filtering strictly to its own MAC.',
      },
      {
        term: 'Capture Filter (BPF)',
        definition:
          'Berkeley Packet Filter syntax limiting captured traffic up front (e.g., `port 443 and host 10.0.0.5`) to keep pcaps small and clean.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Sending postcards anyone can read versus sealed envelopes',
        explanation:
          'Older internet tools like Telnet, FTP, and plain HTTP send passwords and messages like open postcards—anyone handling mail along the route reads every word easily. Switching to encrypted tunnels (SSH, SFTP, HTTPS) seals every postcard inside an unbreakable envelope.',
        keyPoints: [
          'Sniffing simply reads traffic passing across a wire—encryption renders it unreadable.',
          'Replace HTTP→HTTPS, Telnet→SSH, FTP→SFTP, and SNMPv2c→SNMPv3.',
          'Network engineers also use sniffing legally to debug slow apps and broken drops.',
        ],
        analogyOrExample:
          'You wouldn’t mail a bank PIN on an open postcard; cleartext logins act identically on shared networks.',
        actionChecklist: [
          'Audit internal networks to retire Telnet, plain FTP, and unencrypted admin HTTP.',
          'Enforce TLS/HTTPS on internal APIs too—not only public customer sites.',
          'Protect diagnostic pcap files with tight access limits and fast deletion.',
        ],
      },
      technical: {
        headline: 'BPF capture filters, Wireshark display analysis, and TLS-everywhere migration',
        explanation:
          'On modern switched networks, hosts normally see only their own unicast plus broadcast traffic unless positioned on a SPAN/tap port or affected by Layer-2 redirection. Engineers use `tcpdump` BPF filters for low-overhead captures and Wireshark display filters to verify TLS negotiation, retransmissions, DNS anomalies, and accidental cleartext credential leakage.',
        keyPoints: [
          'Capture filters (`tcpdump`) reduce disk I/O; display filters (`Wireshark`) refine view.',
          'Use `ssh` / `sftp` / `HTTPS` / `LDAPS` / `SMBv3 encryption` uniformly.',
          'Disable legacy insecure ciphers and check certificate validation rigorously.',
        ],
        analogyOrExample:
          'Opening an internal app capture in Wireshark and filtering `http.request.method == "POST"` immediately shows whether passwords cross in plain ASCII.',
        actionChecklist: [
          'Run periodic authorized internal scans flagging open ports 21, 23, and 80 admin UIs.',
          'Verify all database client links enforce TLS (`sslmode=require`/`verify-full`).',
          'Restrict switch SPAN/mirror ports strictly to authorized monitoring collectors.',
        ],
      },
      redteam: {
        headline: 'Verifying transport encryption integrity on internal & mobile segments',
        explanation:
          'Authorized assessments verify claims of "everything is encrypted." Testers inspect lab captures for overlooked internal health endpoints, legacy printer admin pages, IoT telemetry, or unencrypted database queries carrying sensitive credentials.',
        keyPoints: [
          'Even mature companies often discover one forgotten legacy Telnet switch or FTP job.',
          'Verify API keys never sneak into plain query strings logged by intermediate proxies.',
          'Delete temporary lab pcaps securely right after writing findings.',
        ],
        analogyOrExample:
          'Spotting plaintext database logins from a staging microservice immediately makes the case for enforced mTLS/SSL.',
        actionChecklist: [
          'Capture strictly inside authorized test segments and never keep real PII.',
          'Inspect internal service-to-service traffic too, not just edge HTTPS.',
          'Recommend concrete modern protocol replacements for each cleartext finding.',
        ],
      },
      blueteam: {
        headline: 'Authorized network visibility plus zero cleartext policy',
        explanation:
          'Defenders rely on authorized passive taps (Zeek/Suricata) to diagnose incidents rapidly while steadily eliminating cleartext protocols so any local snooper reads nothing usable. Lock down packet-capture privileges strictly to authorized engineering roles.',
        keyPoints: [
          'Alert when unexpected Telnet (23) or plain FTP (21) traffic appears internally.',
          'Store diagnostic pcaps encrypted with short automatic expiration.',
          'Restrict `CAP_NET_RAW` and SPAN access via strict least privilege.',
        ],
        analogyOrExample:
          'Watching internal DNS/firewall logs for port 23 catches forgotten legacy switches right away.',
        actionChecklist: [
          'Block outbound port 21/23 across standard user and server VLANs.',
          'Monitor passive telemetry flagging plain HTTP logins on internal domains.',
          'Rotate any password ever discovered traversing an unencrypted link.',
        ],
      },
      executive: {
        headline: 'Retiring outdated plaintext tools systematically across IT',
        explanation:
          'Encrypting both external and internal traffic protects customer privacy, satisfies modern compliance mandates (PCI DSS, HIPAA, SOC 2), and eliminates simple eavesdropping risks across offices, clouds, and vendor links.',
        keyPoints: [
          'Modern encryption carries negligible CPU cost on contemporary hardware.',
          'Retiring FTP and Telnet removes easy audit failures cleanly.',
          'Require encrypted-in-transit defaults in every vendor and engineering contract.',
        ],
        analogyOrExample:
          'Switching every branch from postcards to sealed couriers removes an easy leak across the entire business.',
        actionChecklist: [
          'Approve phasing out legacy FTP/Telnet/HTTP admin interfaces.',
          'Include internal TLS encryption inside cloud architecture standards.',
          'Verify encrypted transport in annual compliance attestations.',
        ],
      },
    },
    scenes: [
      {
        id: 'snf-1',
        index: 0,
        title: 'Cleartext Postcard Traffic',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Legacy HTTP/Telnet/FTP sends passwords in readable plain ASCII.',
        nodeLabels: ['Client', 'Telnet / HTTP', 'Wire Tap', 'Plain Password'],
        statusLabel: 'Exposed Text',
        statusTone: 'critical',
        narration:
          'Unencrypted legacy protocols transmit usernames, passwords, and files in plain readable text—like sending sensitive mail on open postcards.',
        perspectiveNotes: {
          beginner: 'Anyone glancing along the route can read every word written.',
          technical: 'Ports 21 (FTP), 23 (Telnet), and 80 (HTTP) lack transport confidentiality.',
          redteam: 'Flag any forgotten legacy plaintext protocol during authorized checks.',
          blueteam: 'Alert immediately on internal port 21 or 23 usage.',
          executive: 'Easy audit finding with a straightforward modern upgrade path.',
        },
      },
      {
        id: 'snf-2',
        index: 1,
        title: 'Authorized Capture & Filter',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Engineers apply BPF capture filters on authorized SPAN/lab interfaces.',
        nodeLabels: ['SPAN / Lab', 'BPF Filter', 'tcpdump', 'Saved Pcap'],
        statusLabel: 'Filtering Flow',
        statusTone: 'nominal',
        narration:
          'Network engineers capture bounded slices of traffic using BPF filters inside authorized labs or SPAN ports to diagnose problems cleanly.',
        perspectiveNotes: {
          beginner: 'Record only the exact lane you need to inspect safely.',
          technical: 'Use `-c` packet limits and targeted BPF expressions (`port 53`).',
          redteam: 'Delete diagnostic captures cleanly after finishing reports.',
          blueteam: 'Keep SPAN access tightly controlled and pcaps encrypted.',
          executive: 'Essential diagnostic skill keeping networks reliable.',
        },
      },
      {
        id: 'snf-3',
        index: 2,
        title: 'Wireshark Display Inspection',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Display filters isolate handshake states, errors, and leaked headers.',
        nodeLabels: ['Wireshark', 'Display Filter', 'Follow Stream', 'Root Cause'],
        statusLabel: 'Analyzing Frame',
        statusTone: 'warning',
        narration:
          'Inside Wireshark, display filters isolate DNS lookups, TLS handshakes, and TCP resets—revealing latency bugs or accidental plaintext posts instantly.',
        perspectiveNotes: {
          beginner: 'Slow-motion replay lets engineers pinpoint what went wrong.',
          technical: 'Filters like `tls.handshake.type == 1` verify protocol versions fast.',
          redteam: 'Verify internal health and API links never downgrade to HTTP.',
          blueteam: 'Confirm zero cleartext credentials traverse corporate segments.',
          executive: 'Faster root-cause resolution cuts downtime during outages.',
        },
      },
      {
        id: 'snf-4',
        index: 3,
        title: 'Migrate to Encrypted Protocols',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Replace FTP→SFTP, Telnet→SSH, HTTP→HTTPS, SNMPv2c→SNMPv3.',
        nodeLabels: ['SSH / SFTP', 'HTTPS TLS 1.3', 'SNMPv3', 'LDAPS'],
        statusLabel: 'Upgrading Stack',
        statusTone: 'warning',
        narration:
          'Replacing every legacy cleartext service with its encrypted counterpart seals credentials and payloads safely across every hop.',
        perspectiveNotes: {
          beginner: 'Swap every open postcard for a locked courier envelope.',
          technical: 'Enable DB `sslmode=verify-full` and mTLS for internal APIs.',
          redteam: 'Retests confirm packets now reveal zero readable secrets.',
          blueteam: 'Block retired ports 21/23 directly at internal firewalls.',
          executive: 'Closes easy compliance gaps across cloud and office alike.',
        },
      },
      {
        id: 'snf-5',
        index: 4,
        title: 'Sealed Wire Hygiene',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Even captured traffic reveals only unreadable ciphertext.',
        nodeLabels: ['Client', 'Encrypted Hop', 'Sniffer Sees 0', 'Protected'],
        statusLabel: 'Confidential',
        statusTone: 'protected',
        narration:
          'With encrypted protocols enforced end to end, even anyone observing the wire sees nothing but unreadable ciphertext.',
        perspectiveNotes: {
          beginner: 'Private envelopes keep sensitive data unreadable everywhere.',
          technical: 'Forward-secret AEAD suites protect both live and recorded traffic.',
          redteam: 'Clean captures confirm zero accidental credential exposure.',
          blueteam: 'Rely on endpoint telemetry + Zeek metadata for defense.',
          executive: 'Strong privacy posture across offices, remote staff, and cloud.',
        },
      },
    ],
    codeComparison: {
      title: 'Protocol Upgrade: Cleartext Legacy vs. Encrypted Modern Equivalent',
      language: 'text',
      vulnerableLabel: 'Deprecated Cleartext Services',
      vulnerableSnippet: `Telnet  (23/tcp)  -> plaintext login & commands
FTP     (21/tcp)  -> plaintext credentials & files
HTTP    (80/tcp)  -> unencrypted web sessions`,
      secureLabel: 'Encrypted Modern Replacements',
      secureSnippet: `SSH     (22/tcp)  -> key-based encrypted remote shell
SFTP    (22/tcp)  -> encrypted file transfer over SSH
HTTPS   (443/tcp) -> TLS 1.3 + HSTS web transport`,
      explanation:
        'Retiring plaintext protocols eliminates credential eavesdropping across office LANs, Wi-Fi, and upstream backbone links.',
    },
    quiz: [
      {
        question: 'What is the difference between a capture filter (BPF) and a Wireshark display filter?',
        options: [
          'They do the exact same thing',
          'A capture filter limits what packets get saved up front; a display filter narrows what you view inside already-captured data',
          'Display filters encrypt traffic automatically',
          'Capture filters only work on HTTPS',
        ],
        correctIndex: 1,
        rationale:
          'BPF capture filters keep recordings lean during capture, while Wireshark display filters let analysts inspect subsets interactively afterward.',
      },
      {
        question: 'Which encrypted protocol cleanly replaces legacy Telnet for remote administration?',
        options: ['FTP', 'SSH', 'HTTP', 'SNMPv1'],
        correctIndex: 1,
        rationale:
          'SSH encrypts the entire remote shell session and supports strong public-key authentication instead of plaintext Telnet logins.',
      },
    ],
  },
  {
    id: 'wireless-wpa3-rogue-ap',
    roleId: 'network-engineer',
    order: 8,
    title: 'Wireless Network Security (WPA3 & Rogue APs)',
    subtitle:
      'Harden office Wi-Fi using WPA3-Enterprise, certificate validation, rogue access-point detection, and isolated guest SSIDs.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Test wireless security strictly on access points and lab SSIDs you own or hold explicit written permission to assess. Never deauthenticate real users.',
    keyTerms: [
      {
        term: 'WPA3-Enterprise (802.1X)',
        definition:
          'Modern corporate Wi-Fi standard authenticating every user/device individually with TLS certificates instead of one shared password.',
      },
      {
        term: 'Evil Twin / Rogue AP',
        definition:
          'Unauthorized Wi-Fi access point copying a trusted corporate network name to trick nearby devices into connecting.',
      },
      {
        term: 'Protected Management Frames',
        definition:
          '802.11w safeguard cryptographically protecting Wi-Fi management frames against forged disconnect spoofing.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Giving every employee their own Wi-Fi key instead of writing one on a whiteboard',
        explanation:
          'Writing one shared office Wi-Fi password on a break-room whiteboard means every former visitor still knows it. Corporate Wi-Fi fixes this by giving every laptop its own certificate-verified pass—and warning devices not to connect to lookalike fake Wi-Fi hotspots.',
        keyPoints: [
          'Shared passwords fail to scale—one departing staffer forces resetting every device.',
          'Lookalike "Evil Twin" Wi-Fi names trick laptops unless certificates are checked.',
          'Guest Wi-Fi should always sit completely walled off from corporate systems.',
        ],
        analogyOrExample:
          'Replacing a single shared building code with individual keycards lets you cancel just one card anytime.',
        actionChecklist: [
          'Migrate corporate SSIDs off shared passwords to WPA2/WPA3-Enterprise (802.1X).',
          'Enable Protected Management Frames (PMF / 802.11w) on modern APs.',
          'Isolate guest and IoT Wi-Fi strictly onto internet-only VLANs.',
        ],
      },
      technical: {
        headline: 'EAP-TLS mutual auth, PMF/802.11w, SAE handshake, and WIDS monitoring',
        explanation:
          'WPA3-Personal replaces PSK with SAE (defeating offline dictionary captures), while WPA3-Enterprise pairs EAP-TLS client certificates with RADIUS validation and mandatory server-certificate pinning on endpoints (blocking evil-twin credential leaks). Enable 802.11w Protected Management Frames to defeat spoofed deauth frames, and run WIDS alerts for unauthorized BSSIDs.',
        keyPoints: [
          'Always configure managed laptops to validate the exact RADIUS server certificate name.',
          'Disable legacy WEP, TKIP, and WPS completely across every radio.',
          'Use client isolation + captive bandwidth limits on visitor SSIDs.',
        ],
        analogyOrExample:
          'Without RADIUS certificate validation pinned via MDM, a rogue AP broadcasting the same SSID can still intercept legacy EAP credentials.',
        actionChecklist: [
          'Deploy EAP-TLS device certificates and pin RADIUS FQDN via MDM profiles.',
          'Enforce PMF (`802.11w`) and disable WEP/TKIP/WPS across controllers.',
          'Scan office spectrum periodically via WIDS to catch unauthorized plug-in APs.',
        ],
      },
      redteam: {
        headline: 'Assessing wireless authentication pinning and VLAN separation safely',
        explanation:
          'Authorized wireless assessments verify whether corporate laptops enforce certificate validation, confirm guest Wi-Fi cannot reach internal subnets, and check physical RF coverage bleeding heavily into parking lots or lobbies.',
        keyPoints: [
          'Never emit disruptive deauthentication floods against live corporate users.',
          'Test guest-to-corporate VLAN isolation from authorized client devices.',
          'Document weak shared PSKs or unpinned EAP-PEAP profiles clearly.',
        ],
        analogyOrExample:
          'Checking whether a test guest laptop can ping internal printers immediately catches missing VLAN ACLs.',
        actionChecklist: [
          'Operate strictly inside authorized onsite wireless testing windows.',
          'Never harvest real employee Wi-Fi credentials.',
          'Include MDM certificate-pinning profiles in remediation guidance.',
        ],
      },
      blueteam: {
        headline: 'Rogue AP detection, client isolation, and seamless certificate revocation',
        explanation:
          'Modern wireless controllers include built-in WIDS monitoring that flags unauthorized access points plugged into Ethernet jacks or impersonating corporate SSIDs nearby. When a laptop goes missing, revoking its certificate kicks it off Wi-Fi globally in seconds.',
        keyPoints: [
          'Alert on any foreign BSSID broadcasting your corporate SSID name.',
          'Combine rogue-AP alerts with switch port-security to locate plugged-in gear.',
          'Rotate any remaining legacy shared IoT/printer Wi-Fi keys cleanly.',
        ],
        analogyOrExample:
          'Revoking a single lost laptop certificate keeps every other employee online with zero disruption.',
        actionChecklist: [
          'Forward wireless controller WIDS rogue alerts straight to SIEM.',
          'Disable unused Ethernet ports in lobbies to block plug-in rogue APs.',
          'Review guest-network firewall ACLs semi-annually.',
        ],
      },
      executive: {
        headline: 'Securing hybrid office Wi-Fi effortlessly for staff and guests',
        explanation:
          'Good Wi-Fi should feel effortless for employees while staying rock-solid against eavesdropping and unauthorized guests. Certificate-based enterprise Wi-Fi ends awkward whiteboard password resets and delivers seamless offboarding whenever staff leave.',
        keyPoints: [
          'No more manually changing shared passwords across hundreds of devices.',
          'Clean guest separation keeps customer visits safe and compliant.',
          'Modern WPA3-ready hardware protects offices well into the next refresh cycle.',
        ],
        analogyOrExample:
          'Individual badges make every busy office floor secure without slowing daily teamwork.',
        actionChecklist: [
          'Include WPA3-Enterprise + PMF requirements in office network refresh specs.',
          'Verify separate guest and IoT networks across all branch offices.',
          'Eliminate shared corporate Wi-Fi passwords on primary staff SSIDs.',
        ],
      },
    },
    scenes: [
      {
        id: 'wif-1',
        index: 0,
        title: 'Legacy Shared-Password Risk',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'One shared WPA2-PSK whiteboard password spreads across ex-staff & guests.',
        nodeLabels: ['Shared PSK', 'Whiteboard', 'Offline Risk', 'Hard Reset'],
        statusLabel: 'Shared Secret',
        statusTone: 'warning',
        narration:
          'Sharing one static Wi-Fi password across an office makes offboarding painful and leaves weak passwords vulnerable to offline guessing.',
        perspectiveNotes: {
          beginner: 'Writing one door code on a wall means anyone who visited remembers it.',
          technical: 'PSK handshakes allow offline dictionary tests when passwords are weak.',
          redteam: 'Identify legacy corporate SSIDs still running shared PSKs.',
          blueteam: 'Separate IoT gear onto dedicated restricted VLANs.',
          executive: 'Eliminates disruptive company-wide password change days.',
        },
      },
      {
        id: 'wif-2',
        index: 1,
        title: 'Rogue Evil-Twin Alert',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Unauthorized AP broadcasts a lookalike SSID name nearby.',
        nodeLabels: ['Fake SSID', 'WIDS Radio', 'Rogue Match', 'Alert Sent'],
        statusLabel: 'Rogue AP Found',
        statusTone: 'critical',
        narration:
          'An unauthorized Evil-Twin hotspot mimics your company Wi-Fi name hoping nearby laptops auto-connect—unless WIDS and certificate pinning stop it.',
        perspectiveNotes: {
          beginner: 'A lookalike café sign tries waving passersby into the wrong room.',
          technical: 'Unpinned EAP-PEAP trusts rogue RADIUS servers; WIDS spots foreign BSSIDs.',
          redteam: 'Never send live deauth frames against real employee sessions.',
          blueteam: 'Correlate rogue AP sightings with switch port inventories.',
          executive: 'Protects traveling and office staff from fake Wi-Fi lures.',
        },
      },
      {
        id: 'wif-3',
        index: 2,
        title: 'WPA3-Enterprise EAP-TLS',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Laptop verifies RADIUS cert and authenticates with its unique certificate.',
        nodeLabels: ['Managed Laptop', 'Check Cert', 'RADIUS Auth', 'Unique Key'],
        statusLabel: 'Mutual Verified',
        statusTone: 'nominal',
        narration:
          'With WPA3-Enterprise EAP-TLS, every laptop checks the network’s genuine certificate and proves its own identity—defeating fake hotspots outright.',
        perspectiveNotes: {
          beginner: 'Both the laptop and office check each other’s official passport first.',
          technical: 'Pin RADIUS FQDN + root CA via MDM; enforce 802.11w PMF.',
          redteam: 'Confirm laptops refuse untrusted lab rogue hotspots cleanly.',
          blueteam: 'Revoke a single missing device certificate instantly.',
          executive: 'Effortless onboarding and instant offboarding across branches.',
        },
      },
      {
        id: 'wif-4',
        index: 3,
        title: 'Guest & IoT VLAN Isolation',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Visitors and smart TVs sit on isolated internet-only segments.',
        nodeLabels: ['Guest SSID', 'Client Isolate', 'Internet Only', 'LAN Blocked'],
        statusLabel: 'Segmented',
        statusTone: 'nominal',
        narration:
          'Visitor phones and office IoT gadgets connect strictly to isolated guest VLANs with client isolation—unable to see corporate laptops or servers.',
        perspectiveNotes: {
          beginner: 'Guests use the waiting room Wi-Fi, completely separate from private offices.',
          technical: 'Block RFC 1918 internal destinations and peer-to-peer L2 frames.',
          redteam: 'Verify guest devices cannot reach internal printers or admin UIs.',
          blueteam: 'Audit ACL rules across branch controllers regularly.',
          executive: 'Keeps visitor convenience completely decoupled from business risk.',
        },
      },
      {
        id: 'wif-5',
        index: 4,
        title: 'Monitored Resilient Airwaves',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'PMF active, legacy modes off, continuous rogue detection online.',
        nodeLabels: ['PMF 802.11w', 'No WEP/WPS', 'WIDS Active', 'Protected'],
        statusLabel: 'Wi-Fi Secure',
        statusTone: 'protected',
        narration:
          'With Protected Management Frames active, legacy WPS disabled, and WIDS watching continuously, corporate airwaves stay fast and dependable.',
        perspectiveNotes: {
          beginner: 'Individual keys, fake-hotspot checks, and tidy guest lanes keep Wi-Fi safe.',
          technical: 'Disable 802.11 legacy ciphers and verify controller firmware updates.',
          redteam: 'Re-tests confirm clean WPA3 posture across floors.',
          blueteam: 'Maintain crisp WIDS escalation workflows.',
          executive: 'Modern wireless standard ready for years of office growth.',
        },
      },
    ],
    codeComparison: {
      title: 'Corporate Wi-Fi Profile: Risky Shared PSK vs. Hardened WPA3-Enterprise',
      language: 'yaml',
      vulnerableLabel: 'Weak Shared Staff SSID',
      vulnerableSnippet: `ssid: CorpWifi
security: WPA2-PSK (shared password on whiteboard)
wps: enabled
pmf_80211w: disabled
guest_isolation: false`,
      secureLabel: 'Hardened Enterprise Wireless Standard',
      secureSnippet: `ssid: CorpWifi
security: WPA3-Enterprise (EAP-TLS device certs, RADIUS cert pinned)
wps: disabled
pmf_80211w: required
guest_ssid: isolated VLAN (internet-only + client isolation)`,
      explanation:
        'Moving staff to certificate-based WPA3-Enterprise with PMF and strict guest isolation eliminates shared-password risks and evil-twin spoofing.',
    },
    quiz: [
      {
        question: 'Why must managed laptops validate the RADIUS server certificate in Enterprise Wi-Fi?',
        options: [
          'To make YouTube videos load faster',
          'To prevent laptops from trusting a lookalike rogue "Evil Twin" access point broadcasting the same SSID name',
          'To turn off encryption completely',
          'To share passwords with guests automatically',
        ],
        correctIndex: 1,
        rationale:
          'Server-certificate pinning ensures devices authenticate only with the genuine corporate RADIUS server, blocking rogue AP interception.',
      },
      {
        question: 'What does 802.11w Protected Management Frames (PMF) defend against?',
        options: [
          'Outdated browser plugins',
          'Spoofed Wi-Fi management frames such as forged disconnect/deauthentication attacks',
          'SQL injection in databases',
          'Forgotten email passwords',
        ],
        correctIndex: 1,
        rationale:
          'PMF authenticates and protects critical Wi-Fi management frames against simple unauthenticated spoofing.',
      },
    ],
  },

  // ===================== CLOUD & APPSEC ARCHITECT (+2) =====================
  {
    id: 'cryptography-hashing-pki',
    roleId: 'cloud-appsec',
    order: 7,
    title: 'Cryptography, Hashing & PKI Fundamentals',
    subtitle:
      'Pick the right tool—symmetric encryption, asymmetric keys, hashing, or digital signatures—for confidentiality, integrity, and trust.',
    difficulty: 'Foundational',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Always use peer-reviewed, standard cryptographic libraries—never invent custom encryption algorithms or store private keys inside source repositories.',
    keyTerms: [
      {
        term: 'Encryption vs. Hashing',
        definition:
          'Encryption is reversible with a key (confidentiality); Hashing is one-way producing a fixed fingerprint (integrity/password checks).',
      },
      {
        term: 'Symmetric vs. Asymmetric',
        definition:
          'Symmetric (AES-GCM) uses one fast shared secret; Asymmetric (RSA/ECDSA/Ed25519) uses a public/private key pair for exchange & signatures.',
      },
      {
        term: 'PKI',
        definition:
          'Public Key Infrastructure—system of Certificate Authorities, certificates, and revocation checks establishing digital identity trust.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Four simple tools—locked box, padlock, wax seal, and thumbprint',
        explanation:
          'People mix up crypto words constantly, yet the tools are intuitive: symmetric encryption is a fast locked box (same key locks and opens); asymmetric uses a public padlock anyone can snap shut that only your private key opens; hashing is an un-reversible thumbprint detecting edits; signatures are a tamper-proof wax seal.',
        keyPoints: [
          'Encoding (Base64) is NOT encryption—anyone reverses it in one click.',
          'Never encrypt passwords when you should hash them one-way instead.',
          'Use battle-tested standard libraries; never roll your own crypto math.',
        ],
        analogyOrExample:
          'You check a file download’s SHA-256 fingerprint to confirm nobody swapped the installer—not to hide its contents.',
        actionChecklist: [
          'Use AES-256-GCM or ChaCha20-Poly1305 for encrypting data at rest/transit.',
          'Use Argon2id or bcrypt for password storage—never SHA-256 alone.',
          'Use Ed25519 or ECDSA for digital signatures and SHA-256/3 for integrity.',
        ],
      },
      technical: {
        headline: 'AEAD authenticated encryption, IV/nonce uniqueness, and key lifecycle',
        explanation:
          'Modern symmetric encryption uses AEAD modes (AES-GCM, ChaCha20-Poly1305) providing confidentiality plus integrity authentication tags simultaneously—preventing padding-oracle and silent ciphertext flipping bugs. Nonce/IV reuse under the same key breaks GCM catastrophically; always generate fresh unique nonces via CSPRNG or deterministic counters and store keys in KMS/HSM.',
        keyPoints: [
          'Retire broken primitives: MD5, SHA-1, DES, 3DES, RC4, and AES-ECB.',
          'Envelope encryption encrypts data with a fast DEK, wrapped by a KMS-managed KEK.',
          'Automate key rotation and certificate expiry monitoring continuously.',
        ],
        analogyOrExample:
          'AES in ECB mode encrypts identical image blocks identically—leaking visual silhouettes despite "encryption" being enabled.',
        actionChecklist: [
          'Ban ECB mode, MD5, and SHA-1 in security linting rules.',
          'Enforce unique random nonces per encryption operation under AEAD.',
          'Use KMS envelope encryption so master keys never leave hardware.',
        ],
      },
      redteam: {
        headline: 'Spotting classic misuse: hardcoded keys, ECB, weak hashes, and Base64 myths',
        explanation:
          'Real breaches almost never crack AES math—they exploit implementation mistakes: hardcoded static keys/IVs, Base64 mistaken for security, missing integrity tags, unverified signatures, or legacy weak hashes in password tables.',
        keyPoints: [
          'Check code for `ECB`, `Math.random()` used for tokens, and static IV arrays.',
          'Verify signed software/JWTs actually check signatures before trusting payloads.',
          'Confirm private keys never ship inside mobile apps or container images.',
        ],
        analogyOrExample:
          'Discovering `Math.random()` generating password-reset links exposes predictable tokens far faster than attacking TLS.',
        actionChecklist: [
          'Audit crypto calls inside authorized source reviews for weak algorithms.',
          'Verify CSPRNG usage (`crypto.randomBytes`) for every security token.',
          'Document exact library-supported replacement snippets in findings.',
        ],
      },
      blueteam: {
        headline: 'Cryptographic inventory, certificate expiry alerts, and KMS governance',
        explanation:
          'Maintain a clear map of where encryption keys, KMS policies, and TLS certificates live so you can rotate swiftly during emergencies—and start preparing cryptographic agility inventories ahead of post-quantum standards.',
        keyPoints: [
          'Log KMS key-usage audits so unexpected bulk decryption raises alerts.',
          'Automate renewal checks for TLS, code-signing, and mTLS certificates.',
          'Ensure encrypted backups keep separate escrowed recovery keys.',
        ],
        analogyOrExample:
          'An inventory of every key and algorithm lets teams upgrade cleanly whenever a standard retires.',
        actionChecklist: [
          'Monitor certificate expiration windows automatically at 30/14/7 days.',
          'Track KMS permissions separately from data-storage bucket permissions.',
          'Alert on unexpected deletion or disabling of encryption keys.',
        ],
      },
      executive: {
        headline: 'Protecting data value with dependable, standard-based cryptography',
        explanation:
          'Strong cryptography keeps customer privacy intact even if a hard drive is lost or a cable intercepted. Standardizing on managed cloud KMS, modern TLS, and automatic rotation avoids brittle homegrown security that fails audits.',
        keyPoints: [
          'Separate key ownership from raw data storage for cleaner compliance.',
          'Avoid inventing proprietary encryption—always insist on vetted standards.',
          'Plan steady "crypto agility" upgrades as industry standards evolve.',
        ],
        analogyOrExample:
          'Standard bank-grade locks backed by insured vaults beat custom homemade padlocks every time.',
        actionChecklist: [
          'Confirm encryption at rest and in transit covers all sensitive data tiers.',
          'Require cloud KMS separation for customer data encryption keys.',
          'Review cryptographic readiness inside annual architecture planning.',
        ],
      },
    },
    scenes: [
      {
        id: 'cry-1',
        index: 0,
        title: 'Choose the Right Primitive',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Match confidentiality, integrity, passwords, and identity cleanly.',
        nodeLabels: ['AES-GCM', 'Argon2id', 'SHA-256', 'Ed25519'],
        statusLabel: 'Tool Selection',
        statusTone: 'nominal',
        narration:
          'Cryptography starts by picking the right job: AES-GCM hides data, Argon2id protects passwords, SHA-256 fingerprints integrity, and Ed25519 signs identity.',
        perspectiveNotes: {
          beginner: 'Use the locked box for secrets and the thumbprint for checking edits.',
          technical: 'Never confuse Base64 encoding or fast SHA-256 with password hashing.',
          redteam: 'Misused primitives outnumber broken math overwhelmingly.',
          blueteam: 'Ban retired MD5, SHA-1, RC4, and ECB mode in CI lint rules.',
          executive: 'Standard choices streamline audits and reduce rework.',
        },
      },
      {
        id: 'cry-2',
        index: 1,
        title: 'Symmetric AEAD Protection',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Unique nonce + AES-256-GCM produces ciphertext and tamper tag.',
        nodeLabels: ['Plaintext', 'Fresh Nonce', 'AES-GCM', 'Cipher + Tag'],
        statusLabel: 'Sealed Fast',
        statusTone: 'nominal',
        narration:
          'For bulk data, AEAD modes like AES-GCM encrypt rapidly with a fresh unique nonce and attach a tag catching even a single flipped bit.',
        perspectiveNotes: {
          beginner: 'A fast locked box with a built-in seal showing if anyone tampered.',
          technical: 'Never reuse a nonce/IV under the same AES-GCM key.',
          redteam: 'Flag static IV arrays or ECB mode immediately in reviews.',
          blueteam: 'Wrap data keys via KMS envelope encryption.',
          executive: 'Protects stored customer records rapidly at low compute cost.',
        },
      },
      {
        id: 'cry-3',
        index: 2,
        title: 'Asymmetric Keys & Signatures',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Private key signs digest; anyone verifies cleanly with public key.',
        nodeLabels: ['Private Sign', 'SHA Digest', 'Public Key', 'Verified'],
        statusLabel: 'Authentic',
        statusTone: 'warning',
        narration:
          'Public-key pairs solve trust across strangers: a private key signs software or certificates while anyone checks authenticity using the public key.',
        perspectiveNotes: {
          beginner: 'An official wax seal anyone can inspect, yet only the owner can stamp.',
          technical: 'Used inside TLS handshakes, SSH auth, code signing, and JWTs.',
          redteam: 'Always verify apps actually validate signature chains properly.',
          blueteam: 'Guard private signing keys tightly inside HSM/KMS vaults.',
          executive: 'Backs trusted digital updates and verified customer portals.',
        },
      },
      {
        id: 'cry-4',
        index: 3,
        title: 'PKI Certificate Chain',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Trusted Root CA anchors domain identity down to the leaf certificate.',
        nodeLabels: ['Root CA', 'Intermediate', 'Leaf Cert', 'Browser Trust'],
        statusLabel: 'Chain Valid',
        statusTone: 'nominal',
        narration:
          'PKI ties public keys to real names through Certificate Authority chains, letting browsers trust websites automatically without manual phone calls.',
        perspectiveNotes: {
          beginner: 'A trusted passport office vouches that the website really is who it claims.',
          technical: 'Check validity window, SAN match, revocation, and CT logs.',
          redteam: 'Spot expired certs, weak signatures, or disabled hostname checks.',
          blueteam: 'Automate ACME renewal alerts well ahead of expiry dates.',
          executive: 'Prevents scary browser outage warnings on customer sites.',
        },
      },
      {
        id: 'cry-5',
        index: 4,
        title: 'KMS Key Lifecycle Safe',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Managed KMS rotates keys cleanly while keeping secrets off repos.',
        nodeLabels: ['KMS Vault', 'Key Rotation', 'Audit Trail', 'Protected'],
        statusLabel: 'Lifecycle Set',
        statusTone: 'protected',
        narration:
          'Managing keys inside KMS with strict audits and clean rotation ensures strong cryptography stays trustworthy for years.',
        perspectiveNotes: {
          beginner: 'Storing keys carefully matters just as much as the lock itself.',
          technical: 'Separate key-admin IAM rights from everyday app decryption.',
          redteam: 'Confirm zero private keys hide inside Git or container builds.',
          blueteam: 'Alert on unexpected bulk KMS decrypt requests.',
          executive: 'Durable, auditable data protection ready for future standards.',
        },
      },
    ],
    codeComparison: {
      title: 'Encoding vs. Modern Authenticated Encryption (AES-256-GCM)',
      language: 'ts',
      vulnerableLabel: 'Common Mistake (Encoding ≠ Encryption)',
      vulnerableSnippet: `// Unsafe: Base64 hides nothing — anyone decodes it instantly
const "encrypted" = Buffer.from(secret).toString('base64');`,
      secureLabel: 'Proper AES-256-GCM With Fresh Random Nonce',
      secureSnippet: `// Safe: confidential + tamper-evident with fresh 12-byte IV
const iv = crypto.randomBytes(12);
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();`,
      explanation:
        'Base64 is reversible formatting, not security. AES-256-GCM with a fresh random IV and authentication tag protects both secrecy and integrity.',
    },
    quiz: [
      {
        question: 'Is Base64 encoding considered encryption?',
        options: [
          'Yes, it is military-grade encryption',
          'No; Base64 only reformats data into printable text and requires zero key to decode',
          'Yes, if run twice',
          'Only inside HTTPS URLs',
        ],
        correctIndex: 1,
        rationale:
          'Base64 provides zero confidentiality; anyone can reverse it immediately without any secret key.',
      },
      {
        question: 'Why must you never reuse the same nonce/IV with the same key in AES-GCM?',
        options: [
          'It doubles file size',
          'Nonce reuse severely compromises both confidentiality and integrity authentication guarantees',
          'It slows down DNS queries',
          'It disables HTTPS certificates',
        ],
        correctIndex: 1,
        rationale:
          'Each encryption under a given AES-GCM key must use a unique nonce generated safely via CSPRNG or a strict monotonic counter.',
      },
    ],
  },
  {
    id: 'web-server-hardening',
    roleId: 'cloud-appsec',
    order: 8,
    title: 'Web Server Hardening & Misconfiguration Audit',
    subtitle:
      'Eliminate exposed directory listings, default admin panels, missing security headers, and verbose debug errors before launch.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Audit web servers strictly on assets you own or hold explicit written authorization to review.',
    keyTerms: [
      {
        term: 'Security Headers',
        definition:
          'HTTP response headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Frame-Ancestors`) tightening browser guardrails.',
      },
      {
        term: 'Directory Listing',
        definition:
          'Server misconfiguration showing clickable file indexes of folders lacking a default page, exposing backups or configs.',
      },
      {
        term: 'Clickjacking',
        definition:
          'Tricking users into clicking hidden controls by framing a site transparently inside another page—blocked by `frame-ancestors`.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Locking the back-room door and taking sticky notes off the register',
        explanation:
          'Most website problems don’t need advanced tricks—they come from default settings left turned on: open debug pages, leftover `.bak` files, default admin passwords, or clickable folder lists. A crisp launch checklist closes dozens of easy mistakes in minutes.',
        keyPoints: [
          'Never leave debug modes or stack traces running on public sites.',
          'Add standard security response headers on every production server.',
          'Remove sample apps, test routes, and unused backup files before launch.',
        ],
        analogyOrExample:
          'Flipping off the "Store Open — Test Mode" switch before grand opening keeps strangers out of back-office menus.',
        actionChecklist: [
          'Disable directory indexing and hide detailed error stack traces.',
          'Set core headers: `HSTS`, `CSP`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`.',
          'Restrict `/admin` and `/metrics` endpoints strictly behind VPN or SSO.',
        ],
      },
      technical: {
        headline: 'Minimal attack surface, hardened Nginx/reverse-proxy headers, and dotfiles block',
        explanation:
          'Web servers commonly leak sensitive artifacts through `.git/`, `.env`, backup archives, `/server-status`, or unauthenticated `/metrics` routes. Harden reverse proxies with explicit dotfile denies, disabled `autoindex`, stripped `Server` version tokens, bounded body sizes, strict TLS 1.2/1.3, and canonical security response headers.',
        keyPoints: [
          'Explicitly block hidden dot-paths (`location ~ /\\.`) except `.well-known`.',
          'Apply `X-Content-Type-Options: nosniff` to prevent MIME-confusion script execution.',
          'Use `Content-Security-Policy: frame-ancestors \'none\'` to block clickjacking.',
        ],
        analogyOrExample:
          'Leaving a `.git/` folder served publicly lets visitors reconstruct application source code and configuration history rapidly.',
        actionChecklist: [
          'Deny dotfile paths (`.git`, `.env`) and backup extensions (`.bak`, `.sql`) at the proxy.',
          'Run unprivileged web worker processes with read-only document roots.',
          'Automate header and exposure checks in CI against staging.',
        ],
      },
      redteam: {
        headline: 'Rapidly catching low-hanging misconfigurations on scoped web targets',
        explanation:
          'Authorized baseline checks inspect headers, error pages, exposed status routes, default creds, and leftover files. Flagging an exposed `.git` directory or open debug console immediately delivers sharp high-ROI remediation.',
        keyPoints: [
          'Check staging and QA subdomains—they frequently run with debug mode enabled.',
          'Verify unused HTTP verbs (`TRACE`, `PUT`, `DELETE`) are restricted cleanly.',
          'Keep active checks rate-limited and strictly non-destructive.',
        ],
        analogyOrExample:
          'One exposed `/actuator/env` or debug endpoint often leaks internal secrets faster than any complex injection bug.',
        actionChecklist: [
          'Verify exact target URLs against the signed Rules of Engagement.',
          'Check both primary pages and API/error responses for header consistency.',
          'Provide drop-in hardened Nginx/framework snippets inside reports.',
        ],
      },
      blueteam: {
        headline: 'Standardized ingress templates and continuous header drift checks',
        explanation:
          'Apply security headers uniformly at the CDN, API gateway, or ingress controller so individual apps cannot accidentally drop them. Alert on unexpected bursts of 404 probes targeting `/.env`, `/.git`, and `/admin` paths.',
        keyPoints: [
          'Centralized edge headers cut per-service configuration mistakes to zero.',
          'Log structured access events capturing status, path, user-agent, and latency.',
          'Run automated weekly header scans tracking compliance scores.',
        ],
        analogyOrExample:
          'Setting baseline headers once at the edge protects 40 microservices automatically.',
        actionChecklist: [
          'Block common bot scans probing `/.env` and `/.git` cleanly at the edge.',
          'Separate static assets cleanly from dynamic app routes and admin consoles.',
          'Verify production builds confirm `NODE_ENV=production` / debug off.',
        ],
      },
      executive: {
        headline: 'High-impact hygiene eliminating the easiest everyday web bugs',
        explanation:
          'Security misconfigurations consistently rank among the most common web risks because teams ship fast and forget cleanup steps. A repeatable launch checklist plus shared gateway templates closes these simple gaps uniformly across every product.',
        keyPoints: [
          'Near-zero cost controls with very high protection payoff.',
          'Clean headers show up immediately on third-party buyer security scorecards.',
          'Eliminates embarrassing accidental exposure of staging or debug consoles.',
        ],
        analogyOrExample:
          'A pre-flight checklist ensures pilots never forget a basic latch regardless of experience.',
        actionChecklist: [
          'Require a standardized web-launch security checklist on new public sites.',
          'Centralize TLS and header enforcement on managed edge gateways.',
          'Keep staging environments behind internal SSO authentication.',
        ],
      },
    },
    scenes: [
      {
        id: 'ws-1',
        index: 0,
        title: 'Default Install Risks',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Fresh servers ship with chatty banners, sample pages, and open indexes.',
        nodeLabels: ['New Server', 'Autoindex On', 'Debug True', 'Backup File'],
        statusLabel: 'Defaults Open',
        statusTone: 'warning',
        narration:
          'Default web servers often leave directory listings, sample dashboards, debug stack traces, or hidden dotfiles exposed until explicitly hardened.',
        perspectiveNotes: {
          beginner: 'Freshly built shops need temporary test signs taken down before opening.',
          technical: 'Check `autoindex`, `.git`/`.env` access, and `/metrics` endpoints.',
          redteam: 'Misconfigurations consistently yield rapid high-value findings.',
          blueteam: 'Automate staging baseline scans before flipping DNS live.',
          executive: 'Simple launch checklists avoid easy public embarrassments.',
        },
      },
      {
        id: 'ws-2',
        index: 1,
        title: 'Probing Finds Exposed Artifact',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Automated crawler discovers open `.env` or stack-trace error leak.',
        nodeLabels: ['Crawler', 'GET /.env', '200 Exposed', 'Secrets Risk'],
        statusLabel: 'Artifact Leak',
        statusTone: 'critical',
        narration:
          'Internet bots scan continuously for forgotten `.env` files, open `.git` directories, and verbose errors revealing database details.',
        perspectiveNotes: {
          beginner: 'Automated passersby check every back window to see what was left out.',
          technical: 'Verify proxy rules block dotfiles and backup extensions explicitly.',
          redteam: 'Report exposed artifacts immediately for cleanup and key rotation.',
          blueteam: 'Alert on unexpected `200` responses for dotfile paths.',
          executive: 'Even tiny staging mistakes attract nonstop automated scanning.',
        },
      },
      {
        id: 'ws-3',
        index: 2,
        title: 'Reverse-Proxy Deny Rules',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Block dotfiles, disable directory indexing, and suppress debug traces.',
        nodeLabels: ['Deny Dotfiles', 'Off Autoindex', 'Mask Errors', '403 / 404'],
        statusLabel: 'Surface Trimmed',
        statusTone: 'warning',
        narration:
          'Explicit proxy deny rules shut off directory listings, block dotfiles, strip verbose server headers, and replace stack traces with clean error pages.',
        perspectiveNotes: {
          beginner: 'Pull the blinds cleanly and return a polite generic message.',
          technical: 'Set `server_tokens off`, `autoindex off`, and deny `/\\.`.',
          redteam: 'Confirm both normal routes and error paths return clean output.',
          blueteam: 'Apply uniformly across shared ingress templates.',
          executive: 'Shrinks noise and protects internal architecture clues.',
        },
      },
      {
        id: 'ws-4',
        index: 3,
        title: 'Security Headers Enforced',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'HSTS, CSP, nosniff, Referrer-Policy, and frame-ancestors lock browsers.',
        nodeLabels: ['HSTS', 'CSP + Frame', 'nosniff', 'Referrer'],
        statusLabel: 'Headers Set',
        statusTone: 'nominal',
        narration:
          'Adding standard HTTP response headers instructs browsers to enforce HTTPS, block clickjacking frames, prevent MIME sniffing, and curb script injection.',
        perspectiveNotes: {
          beginner: 'Gives every visitor’s browser clear built-in safety rules.',
          technical: 'Apply headers at the gateway covering errors and redirects too.',
          redteam: 'Verify no `unsafe-inline` or wildcard bypass weakens CSP.',
          blueteam: 'Monitor staging CI header tests automatically.',
          executive: 'Boosts both real safety and external customer security grades.',
        },
      },
      {
        id: 'ws-5',
        index: 4,
        title: 'Verified Launch Baseline',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Staging stays private; production serves strictly minimal clean traffic.',
        nodeLabels: ['SSO Staging', 'Hardened Edge', 'CI Checked', 'Protected'],
        statusLabel: 'Hardened',
        statusTone: 'protected',
        narration:
          'With staging placed behind SSO and edge templates verified on every deploy, your public web servers stay clean and predictably hardened.',
        perspectiveNotes: {
          beginner: 'Pre-flight check passed—open cleanly with locks engaged.',
          technical: 'Keep web workers unprivileged on read-only document roots.',
          redteam: 'Clean scans leave zero low-hanging misconfiguration noise.',
          blueteam: 'Central templates stay effortless to audit and update.',
          executive: 'Consistent professionalism across every customer website.',
        },
      },
    ],
    codeComparison: {
      title: 'Web Server Config: Default Open vs. Hardened Edge Headers',
      language: 'nginx',
      vulnerableLabel: 'Risky Default Server Block',
      vulnerableSnippet: `server_tokens on;
autoindex on;
# Allows /.git, /.env, clickjacking & MIME sniffing`,
      secureLabel: 'Hardened Production Server Block',
      secureSnippet: `server_tokens off;
autoindex off;
location ~ /\\.(?!well-known) { deny all; }
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "frame-ancestors 'none';" always;`,
      explanation:
        'Blocking dotfiles, disabling indexing, hiding version tokens, and setting baseline browser headers shuts down common misconfiguration findings cleanly.',
    },
    quiz: [
      {
        question: 'Which header protects users from clickjacking by blocking unauthorized iframe embedding?',
        options: [
          'Accept-Encoding',
          'Content-Security-Policy: frame-ancestors \'none\' (or X-Frame-Options: DENY)',
          'Content-Length',
          'Cache-Control: public',
        ],
        correctIndex: 1,
        rationale:
          'Restricting `frame-ancestors` prevents third-party sites from framing your interface invisibly to hijack clicks.',
      },
      {
        question: 'Why should staging and QA websites sit behind internal authentication instead of open public URLs?',
        options: [
          'Staging sites cannot use HTTPS',
          'They often contain debug tools, incomplete auth checks, or sample data that bots rapidly find and exploit',
          'Browsers block staging domains automatically',
          'Staging uses too much electricity',
        ],
        correctIndex: 1,
        rationale:
          'Pre-production environments rarely receive full hardening; restricting access via VPN or SSO keeps unready code off the public internet.',
      },
    ],
  },

  // ===================== GRC & SECURITY LEAD (+2) =====================
  {
    id: 'social-engineering-defense',
    roleId: 'grc-lead',
    order: 7,
    title: 'Social Engineering Defense & Human Factors',
    subtitle:
      'Recognize manipulation tactics—pretexting, urgency, MFA fatigue, and voice deepfakes—and build blame-free verification workflows.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Any authorized awareness exercise must be approved by leadership, protect privacy, avoid collecting real credentials, and focus purely on supportive education.',
    keyTerms: [
      {
        term: 'Pretexting',
        definition:
          'Inventing a believable fabricated story (such as IT helpdesk or an auditor) to persuade someone into sharing access or approving actions.',
      },
      {
        term: 'MFA Fatigue (Push Bombing)',
        definition:
          'Flooding a user’s phone with repeated approval prompts hoping they tap "Approve" simply to stop the buzzing.',
      },
      {
        term: 'Out-of-Band Verification',
        definition:
          'Confirming a sensitive request through a separate trusted channel (like calling an existing directory number) before acting.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'The trick targets human helpfulness, not computer code',
        explanation:
          'Even the strongest locked door opens when someone polite tricks a helpful employee into holding it open. Social engineers rely on urgency ("act in 5 minutes!"), authority ("the CEO needs this"), or tiredness (endless phone prompts). Pausing to verify on a second trusted channel defeats nearly every trick.',
        keyPoints: [
          'Polite urgency is the #1 sign to slow down and double-check.',
          'Never approve an MFA notification you did not just trigger yourself.',
          'Real IT teams never ask for your password or one-time code over chat or phone.',
        ],
        analogyOrExample:
          'A bank teller calling the account holder on their file number—not the number printed on the caller’s note—stops impersonation immediately.',
        actionChecklist: [
          'Verify payment, wire, and access-reset requests via a known trusted channel.',
          'Report suspicious calls or messages quickly—there is never shame in asking.',
          'Switch to phishing-resistant passkeys or number-matching MFA.',
        ],
      },
      technical: {
        headline: 'Technical guardrails backing up humans: FIDO2, number matching, and callback checks',
        explanation:
          'Training alone never achieves 100% immunity under real workday stress. Pair human awareness with hard technical guardrails: FIDO2/WebAuthn passkeys (cryptographically bound to the genuine domain), number-matching MFA prompts with app/location context (killing push fatigue), and mandatory dual-approval workflows for high-value finance or helpdesk resets.',
        keyPoints: [
          'Helpdesk identity resets are a prime target—require live video or manager callback.',
          'Enforce rate limits on repeated failed MFA push challenges automatically.',
          'Use domain-bound FIDO2 keys to neutralize reverse-proxy phishing kits.',
        ],
        analogyOrExample:
          'Number-matching requires typing the exact two-digit code displayed on screen—making blind pocket taps impossible.',
        actionChecklist: [
          'Upgrade push MFA to number matching or FIDO2 security keys.',
          'Alert the SOC immediately on >= 3 denied/ignored MFA pushes in 10 minutes.',
          'Enforce verified out-of-band identity proof before helpdesk MFA resets.',
        ],
      },
      redteam: {
        headline: 'Running ethical, supportive awareness reviews with executive consent',
        explanation:
          'Authorized social-engineering reviews check organizational process resilience—especially helpdesk reset verification and finance callback discipline—not individual embarrassment. Focus metrics on rapid reporting and broken verification workflows.',
        keyPoints: [
          'Never capture plaintext passwords or target employees harshly.',
          'Test process gates (e.g., dual wire approval, helpdesk verification scripts).',
          'Deliver actionable process improvements alongside concise coaching.',
        ],
        analogyOrExample:
          'Confirming a helpdesk properly refuses an unverified urgent reset proves process defenses hold under pressure.',
        actionChecklist: [
          'Obtain formal legal/HR/executive approval prior to any awareness test.',
          'Protect participant anonymity in aggregate leadership metrics.',
          'Highlight positive reporting behaviors alongside control gaps.',
        ],
      },
      blueteam: {
        headline: 'Fast helpdesk escalation, push-fatigue alerts, and blame-free reporting',
        explanation:
          'Make reporting suspicious contacts effortless—one button inside email and a fast chat hotline. Treat repeated denied MFA prompts as active credential exposure: freeze access briefly, verify out of band, and rotate the compromised password immediately.',
        keyPoints: [
          'Helpdesk teams should escalate suspicious identity-reset calls directly to SOC.',
          'Respond warmly to false-alarm reports so employees never hesitate to speak up.',
          'Track median time from suspicious lure delivery to first report.',
        ],
        analogyOrExample:
          'Celebrating a quick "something felt off" message stops a real breach ten times faster than annual slide decks.',
        actionChecklist: [
          'Publish one simple internal phrase/channel for verifying unusual urgent asks.',
          'Automate alerts for rapid MFA-push denials or helpdesk resets after hours.',
          'Keep caller-ID distrust standard—always call back via official directory numbers.',
        ],
      },
      executive: {
        headline: 'Building resilient processes so one busy human click never breaks the bank',
        explanation:
          'Busy teams make honest slips—especially when attackers clone executive voices or invent urgent vendor deadlines. Protecting your organization means designing calm, unskippable verification habits around money movement and account resets, backed by phishing-resistant MFA.',
        keyPoints: [
          'Dual approval + callback rules eliminate most single-person invoice fraud.',
          'Blameless reporting culture speeds detection dramatically during real attacks.',
          'Phishing-resistant MFA protects leadership and finance accounts decisively.',
        ],
        analogyOrExample:
          'Even the most experienced airline captain runs a printed two-person checklist before takeoff.',
        actionChecklist: [
          'Mandate dual out-of-band approval for vendor bank changes and large wires.',
          'Require FIDO2/hardware keys for executives, finance, and IT admins.',
          'Model calm verification behavior personally—never rush urgent bypasses.',
        ],
      },
    },
    scenes: [
      {
        id: 'soc-1',
        index: 0,
        title: 'Urgent Pretext Arrives',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Impostor creates false authority and time pressure via email or phone.',
        nodeLabels: ['Caller / Mail', 'Urgent Story', 'Fake Authority', 'Pause Cue'],
        statusLabel: 'Pressure Tactic',
        statusTone: 'warning',
        narration:
          'Social engineering opens by mixing believable context with urgent pressure—hoping stress pushes a helpful employee to skip normal verification.',
        perspectiveNotes: {
          beginner: 'Whenever someone rushes you to skip normal checks, pause first.',
          technical: 'Combine email auth checks with caller-ID skepticism (easily spoofed).',
          redteam: 'Review whether clear verification scripts exist at the helpdesk.',
          blueteam: 'Encourage fast reporting without fear of blame.',
          executive: 'Normalize saying "I’ll verify via our official process first."',
        },
      },
      {
        id: 'soc-2',
        index: 1,
        title: 'MFA Fatigue Push Attempt',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Repeated unexpected prompts try forcing a tired approval tap.',
        nodeLabels: ['Stolen Pass', 'Push #1..#5', 'Fatigue Trap', 'Deny + Alert'],
        statusLabel: 'Push Bombing',
        statusTone: 'critical',
        narration:
          'If a password leaked, attackers may spam login approvals on the user’s phone—hoping one distracted tap hands over full entry.',
        perspectiveNotes: {
          beginner: 'Never tap Approve on a login prompt you didn’t just start.',
          technical: 'Number-matching and FIDO2 passkeys break push-fatigue cleanly.',
          redteam: 'Verify SOC alerts fire after rapid consecutive push denials.',
          blueteam: 'Treat push bursts as confirmed password compromise—rotate right away.',
          executive: 'Low-cost MFA upgrades neutralize this trend decisively.',
        },
      },
      {
        id: 'soc-3',
        index: 2,
        title: 'Out-of-Band Verification',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Employee verifies on a trusted internal directory number or channel.',
        nodeLabels: ['Pause Action', 'Trusted Dir', 'Live Confirm', 'Scam Exposed'],
        statusLabel: 'Verified Safe',
        statusTone: 'nominal',
        narration:
          'Calling back using the official internal directory—never the number inside the message—exposes impersonators cleanly in under a minute.',
        perspectiveNotes: {
          beginner: 'Switch channels to check with the real person directly.',
          technical: 'Require manager callback or live verified video for helpdesk resets.',
          redteam: 'Validate dual-approval workflows resist social urgency.',
          blueteam: 'Share verified impersonation patterns quickly with all teams.',
          executive: 'One calm 60-second check saves catastrophic wire losses.',
        },
      },
      {
        id: 'soc-4',
        index: 3,
        title: 'Technical Guardrails Backstop',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'FIDO2 keys, dual finance sign-off, and SIEM push alerts stop mistakes.',
        nodeLabels: ['FIDO2 Key', 'Dual Approval', 'Rate Limits', 'Blocked'],
        statusLabel: 'Backstop On',
        statusTone: 'nominal',
        narration:
          'Strong processes and domain-bound passkeys protect busy employees automatically so perfection isn’t required on every single click.',
        perspectiveNotes: {
          beginner: 'Smart safety rails back you up even on hectic days.',
          technical: 'Domain-bound WebAuthn blocks phishing proxies mathematically.',
          redteam: 'Confirms both human scripts and technical layers align.',
          blueteam: 'Monitor helpdesk reset events around the clock.',
          executive: 'Durable protection built right into normal business workflows.',
        },
      },
      {
        id: 'soc-5',
        index: 4,
        title: 'Fast Blameless Reporting',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Quick alert lets security warn peers and close the attempt rapidly.',
        nodeLabels: ['1-Click Report', 'SOC Triage', 'Warn Team', 'Protected'],
        statusLabel: 'Resilient Culture',
        statusTone: 'protected',
        narration:
          'When employees feel safe reporting odd requests right away, the whole organization becomes a rapid, supportive early-warning network.',
        perspectiveNotes: {
          beginner: 'Asking "is this real?" is always the right move.',
          technical: 'Feed user-reported lures straight into gateway IOC blocks.',
          redteam: 'Measure reporting speed improvements year over year.',
          blueteam: 'Thank reporters quickly to reinforce fast habits.',
          executive: 'Trustworthy safety culture beats fear-based training every time.',
        },
      },
    ],
    codeComparison: {
      title: 'Verification Policy: Informal Trust vs. Out-of-Band Dual Control',
      language: 'yaml',
      vulnerableLabel: 'Fragile High-Trust Workflow',
      vulnerableSnippet: `bank_change_request:
  trigger: single email from "vendor@lookalike.example"
  verify: reply_to_same_email_thread
  approvers: 1`,
      secureLabel: 'Safe Out-of-Band Dual Control',
      secureSnippet: `bank_change_request:
  verify: call_known_number_from_crm_directory (never email signature)
  approvers: 2 (finance_lead + controller)
  mfa: fido2_passkey_required`,
      explanation:
        'Switching verification channels and requiring two approvers defeats business email compromise, pretexting, and voice impersonation simultaneously.',
    },
    quiz: [
      {
        question: 'What is the safest response if your phone suddenly receives five unexpected MFA approval pushes?',
        options: [
          'Tap Approve once so it stops buzzing',
          'Deny them, assume your password may be compromised, change it immediately, and notify security',
          'Turn your phone off for a week',
          'Share the one-time code with whoever texts asking for it',
        ],
        correctIndex: 1,
        rationale:
          'Unexpected push storms signal someone already holds your password; deny, rotate credentials immediately, and report to IT/SOC.',
      },
      {
        question: 'When verifying an urgent bank-change request, which phone number should you call?',
        options: [
          'The number printed at the bottom of the urgent email',
          'A pre-existing verified number from your official CRM or internal directory',
          'Whichever caller ID appeared on screen',
          'Skip calling if the email sounds polite',
        ],
        correctIndex: 1,
        rationale:
          'Attackers control both caller ID spoofing and contact numbers inside their own lure emails; true out-of-band checks use trusted saved directories.',
      },
    ],
  },
  {
    id: 'iot-ot-mobile-security',
    roleId: 'grc-lead',
    order: 8,
    title: 'IoT, OT & Mobile Platform Security',
    subtitle:
      'Protect constrained smart devices, industrial systems, and mobile apps through strict segmentation, firmware updates, and platform security.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Never run active network scanning or aggressive testing against live Operational Technology (OT), safety, or medical hardware without specialized engineering sign-off.',
    keyTerms: [
      {
        term: 'OT / ICS',
        definition:
          'Operational Technology / Industrial Control Systems managing physical equipment (power, HVAC, manufacturing) where safety and uptime come first.',
      },
      {
        term: 'Firmware Signing',
        definition:
          'Verifying cryptographic signatures before installing device updates so tampered software cannot boot.',
      },
      {
        term: 'MDM (Mobile Device Management)',
        definition:
          'Platform enforcing disk encryption, OS patches, screen locks, and selective corporate wipe on phones and tablets.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Smart devices and phones need seat belts too—and their own lane',
        explanation:
          'Office printers, badge readers, HVAC sensors, and employee phones are tiny computers connected to your network. Because smart gadgets often lack antivirus software or slow updates, keeping them on their own separate lane—and keeping work phones updated and encrypted—prevents small gadgets from risking core servers.',
        keyPoints: [
          'Change factory default passwords on every camera, router, and smart sensor.',
          'Never mix factory/HVAC equipment onto everyday employee Wi-Fi.',
          'Keep employee phones protected with screen locks, OS updates, and MDM.',
        ],
        analogyOrExample:
          'A smart coffee maker doesn’t need access to the payroll cabinet—put it on its own isolated utility lane.',
        actionChecklist: [
          'Inventory all IoT devices and place them on isolated non-corporate VLANs.',
          'Require strong screen locks, encryption, and timely patches on mobile devices.',
          'Verify physical safety rules before touching industrial/OT controllers.',
        ],
      },
      technical: {
        headline: 'Purdue segmentation, signed OTA firmware, and OWASP Mobile guardrails',
        explanation:
          'For IoT/OT, apply strict network zoning (Purdue Model), disable unused services (Telnet/UPnP), replace default credentials, enforce signed OTA firmware updates, and monitor passively (never aggressive scans against fragile PLCs). For mobile apps, enforce platform keystore storage (Keychain/Keystore), TLS validation without pinning bypasses, minimal permissions, and MDM compliance checks.',
        keyPoints: [
          'Active SYN scanning can crash legacy industrial PLCs—use passive SPAN monitoring.',
          'Never store long-lived API secrets inside mobile APKs/IPAs (trivially decompiled).',
          'Restrict IoT outbound egress strictly to vendor update/telemetry endpoints.',
        ],
        analogyOrExample:
          'A single exposed camera on default credentials running on the main office LAN gives attackers an unmonitored Linux jump box.',
        actionChecklist: [
          'Segment IoT/OT behind strict firewall allowlists and passive monitoring.',
          'Ensure mobile apps store tokens inside OS Keychain/Keystore, not plaintext prefs.',
          'Confirm vendor contracts include signed firmware updates and end-of-life dates.',
        ],
      },
      redteam: {
        headline: 'Respecting physical safety in OT and checking mobile client storage',
        explanation:
          'Mobile reviews examine insecure local storage, exported components, API authorization, and certificate validation on test builds. OT/IoT reviews prioritize passive architecture mapping, firmware-update integrity, and verifying isolation between IT and physical equipment.',
        keyPoints: [
          'Confirm safety sign-off with plant engineers before touching any OT segment.',
          'Check mobile binaries strictly on authorized staging builds.',
          'Flag unmaintained devices still relying on default manufacturer credentials.',
        ],
        analogyOrExample:
          'Discovering an API key hardcoded inside a mobile app build lets developers move credentials safely server-side.',
        actionChecklist: [
          'Keep OT evaluations passive unless dedicated offline lab copies exist.',
          'Test mobile auth flows cleanly against staging APIs.',
          'Highlight device end-of-life exposure requiring replacement or isolation.',
        ],
      },
      blueteam: {
        headline: 'Passive asset inventory, remote wipe readiness, and egress lockdown',
        explanation:
          'Defenders rely on passive network discovery (Zeek/DHCP fingerprinting) to spot newly plugged-in smart devices, lock them into restricted VLANs automatically via NAC, and maintain MDM remote-wipe readiness for lost employee phones.',
        keyPoints: [
          'Alert when an IoT device unexpectedly contacts non-vendor external IPs.',
          'Keep selective work-profile wipe ready so personal photos stay untouched.',
          'Track aging OS versions across corporate mobile fleets.',
        ],
        analogyOrExample:
          'An isolated smart thermostat trying to open SSH outbound triggers an unmistakable alert immediately.',
        actionChecklist: [
          'Enable passive DHCP/MAC profiling flagging newly connected hardware.',
          'Verify mobile devices check passcode and OS patch compliance before SSO.',
          'Document firmware update owners for cameras, badges, and printers.',
        ],
      },
      executive: {
        headline: 'Balancing safety, uptime, and privacy beyond traditional laptops',
        explanation:
          'Security programs routinely focus on laptops and cloud while forgetting smart buildings, factory floors, and mobile phones. Straightforward zoning, vendor lifecycle clauses, and privacy-respecting MDM protect physical safety and sensitive business data alike.',
        keyPoints: [
          'OT security prioritizes physical human safety and uptime above quick reboots.',
          'Procurement contracts should define minimum firmware support lifespans.',
          'Work-profile MDM protects company email without invading personal employee apps.',
        ],
        analogyOrExample:
          'Keeping kitchen appliances on separate circuit breakers stops one faulty toaster from shutting down the whole building.',
        actionChecklist: [
          'Require security support lifespans in IoT/OT hardware vendor contracts.',
          'Confirm strict network separation between corporate IT and building/plant OT.',
          'Roll out privacy-respecting MDM on phones accessing company data.',
        ],
      },
    },
    scenes: [
      {
        id: 'iot-1',
        index: 0,
        title: 'Diverse Connected Fleet',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Sensors, cameras, PLCs, and phones join corporate operations.',
        nodeLabels: ['Cameras / IoT', 'OT Controllers', 'Mobile Phones', 'Core IT'],
        statusLabel: 'Mixed Assets',
        statusTone: 'nominal',
        narration:
          'Modern organizations run far more than laptops—connecting smart sensors, building equipment, industrial PLCs, and employee phones.',
        perspectiveNotes: {
          beginner: 'Printers, thermostats, and phones are tiny computers needing protection too.',
          technical: 'Asset classes differ wildly in patching speed and safety tolerances.',
          redteam: 'Respect OT safety boundaries strictly—avoid disruptive scanning.',
          blueteam: 'Inventory unknown plugged-in devices via passive telemetry.',
          executive: 'Visibility beyond laptops closes overlooked operational risk.',
        },
      },
      {
        id: 'iot-2',
        index: 1,
        title: 'Unsegmented Default Risk',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Default password sensor shares flat LAN with critical servers.',
        nodeLabels: ['Default Pass', 'No Updates', 'Flat Office LAN', 'Pivot Risk'],
        statusLabel: 'Exposure Gap',
        statusTone: 'critical',
        narration:
          'Leaving unpatched smart gadgets with factory default passwords on the main corporate network creates easy stepping stones toward core systems.',
        perspectiveNotes: {
          beginner: 'An unlocked side window opening straight into the main hallway.',
          technical: 'Hardcoded keys or unauthenticated services turn devices into jump boxes.',
          redteam: 'Flag EOL devices needing isolation where patching isn’t possible.',
          blueteam: 'Alert when IoT hardware reaches unexpected internal subnets.',
          executive: 'Procurement specs must stop shipping default passwords inside offices.',
        },
      },
      {
        id: 'iot-3',
        index: 2,
        title: 'Strict VLAN / Purdue Zoning',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Isolate IoT & OT onto tightly allowlisted, passively monitored segments.',
        nodeLabels: ['IoT VLAN', 'OT Zone', 'Egress Filter', 'Passive Tap'],
        statusLabel: 'Isolated Zones',
        statusTone: 'warning',
        narration:
          'Moving smart devices and OT controllers into isolated VLANs with strict egress allowlists and passive monitoring keeps core IT completely separated.',
        perspectiveNotes: {
          beginner: 'Give smart gadgets their own separate hallway away from private offices.',
          technical: 'Apply firewall allowlists + passive SPAN inspection protecting fragile PLCs.',
          redteam: 'Confirm IT/guest devices cannot browse straight to OT gear.',
          blueteam: 'Block non-vendor outbound traffic from cameras and sensors.',
          executive: 'Protects physical safety and uptime without disrupting legacy gear.',
        },
      },
      {
        id: 'iot-4',
        index: 3,
        title: 'Signed Firmware & Mobile MDM',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Cryptographically signed updates and OS keystore safeguard endpoints.',
        nodeLabels: ['Signed OTA', 'OS Keystore', 'MDM Posture', 'Remote Wipe'],
        statusLabel: 'Hardened Devices',
        statusTone: 'nominal',
        narration:
          'Signed firmware updates prevent tampered device code, while MDM enforces encryption, OS updates, and selective work-data wipe on phones.',
        perspectiveNotes: {
          beginner: 'Phones stay locked and verified; lost work data clears cleanly.',
          technical: 'Keep secrets server-side—never embed private keys in mobile APKs.',
          redteam: 'Verify mobile apps enforce TLS certificate validation properly.',
          blueteam: 'Require compliant device posture before granting mobile SSO.',
          executive: 'Protects sensitive email cleanly while respecting personal privacy.',
        },
      },
      {
        id: 'iot-5',
        index: 4,
        title: 'Lifecycle Governed Safely',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Vendor patch SLAs, passive monitoring, and clean EOL retirement active.',
        nodeLabels: ['Vendor SLA', 'Passive Watch', 'Clean EOL', 'Protected'],
        statusLabel: 'Governed',
        statusTone: 'protected',
        narration:
          'Clear vendor support commitments, passive monitoring, and timely retirement of aging devices keep physical and mobile ecosystems safe.',
        perspectiveNotes: {
          beginner: 'Every gadget stays updated, separated, and safely accounted for.',
          technical: 'Replace unpatchable EOL hardware on planned capital schedules.',
          redteam: 'Re-audits confirm clean separation between IT, IoT, and OT.',
          blueteam: 'Maintain clear escalation contacts for building and plant teams.',
          executive: 'Balanced physical safety, resilience, and privacy governance.',
        },
      },
    ],
    codeComparison: {
      title: 'Device Access Policy: Flat Shared Network vs. Isolated IoT/OT VLAN',
      language: 'text',
      vulnerableLabel: 'Flat Network Mixing IoT & Core IT',
      vulnerableSnippet: `ALLOW any IOT_DEVICES -> CORP_SERVERS port any
ALLOW any IOT_DEVICES -> 0.0.0.0/0 port any
CREDS: factory_default_admin`,
      secureLabel: 'Segmented IoT/OT + Mobile Control Policy',
      secureSnippet: `ALLOW tcp IOT_VLAN -> VENDOR_UPDATE_CLOUD port 443 (signed OTA)
DENY  any IOT_VLAN -> CORP_SERVERS, WORKSTATIONS (log)
MOBILE: MDM_encrypted + OS_patched + work_profile_wipe_ready`,
      explanation:
        'Isolating constrained devices from corporate servers while restricting outbound egress limits risk even when legacy hardware updates slowly.',
    },
    quiz: [
      {
        question: 'Why should aggressive active port scans be avoided on live industrial OT/ICS networks?',
        options: [
          'OT equipment runs only over satellite',
          'Older industrial controllers can freeze or fail unexpectedly, risking physical safety or costly plant downtime',
          'OT devices automatically patch themselves',
          'Active scans improve factory efficiency',
        ],
        correctIndex: 1,
        rationale:
          'Passive network monitoring protects fragile real-time OT controllers while still giving security teams rich visibility.',
      },
      {
        question: 'Why should private API secrets never be embedded inside mobile app packages (APK/IPA)?',
        options: [
          'Mobile apps cannot make HTTPS calls',
          'Anyone can download and inspect/decompile the app bundle to extract hardcoded strings',
          'Keystores disable notifications',
          'App stores delete all network code',
        ],
        correctIndex: 1,
        rationale:
          'Client binaries are always inspectable by users; privileged keys belong strictly behind server-side APIs.',
      },
    ],
  },
];
