import { SecurityTopic } from './types';

export const EXTRA_DEFENSE_TOPICS: SecurityTopic[] = [
  // ===================== SOC ANALYST (+3) =====================
  {
    id: 'edr-process-tree-triage',
    roleId: 'soc-analyst',
    order: 4,
    title: 'EDR Process Tree Triage',
    subtitle:
      'Trace suspicious parent-child program launches on endpoints to catch living-off-the-land activity quickly.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Inspect endpoint telemetry only on managed systems covered by organizational monitoring policies and privacy notices.',
    keyTerms: [
      {
        term: 'Process Lineage',
        definition:
          'Parent-to-child chain showing which program launched another program (for example, Outlook spawning a shell).',
      },
      {
        term: 'LOLBin',
        definition:
          'Living-off-the-Land Binary—legitimate built-in OS tool abused to run tasks without dropping custom malware files.',
      },
      {
        term: 'Command-Line Telemetry',
        definition:
          'Recorded arguments passed when a process started, revealing unusual flags, encoded scripts, or remote URLs.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking who opened the door instead of staring only at the tool',
        explanation:
          'A hammer sitting in a toolbox is harmless. A hammer suddenly handed out by a toaster is weird. Endpoint alerts work the same way: running a normal system utility isn’t suspicious by itself, but a spreadsheet or email reader silently launching a command terminal deserves immediate attention.',
        keyPoints: [
          'Every running program remembers which parent program started it.',
          'Context separates normal IT work from suspicious behavior.',
          'Stopping the root process shuts down its hidden child tasks cleanly.',
        ],
        analogyOrExample:
          'An administrator opening a terminal to install updates makes sense; a PDF viewer opening the same terminal does not.',
        actionChecklist: [
          'Always check the parent process before dismissing a command-line alert.',
          'Look at the exact user account and working directory where it ran.',
          'Verify signed publisher metadata on unfamiliar executables.',
        ],
      },
      technical: {
        headline: 'Analyzing Event 4688, Sysmon Event ID 1, and abnormal execution chains',
        explanation:
          'Modern EDR sensors hook process creation APIs to record PID, ParentPID, image hash, signer, integrity level, and full command-line strings. Analysts watch for high-risk lineages such as Office (`WINWORD.EXE`) or browsers spawning interpreters (`powershell.exe`, `cmd.exe`, `/bin/sh`), unsigned binaries executing out of temporary directories, or suspicious parent-PID spoofing.',
        keyPoints: [
          'Enable command-line logging on both Windows Event 4688 and Linux `auditd`.',
          'Correlate child process creation with immediate outbound sockets (Sysmon ID 3).',
          'Check process integrity level and token privileges alongside signer trust.',
        ],
        analogyOrExample:
          'Seeing `w3wp.exe` (a web server worker) spawn `whoami` or `curl` flags potential web application command execution immediately.',
        actionChecklist: [
          'Pivot up 3 levels of ancestry and down to child network/file events.',
          'Check executable hash prevalence across the entire fleet before deciding.',
          'Capture memory strings if fileless script execution is suspected.',
        ],
      },
      redteam: {
        headline: 'Testing whether behavioral endpoint rules detect abnormal lineages',
        explanation:
          'Purple-team and authorized red-team exercises intentionally trigger realistic benign parent-child simulations (e.g., a test macro launching a safe calculator or echo command) to verify EDR sensors capture full lineage and alert the SOC promptly.',
        keyPoints: [
          'Safe canary tests validate detection coverage with zero risk to production.',
          'Note whether truncated command lines or unmonitored script engines create gaps.',
          'Share exact execution timestamps with analysts for tuning verification.',
        ],
        analogyOrExample:
          'Running a harmless test process inside an approved lab confirms defenders spot unusual lineage within seconds.',
        actionChecklist: [
          'Agree on safe benign canary binaries before testing EDR alerts.',
          'Verify alerts carry full parent path, user, and command-line context.',
          'Flag telemetry blind spots like disabled script-block logging.',
        ],
      },
      blueteam: {
        headline: 'Rapid containment driven by behavioral trees rather than static hashes',
        explanation:
          'Attackers change file hashes trivially, so behavioral process trees catch far more intrusions than antivirus signatures alone. When a risky lineage fires, defenders isolate the host via EDR, inspect sibling connections, and sweep the fleet for matching command-line patterns.',
        keyPoints: [
          'Behavioral rules detect abused built-in utilities even with zero malware dropped.',
          'Use host prevalence queries to spot one-off anomalies fast.',
          'Document verified IT automation parents to prevent repetitive alert fatigue.',
        ],
        analogyOrExample:
          'A single EDR query for the exact suspicious parent-child pattern checks 5,000 endpoints in under ten seconds.',
        actionChecklist: [
          'Enable PowerShell Script Block Logging and Linux auditd process telemetry.',
          'Isolate endpoints exhibiting confirmed unexpected shell spawns from apps.',
          'Hunt backward 30 days for the same parent-child chain elsewhere.',
        ],
      },
      executive: {
        headline: 'Catching stealthy modern intrusions that evade traditional antivirus',
        explanation:
          'Traditional antivirus checks known bad file lists, missing attackers who abuse built-in operating-system tools. Investing in behavioral EDR visibility shortens attacker dwell time dramatically and limits incident blast radius before damage spreads.',
        keyPoints: [
          'Modern breaches frequently use legitimate admin tools rather than custom viruses.',
          'Endpoint isolation capabilities stop spread within seconds remotely.',
          'Track coverage percentage of managed laptops and servers running healthy sensors.',
        ],
        analogyOrExample:
          'Behavioral monitoring works like watching suspicious actions inside a bank, not just checking faces at the door against old posters.',
        actionChecklist: [
          'Verify EDR coverage across 100% of corporate laptops, servers, and cloud VMs.',
          'Confirm 24/7 escalation coverage for critical behavioral endpoint alerts.',
          'Include sensor-health checks inside quarterly security board reviews.',
        ],
      },
    },
    scenes: [
      {
        id: 'edr-1',
        index: 0,
        title: 'Normal Application Activity',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'User opens a document or web page inside an expected app.',
        nodeLabels: ['User Session', 'Office App', 'OS Kernel', 'Normal File'],
        statusLabel: 'Nominal Lineage',
        statusTone: 'nominal',
        narration:
          'Normally, applications stay inside predictable boundaries: email readers display messages and document editors save files.',
        perspectiveNotes: {
          beginner: 'Tools stay in their own lane doing the job you opened them for.',
          technical: 'EDR logs normal PID/PPID relationships with valid code signatures.',
          redteam: 'Baseline legitimate user workflows before running authorized simulations.',
          blueteam: 'Healthy baselines make odd child launches jump out sharply.',
          executive: 'Quiet background visibility avoids slowing employee devices down.',
        },
      },
      {
        id: 'edr-2',
        index: 1,
        title: 'Suspicious Child Spawn',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Document app unexpectedly spawns an OS command shell.',
        nodeLabels: ['Doc Reader', 'Command Shell', 'Encoded Flag', 'EDR Sensor'],
        statusLabel: 'Odd Lineage',
        statusTone: 'warning',
        narration:
          'Alarm bells ring when an everyday app suddenly launches a command interpreter carrying encoded flags or hidden window parameters.',
        perspectiveNotes: {
          beginner: 'A toaster suddenly picking up a screwdriver should make you pause.',
          technical: 'Sysmon Event ID 1 flags high-risk parent-child execution trees.',
          redteam: 'Harmless benign tests confirm behavioral alerts catch this hop.',
          blueteam: 'Inspect full command-line strings and executing user immediately.',
          executive: 'Catches modern attacks that never drop a traditional virus file.',
        },
      },
      {
        id: 'edr-3',
        index: 2,
        title: 'Network & File Correlation',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Child process opens an external connection or writes to temp folder.',
        nodeLabels: ['Shell PID', 'Temp Drop', 'Outbound IP', 'Risk Spike'],
        statusLabel: 'Confirmed Chain',
        statusTone: 'critical',
        narration:
          'Linking that child process to an unexpected outbound connection or freshly written executable confirms a genuine behavioral intrusion.',
        perspectiveNotes: {
          beginner: 'Checking whether the visitor called an outside number proves the hunch.',
          technical: 'Correlate Process GUID across file-write (ID 11) and network (ID 3) logs.',
          redteam: 'Document which correlated signal fired first for defenders.',
          blueteam: 'Capture executable hash and external destination for fleet-wide hunting.',
          executive: 'Multi-signal confirmation avoids disrupting healthy employees wrongly.',
        },
      },
      {
        id: 'edr-4',
        index: 3,
        title: 'Isolate & Terminate Tree',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Host is quarantined remotely while preserving volatile evidence.',
        nodeLabels: ['EDR Action', 'Isolate Host', 'Kill Child', 'Snapshot'],
        statusLabel: 'Contained',
        statusTone: 'warning',
        narration:
          'Responders quarantine the laptop from the network in one click, stopping outbound callbacks while preserving forensic process records.',
        perspectiveNotes: {
          beginner: 'Disconnect the phone line cleanly before investigating what happened.',
          technical: 'Remote network containment preserves live artifacts for root-cause analysis.',
          redteam: 'Measure containment latency during tabletop exercises.',
          blueteam: 'Search fleet telemetry immediately for the same parent-child signature.',
          executive: 'Rapid isolation keeps one laptop incident from hitting the whole company.',
        },
      },
      {
        id: 'edr-5',
        index: 4,
        title: 'Fleet Hunt & Rule Update',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Zero peer infections confirmed; detection rule refined cleanly.',
        nodeLabels: ['Fleet Sweep', 'Patch Entry', 'Rule Tuned', 'Protected'],
        statusLabel: 'Clean Fleet',
        statusTone: 'protected',
        narration:
          'A fleet-wide query confirms no other machines saw the pattern, the initial entry vector is closed, and detection rules stay sharper going forward.',
        perspectiveNotes: {
          beginner: 'Check the rest of the building once to be completely sure it’s clear.',
          technical: 'Run retrospective 30-day process-tree query across all managed endpoints.',
          redteam: 'Validate the refined rule during the next purple-team cycle.',
          blueteam: 'Close out with documented IOCs and tuned exclusions.',
          executive: 'Demonstrates measurable detection maturity to stakeholders.',
        },
      },
    ],
    codeComparison: {
      title: 'Process Lineage Rule: Static Filename vs. Parent-Child Behavior',
      language: 'yaml',
      vulnerableLabel: 'Weak Static Alert (Easily Bypassed)',
      vulnerableSnippet: `rule: block_bad_exe
condition: file.name == "evil_payload.exe"
# Misses built-in system tools abused directly`,
      secureLabel: 'Behavioral Lineage Rule (High Signal)',
      secureSnippet: `rule: office_spawning_shell
condition:
  parent.name in ["winword.exe", "excel.exe", "soffice.bin"]
  and process.name in ["powershell.exe", "cmd.exe", "bash", "sh"]
action: alert_high_and_enrich_command_line`,
      explanation:
        'Matching behavioral parent-child transitions detects living-off-the-land abuse regardless of attacker filename changes.',
    },
    quiz: [
      {
        question: 'Why is a parent-child process tree rule stronger than blocking a single malware filename?',
        options: [
          'Filenames never exist on operating systems',
          'Attackers easily rename files or abuse built-in utilities, whereas abnormal parent-child launches stay visible',
          'Filename blocking disables Wi-Fi automatically',
          'Process trees eliminate the need for OS patching',
        ],
        correctIndex: 1,
        rationale:
          'Behavioral rules catch suspicious execution patterns even when legitimate system tools (LOLBins) are misused without dropping custom files.',
      },
      {
        question: 'Which parent-child chain is most deserving of immediate SOC triage?',
        options: [
          'A user clicking a desktop shortcut to launch a web browser',
          'An email/document viewer unexpectedly launching a shell with encoded parameters',
          'An operating system updater checking signed vendor servers',
          'A developer opening their code editor manually',
        ],
        correctIndex: 1,
        rationale:
          'Document readers rarely need to spawn interactive command shells with encoded flags; this pattern warrants rapid investigation.',
      },
    ],
  },
  {
    id: 'ransomware-early-warnings',
    roleId: 'soc-analyst',
    order: 5,
    title: 'Ransomware Early-Warning Indicators & Kill Switch',
    subtitle:
      'Spot pre-encryption behaviors—backup tampering, mass file renames, and defense disabling—before widespread impact occurs.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Never run real ransomware binaries outside hardened malware-analysis sandboxes. Practice detection using safe dummy-file telemetry simulators.',
    keyTerms: [
      {
        term: 'Shadow Copy Tampering',
        definition:
          'Attempting to delete local OS recovery snapshots right before encrypting files to make quick restoration harder.',
      },
      {
        term: 'Canary File',
        definition:
          'Harmless decoy file placed on shared drives that triggers instant alerts if modified, renamed, or encrypted.',
      },
      {
        term: 'Immutable Backup',
        definition:
          'Backup copy protected with write-once-read-many (WORM) retention so even compromised admin accounts cannot delete it.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stopping the intruder before the padlock snaps shut on your files',
        explanation:
          'Ransomware rarely strikes instantaneously out of nowhere. It usually moves quietly first: switching off alarms, erasing spare keys (local backups), and probing shared folders. Catching those warning steps early—and keeping untouched offline backups—removes the attacker’s leverage completely.',
        keyPoints: [
          'Ransomware gives off clear preparation clues before locking files.',
          'Immutable offline backups make extortion threats far less damaging.',
          'Isolating an infected endpoint fast saves shared company folders.',
        ],
        analogyOrExample:
          'Hearing someone tamper with the smoke detectors and spare-key cabinet gives security time to respond before anything burns.',
        actionChecklist: [
          'Alert immediately if security agents stop or local recovery snapshots are cleared.',
          'Keep critical backups isolated and immutable from everyday admin logins.',
          'Place harmless canary files on shared folders to detect rapid renames.',
        ],
      },
      technical: {
        headline: 'High-entropy write rates, `vssadmin` monitoring, and SMB write throttling',
        explanation:
          'Early detection targets pre-encryption indicators: defense-impairment events (EDR service stop, firewall flush), shadow-copy deletion commands, rapid mass directory traversal, and sudden spikes in high-entropy file overwrites or extension changes over SMB shares. Pair detection with automated host quarantine and read-only share failover.',
        keyPoints: [
          'Monitor `vssadmin`, `wbadmin`, and `bcdedit` recovery-modifying invocations.',
          'Track per-user SMB rename/write velocity to catch automated encryption loops early.',
          'Keep backup management credentials separate from corporate Active Directory / SSO.',
        ],
        analogyOrExample:
          'A single endpoint renaming 300 files inside 10 seconds on a file share hits velocity thresholds far before completing a full directory tree.',
        actionChecklist: [
          'Alert on any service-stop attempts targeting endpoint security daemons.',
          'Deploy honeypot canary files with immediate high-severity modification alerts.',
          'Verify immutable cloud/offsite backup locks cannot be shortened by compromised keys.',
        ],
      },
      redteam: {
        headline: 'Validating pre-encryption alerting safely using benign simulators',
        explanation:
          'Ethical assessments test ransomware readiness using completely harmless scripts that touch only temporary test folders or create dummy renamed files. Checking whether alerts fire, hosts isolate automatically, and backup admins stay unreachable verifies resilience without risking data.',
        keyPoints: [
          'Never touch production file shares or execute destructive encryption routines.',
          'Verify backup repositories truly require separate MFA and break-glass approval.',
          'Time how fast the team discovers simulated tamper indicators.',
        ],
        analogyOrExample:
          'Renaming 50 empty text files inside a scoped test share proves velocity alerts catch trouble safely.',
        actionChecklist: [
          'Obtain explicit written approval before running benign detection simulators.',
          'Confirm backup admin plane isolation from standard corporate identity.',
          'Measure mean time from simulated trigger to host network quarantine.',
        ],
      },
      blueteam: {
        headline: 'Pre-authorized isolation authority and tested recovery playbooks',
        explanation:
          'Speed wins against ransomware. SOC analysts must hold pre-approved authority to isolate endpoints immediately upon verified pre-encryption signals without waiting through slow approval chains. Run quarterly restoration drills verifying recovery time objectives against real backup snapshots.',
        keyPoints: [
          'Pre-authorize immediate network quarantine on high-confidence tamper alerts.',
          'Cut compromised user access to file shares, VPNs, and cloud consoles simultaneously.',
          'Verify clean root-cause removal before reconnecting restored systems.',
        ],
        analogyOrExample:
          'Rehearsing backup restores quarterly ensures recovery works on a stressful weekend, not just inside a slide deck.',
        actionChecklist: [
          'Keep automated ransomware isolation playbooks enabled for critical servers.',
          'Store printed emergency recovery instructions and offline vendor contacts.',
          'Perform full end-to-end backup restoration tests on a scheduled cadence.',
        ],
      },
      executive: {
        headline: 'Eliminating business-halting extortion leverage with resilience',
        explanation:
          'Ransomware is primarily a business continuity crisis rather than just an IT bug. Organizations with segmented networks, MFA everywhere, fast endpoint isolation, and verified immutable backups recover calmly on their own schedule instead of facing existential downtime.',
        keyPoints: [
          'Backup immutability is the strongest single safeguard against permanent loss.',
          'Confirm cyber-insurance coverage, legal escalation, and recovery SLA targets yearly.',
          'Separate recovery infrastructure budgets from routine day-to-day IT operations.',
        ],
        analogyOrExample:
          'A fireproof offsite vault lets a business reopen even if the main office suffers damage.',
        actionChecklist: [
          'Confirm crown-jewel databases hold tested, immutable offline backups.',
          'Review executive decision authority and communication templates before a crisis.',
          'Track quarterly recovery-time drill performance against business commitments.',
        ],
      },
    },
    scenes: [
      {
        id: 'rw-1',
        index: 0,
        title: 'Defense Tampering Attempt',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Adversary attempts to disable logging or endpoint monitoring tools.',
        nodeLabels: ['Admin Tool', 'Stop Agent', 'Log Gap', 'Early Alert'],
        statusLabel: 'Tamper Signal',
        statusTone: 'warning',
        narration:
          'Before locking files, ransomware operators frequently try to switch off endpoint agents and clear local audit logs to buy extra time.',
        perspectiveNotes: {
          beginner: 'Turning off the smoke alarm first is a giant warning sign.',
          technical: 'EDR tamper-protection alerts trigger immediately on stop/uninstall commands.',
          redteam: 'Verify tamper protection prevents even local admins from halting agents.',
          blueteam: 'Treat sudden sensor silence on critical servers as high priority.',
          executive: 'Early detection interrupts attacks hours before customer outages.',
        },
      },
      {
        id: 'rw-2',
        index: 1,
        title: 'Recovery Snapshot Deletion',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Commands attempt to wipe local volume snapshots or backup catalogs.',
        nodeLabels: ['VSS Command', 'Delete Snap', 'Backup Check', 'High Alert'],
        statusLabel: 'Backup Targeted',
        statusTone: 'critical',
        narration:
          'Next, scripts try to erase local shadow copies and probe reachable network backups so victims feel pressured to pay.',
        perspectiveNotes: {
          beginner: 'Breaking the spare key cabinet signals trouble is minutes away.',
          technical: 'Alert immediately on suspicious `vssadmin`, `wbadmin`, or snapshot wipes.',
          redteam: 'Confirm backup admin accounts are unreachable from corporate AD.',
          blueteam: 'Verify offsite immutable snapshots remain locked against deletion.',
          executive: 'Immutable backups take away an attacker’s main leverage.',
        },
      },
      {
        id: 'rw-3',
        index: 2,
        title: 'Canary File Tripped',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Automated rename velocity trips harmless decoy files immediately.',
        nodeLabels: ['File Share', 'Canary File', 'Rename Spike', 'Kill Trigger'],
        statusLabel: 'Velocity Spike',
        statusTone: 'critical',
        narration:
          'As soon as rapid file modifications touch a decoy canary file or exceed normal write velocity, automated rules trigger the containment switch.',
        perspectiveNotes: {
          beginner: 'Touching a tripwire on the shelf instantly sounds the alarm.',
          technical: 'Track per-user SMB write/rename rate and high-entropy file extensions.',
          redteam: 'Test safely using empty dummy files inside an isolated folder.',
          blueteam: 'Block the offending user’s SMB session and isolate the source host.',
          executive: 'Fast tripwires save shared drives across entire departments.',
        },
      },
      {
        id: 'rw-4',
        index: 3,
        title: 'Automated Quarantine',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Infected endpoint loses internal reach before spreading across shares.',
        nodeLabels: ['Host Isolated', 'Share Locked', 'Token Revoked', 'Contained'],
        statusLabel: 'Spread Halted',
        statusTone: 'warning',
        narration:
          'Quarantining the affected host and revoking its active sessions cuts off shared drives immediately, sparing healthy teammates and servers.',
        perspectiveNotes: {
          beginner: 'Shutting one door keeps the rest of the building completely safe.',
          technical: 'Disable machine account, disconnect SMB sessions, and preserve disk snapshot.',
          redteam: 'Confirm containment speed matches target SLA during drills.',
          blueteam: 'Verify no lateral hops succeeded prior to isolation.',
          executive: 'Limited blast radius keeps core customer services online.',
        },
      },
      {
        id: 'rw-5',
        index: 4,
        title: 'Immutable Backup Restore',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Clean snapshots restore business operations without paying extortion.',
        nodeLabels: ['Fix Root Cause', 'WORM Backup', 'Clean Restore', 'Recovered'],
        statusLabel: 'Business Safe',
        statusTone: 'protected',
        narration:
          'After closing the entry flaw, teams restore cleanly from untouched immutable backups and resume operations securely without giving up leverage.',
        perspectiveNotes: {
          beginner: 'Opening your untouched spare binder gets everyone back to work calmly.',
          technical: 'Rebuild hosts from clean images and verify restored data integrity.',
          redteam: 'Retest confirms the original initial access path is closed.',
          blueteam: 'Monitor recovered workloads closely for any residual persistence.',
          executive: 'Practiced recovery protects revenue, trust, and regulatory standing.',
        },
      },
    ],
    codeComparison: {
      title: 'Backup Protection: Standard Reachable vs. Immutable WORM Policy',
      language: 'json',
      vulnerableLabel: 'Risky Mutable Backup Bucket',
      vulnerableSnippet: `{
  "backupAuth": "same_corp_domain_admin",
  "versioning": false,
  "objectLock": "disabled"
}`,
      secureLabel: 'Immutable Air-Gapped Backup Policy',
      secureSnippet: `{
  "backupAuth": "separate_idp_with_hardware_mfa",
  "versioning": true,
  "objectLock": "compliance_mode_30_days",
  "restoreDrill": "verified_quarterly"
}`,
      explanation:
        'Separating backup credentials from corporate SSO and enabling compliance-mode object locks guarantees compromised admin accounts cannot erase recovery copies.',
    },
    quiz: [
      {
        question: 'What makes a backup truly immutable against ransomware?',
        options: [
          'Storing it in a folder named "DoNotDelete"',
          'Enforcing write-once-read-many (WORM) locks and separate credentials so even compromised admins cannot delete it',
          'Keeping it mounted permanently on every employee desktop',
          'Emailing copies to personal accounts',
        ],
        correctIndex: 1,
        rationale:
          'Immutable object locks combined with isolated authentication prevent attackers from wiping backups before encrypting production data.',
      },
      {
        question: 'What role does a canary file serve on a shared network drive?',
        options: [
          'It compresses large video files automatically',
          'It acts as a harmless tripwire triggering instant alerts if renamed or modified',
          'It speeds up DNS resolution',
          'It replaces multi-factor authentication',
        ],
        correctIndex: 1,
        rationale:
          'Normal users never touch decoy canary files, so any rapid modification signals automated malicious activity immediately.',
      },
    ],
  },
  {
    id: 'dns-tunneling-beaconing',
    roleId: 'soc-analyst',
    order: 6,
    title: 'DNS Tunneling & Beaconing Detection',
    subtitle:
      'Spot covert command-and-control traffic hiding inside ordinary domain lookups and periodic outbound heartbeats.',
    difficulty: 'Advanced',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Analyze DNS telemetry strictly inside authorized network scopes. Never route unauthorized data out of an organization via covert channels.',
    keyTerms: [
      {
        term: 'DNS Tunneling',
        definition:
          'Encoding small pieces of outbound/inbound data inside DNS query subdomains or TXT responses to slip past strict web firewalls.',
      },
      {
        term: 'Beaconing',
        definition:
          'Regular, rhythmic check-in requests sent from a compromised host to an external server waiting for commands.',
      },
      {
        term: 'Shannon Entropy',
        definition:
          'Statistical measure of randomness used to spot encoded data blobs stuffed into unusually long subdomain labels.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Sending secret Morse code through everyday phone-book lookups',
        explanation:
          'Firewalls carefully inspect web traffic, yet almost every network lets DNS "phone book" lookups leave freely so websites can load. Covert tools hide tiny coded notes inside fake website names like `9a8f7c.example.com`. Looking for unnaturally long random names and clockwork timing reveals the hidden channel.',
        keyPoints: [
          'DNS is allowed almost everywhere because normal browsing depends on it.',
          'Long, gibberish-looking subdomains often signal encoded data traveling out.',
          'Clockwork repeating check-ins stand out from unpredictable human browsing.',
        ],
        analogyOrExample:
          'A caller asking directory assistance for 400 weirdly scrambled spellings of the same street every 60 seconds is clearly passing a code.',
        actionChecklist: [
          'Block internal endpoints from bypassing the corporate DNS resolver directly.',
          'Watch for unusually long, high-entropy subdomains to rare domains.',
          'Check for steady periodic lookup intervals to newly registered domains.',
        ],
      },
      technical: {
        headline: 'Entropy scoring, NXDOMAIN ratios, and inter-arrival jitter analysis',
        explanation:
          'DNS tunneling creates distinctive query signatures: label lengths approaching 50–63 characters, elevated Shannon entropy (>3.8 bits/char), heavy `TXT`/`NULL`/`CNAME` record volume, and high unique-subdomain-to-parent-domain ratios. Beaconing detection calculates inter-arrival time variance to uncover steady callbacks (even when slight jitter is added).',
        keyPoints: [
          'Force outbound UDP/TCP port 53 through monitored recursive resolvers; restrict DoH bypasses.',
          'Whitelist high-entropy legitimate telemetry services (CDNs, anti-spam TXT checks).',
          'Combine query length, entropy, domain age, and periodicity into one composite score.',
        ],
        analogyOrExample:
          'Observing 1,200 unique 52-character subdomains queried under one week-old domain in an hour is a clear tunneling signature.',
        actionChecklist: [
          'Ingest full recursive DNS query and response-code logs into SIEM.',
          'Alert on high unique-subdomain fan-out against low-prevalence root domains.',
          'Pivot from flagged DNS client IP straight to EDR process lineage.',
        ],
      },
      redteam: {
        headline: 'Validating egress policy gaps inside approved exfiltration tests',
        explanation:
          'Authorized assessments verify whether strict firewall egress rules genuinely force traffic through controlled resolvers or allow rogue direct DNS / DoH channels out. Demonstrating a tiny harmless beacon marker helps blue teams tune DNS inspection rules cleanly.',
        keyPoints: [
          'Check whether endpoints can reach public resolvers like `8.8.8.8` directly over port 53.',
          'Verify whether newly registered domains trigger automatic categorization blocks.',
          'Send strictly harmless non-sensitive canary markers during authorized validation.',
        ],
        analogyOrExample:
          'Confirming a workstation can resolve arbitrary external domains directly without hitting corporate logs highlights an immediate visibility gap.',
        actionChecklist: [
          'Stay strictly within agreed rules of engagement and use zero real data.',
          'Report exact egress paths bypassing corporate recursive resolvers.',
          'Help calibrate entropy/volume alert thresholds against real baseline noise.',
        ],
      },
      blueteam: {
        headline: 'Centralized protective DNS, DoH governance, and rapid sinkholing',
        explanation:
          'Protective DNS stops threats before a TCP connection ever opens. Funnel all egress DNS through monitored resolvers, block newly registered domains where practical, and sinkhole confirmed command-and-control domains so compromised machines reveal themselves safely without contacting attackers.',
        keyPoints: [
          'Centralized resolvers catch tunneling even across encrypted web traffic.',
          'Sinkholing halts attacker control immediately while aiding cleanup tracking.',
          'Exclude noisy legitimate SPF/DKIM/CDN domains cleanly from anomaly rules.',
        ],
        analogyOrExample:
          'Funneling all phone-book lookups through one front desk means no hidden call slips past unnoticed.',
        actionChecklist: [
          'Block direct outbound UDP/TCP 53 except from authorized internal resolvers.',
          'Deploy protective DNS filtering blocking known malicious & fresh domains.',
          'Track top talkers by unique subdomain count per root domain daily.',
        ],
      },
      executive: {
        headline: 'Closing blind spots inside everyday infrastructure protocols',
        explanation:
          'Attackers hide inside protocols nobody thinks to turn off, like DNS. Investing in protective DNS gives organizations one of the highest-return, lowest-friction security layers—blocking known phishing, ransomware callbacks, and covert data leaks across every laptop and server uniformly.',
        keyPoints: [
          'Protective DNS deploys swiftly with zero disruption to end-user applications.',
          'Stops threats across remote laptops even when users work off the office network.',
          'Supports compliance visibility into outbound communication destinations.',
        ],
        analogyOrExample:
          'Filtering outgoing mail at one central post room protects every branch office automatically.',
        actionChecklist: [
          'Confirm remote-worker laptops route through protective DNS resolvers.',
          'Include DNS logging retention inside annual security architecture plans.',
          'Review blocked malicious callback counts in quarterly risk summaries.',
        ],
      },
    },
    scenes: [
      {
        id: 'dns-1',
        index: 0,
        title: 'Normal Domain Lookup',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Laptop asks the corporate resolver for a common website address.',
        nodeLabels: ['Laptop', 'Corp DNS', 'Cache Hit', 'Web Site'],
        statusLabel: 'Normal Query',
        statusTone: 'nominal',
        narration:
          'Every time a user visits a website, their device sends a short, predictable DNS query asking for the server’s numeric IP address.',
        perspectiveNotes: {
          beginner: 'Checking a familiar store’s street address in the phone book.',
          technical: 'Low-entropy A/AAAA lookup hits the internal caching resolver.',
          redteam: 'Establish normal domain-length and query-rate baselines first.',
          blueteam: 'Route every workstation exclusively through monitored resolvers.',
          executive: 'Central DNS visibility covers laptops, servers, and IoT uniformly.',
        },
      },
      {
        id: 'dns-2',
        index: 1,
        title: 'Encoded Subdomain Bursts',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Long, high-entropy strings carry encoded data outward inside query names.',
        nodeLabels: ['Host', 'Random Sub', 'Auth NS', 'Encoded Data'],
        statusLabel: 'High Entropy',
        statusTone: 'warning',
        narration:
          'In DNS tunneling, software stuffs scrambled chunks of data inside unusually long subdomain strings aimed at an external domain.',
        perspectiveNotes: {
          beginner: 'Asking for gibberish street names passes secret notes past the firewall.',
          technical: 'Long Base32/hex labels drive Shannon entropy and unique-subdomain ratios up.',
          redteam: 'Harmless test strings confirm whether egress logs catch long labels.',
          blueteam: 'Rank root domains by unique child-label count per hour.',
          executive: 'Catches quiet data exfiltration even when web uploads are blocked.',
        },
      },
      {
        id: 'dns-3',
        index: 2,
        title: 'Clockwork Beacon Timing',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Regular repeating intervals reveal automated check-ins.',
        nodeLabels: ['t = 60s', 't = 120s', 't = 180s', 'Beacon Score'],
        statusLabel: 'Beaconing Flagged',
        statusTone: 'critical',
        narration:
          'Unlike sporadic human clicks, compromised software calls home on steady rhythmic schedules—even tiny jitter leaves a statistical heartbeat.',
        perspectiveNotes: {
          beginner: 'A metronome tick stands out instantly inside random crowd noise.',
          technical: 'Measure inter-arrival variance across low-prevalence domains.',
          redteam: 'Assess whether timing-based analytics flag periodic test beacons.',
          blueteam: 'Pivot immediately from flagged source IP to the owning process.',
          executive: 'Interrupts attacker command links before larger stages run.',
        },
      },
      {
        id: 'dns-4',
        index: 3,
        title: 'Resolver Block & Sinkhole',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Protective DNS redirects the domain safely to an internal sinkhole.',
        nodeLabels: ['Query Blocked', 'Sinkhole IP', 'Host Flagged', 'SOC Ticket'],
        statusLabel: 'Channel Severed',
        statusTone: 'warning',
        narration:
          'Blocking or sinkholing the suspicious domain cuts the hidden channel immediately while showing defenders exactly which machines tried to reach it.',
        perspectiveNotes: {
          beginner: 'Removing the bogus number from the phone book stops the coded calls.',
          technical: 'Sinkhole responses preserve attribution without permitting real egress.',
          redteam: 'Confirm endpoints cannot bypass controls using rogue external DNS.',
          blueteam: 'Isolate every endpoint caught querying the sinkholed domain.',
          executive: 'One policy update protects every office globally in seconds.',
        },
      },
      {
        id: 'dns-5',
        index: 4,
        title: 'Egress DNS Hardened',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Direct port 53 bypassed traffic denied; protective DNS enforced.',
        nodeLabels: ['Firewall', 'Corp DNS Only', 'Entropy Rule', 'Protected'],
        statusLabel: 'Protected',
        statusTone: 'protected',
        narration:
          'Locking outbound port 53 strictly to monitored resolvers keeps DNS fast for legitimate apps while shutting down covert tunneling permanently.',
        perspectiveNotes: {
          beginner: 'Keeping one monitored front door makes future tricks easy to spot.',
          technical: 'Pair egress port 53 restriction with continuous entropy alerting.',
          redteam: 'Verify residual egress paths remain closed during retests.',
          blueteam: 'Tune allowlists quarterly for legitimate high-entropy cloud services.',
          executive: 'Strong foundational hygiene across hybrid and remote teams.',
        },
      },
    ],
    codeComparison: {
      title: 'DNS Egress Control: Unrestricted vs. Monitored Resolver Only',
      language: 'text',
      vulnerableLabel: 'Permissive Direct DNS Egress',
      vulnerableSnippet: `ALLOW udp/tcp WORKSTATIONS -> any port 53
# Allows hidden lookups bypassing corporate logs`,
      secureLabel: 'Hardened Protective DNS Policy',
      secureSnippet: `ALLOW udp/tcp WORKSTATIONS -> CORP_PROTECTIVE_DNS port 53
DENY  udp/tcp WORKSTATIONS -> any port 53 (log_egress_bypass)
ALERT: unique_subdomains_per_root > 100 in 10m && entropy > 3.8`,
      explanation:
        'Forcing all endpoints through a monitored protective DNS resolver eliminates blind spots and powers high-confidence tunneling detection.',
    },
    quiz: [
      {
        question: 'Which feature makes DNS tunneling attractive for covert channels?',
        options: [
          'DNS carries large HD video streams natively',
          'DNS lookups are permitted outward on almost every network because normal browsing depends on them',
          'DNS automatically encrypts every file on disk',
          'DNS eliminates the need for IP addresses',
        ],
        correctIndex: 1,
        rationale:
          'Networks rarely block DNS entirely, so attackers try encoding small payloads inside subdomain queries unless egress DNS is inspected and restricted.',
      },
      {
        question: 'What statistical property highlights encoded data hidden inside DNS subdomain names?',
        options: [
          'Very short names like "www"',
          'Unusually long labels with high Shannon entropy (random-looking characters)',
          'Queries returning normal cached responses',
          'Requests happening only once per month',
        ],
        correctIndex: 1,
        rationale:
          'Random-looking encoded blobs exhibit much higher character entropy and length than human-readable hostnames.',
      },
    ],
  },

  // ===================== NETWORK SECURITY ENGINEER (+3) =====================
  {
    id: 'firewall-stateful-inspection',
    roleId: 'network-engineer',
    order: 4,
    title: 'Firewall Rule Design & Stateful Inspection',
    subtitle:
      'Architect clean default-deny firewall policies that track active connection state and prevent shadow rule drift.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Test firewall rule changes in staging or maintenance windows using approved change control so legitimate traffic is never disrupted.',
    keyTerms: [
      {
        term: 'Stateful Inspection',
        definition:
          'Tracking active TCP/UDP connection tables so reply packets are allowed automatically only when matching an approved session.',
      },
      {
        term: 'Default Deny',
        definition:
          'Ending every firewall policy with an explicit drop/log rule so anything not intentionally permitted is blocked.',
      },
      {
        term: 'Rule Shadowing',
        definition:
          'Ordering mistake where a broad rule higher up prevents a more specific rule below it from ever matching.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A receptionist who remembers who walked out before letting them back in',
        explanation:
          'A simple list-checker only asks "Is this visitor allowed?" without context. A stateful firewall remembers conversations: if an employee stepped out to grab a delivery, the firewall lets that exact reply back in—while turning away strangers claiming they were invited.',
        keyPoints: [
          'Always end rulebooks with "block everything else" (default deny).',
          'Rule order matters—firewalls stop at the very first matching line.',
          'Clean out expired temporary rules regularly so clutter hides no holes.',
        ],
        analogyOrExample:
          'An apartment intercom buzzes back only the delivery you ordered—never random callers knocking an hour later.',
        actionChecklist: [
          'Place specific deny/allow rules above broader fallback entries.',
          'Attach an owner name, business reason, and review date to every rule.',
          'Log dropped unexpected traffic so silent scanning stands out cleanly.',
        ],
      },
      technical: {
        headline: 'First-match evaluation, conntrack tables, and egress containment',
        explanation:
          'Stateful firewalls maintain a `conntrack` state table (NEW, ESTABLISHED, RELATED, INVALID). Inbound replies bypass re-opening static high ports because they match an active tuple (`src_ip, src_port, dst_ip, dst_port, proto`). Effective rulebases enforce explicit source/dest CIDR, minimal ports, outbound egress restrictions, and periodic dead-rule pruning.',
        keyPoints: [
          'Block `INVALID` state packets early to drop malformed scans cheaply.',
          'Avoid `any -> any` allow rules—even temporarily in troubleshooting.',
          'Monitor hit counts to prune stale unused rules every quarter.',
        ],
        analogyOrExample:
          'Leaving a broad rule permitting port 22 from `0.0.0.0/0` above a tighter admin rule silently shadows the protection beneath it.',
        actionChecklist: [
          'Audit firewall rulesets via automated policy linters before deployment.',
          'Enforce outbound egress rules on server subnets, not just inbound rules.',
          'Require peer review and automatic expiry tags on temporary exceptions.',
        ],
      },
      redteam: {
        headline: 'Spotting overly broad egress rules and forgotten admin exposures',
        explanation:
          'External and internal network tests quickly reveal rulebase drift: forgotten management ports exposed to the internet, shadowed rules failing to restrict traffic, or wide-open server egress letting test hosts call outward arbitrarily.',
        keyPoints: [
          'Verify whether public services expose unnecessary secondary admin interfaces.',
          'Test egress filtering to confirm servers reach only approved repositories/APIs.',
          'Document exact misordered rules so network engineers fix root ordering cleanly.',
        ],
        analogyOrExample:
          'A single forgotten staging allow rule often becomes the easiest path into a tightly designed production perimeter.',
        actionChecklist: [
          'Scan strictly approved target IP ranges during authorized engagements.',
          'Check both IPv4 and IPv6 rule parity—IPv6 policies often lag behind.',
          'Include clean CIDR-scoped replacement rules inside findings.',
        ],
      },
      blueteam: {
        headline: 'Clean telemetry from default-deny logging and rule-change tracking',
        explanation:
          'A tidy ruleset turns firewall logs into crystal-clear alerts. Track every rule modification via version control (firewall-as-code), alert on unauthorized `any/any` edits, and correlate repeated dropped probes against internal hosts.',
        keyPoints: [
          'Store firewall policies in Git so every edit records who approved it and why.',
          'Alert immediately on rules opening SSH/RDP/DB ports to `0.0.0.0/0`.',
          'Keep IPv4 and IPv6 rulebases synchronized automatically.',
        ],
        analogyOrExample:
          'When a rule policy lives in version control, an unexpected public opening is caught in code review before deployment.',
        actionChecklist: [
          'Review zero-hit and expiring temporary rules every 90 days.',
          'Tag high-value firewall drop events into SIEM dashboards.',
          'Test emergency block-IP workflows cleanly before incidents occur.',
        ],
      },
      executive: {
        headline: 'Preventing accidental exposure from years of undocumented exceptions',
        explanation:
          'Most perimeter failures stem not from broken firewall hardware, but from years of hurried "temporary" allow rules nobody ever deleted. Treating firewall policy like clean auditable change-controlled code reduces audit findings and keeps boundaries predictable.',
        keyPoints: [
          'Rulebase hygiene directly reduces external exposure and compliance findings.',
          'Automated expiry dates prevent short-term fixes from becoming permanent risks.',
          'Egress filtering limits impact if an internal server is ever compromised.',
        ],
        analogyOrExample:
          'A neat circuit-breaker panel labeled clearly makes emergencies calm; unlabeled wires risk outages.',
        actionChecklist: [
          'Mandate business justification and expiry dates for every firewall exception.',
          'Schedule semi-annual independent reviews of internet-exposed rulebases.',
          'Verify IPv6 policies meet the exact same security bar as IPv4.',
        ],
      },
    },
    scenes: [
      {
        id: 'fw-1',
        index: 0,
        title: 'First-Match Policy Lookup',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Incoming packet checks rules top to bottom until the first match.',
        nodeLabels: ['Packet In', 'Rule 1..N', 'First Match', 'Action'],
        statusLabel: 'Evaluating Rules',
        statusTone: 'nominal',
        narration:
          'Firewalls read rules from top to bottom and stop at the very first match—making careful ordering essential.',
        perspectiveNotes: {
          beginner: 'It follows the first instruction on the checklist that fits.',
          technical: 'Tuple match checks src/dst IP, port, protocol, and state.',
          redteam: 'Misordered broad rules often shadow stricter restrictions below.',
          blueteam: 'Automate rule-shadow detection inside CI policy checks.',
          executive: 'Clean policy structure cuts audit errors and outage mistakes.',
        },
      },
      {
        id: 'fw-2',
        index: 1,
        title: 'Stateful Session Tracking',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Approved outbound request enters the connection state table.',
        nodeLabels: ['Internal Host', 'State Table', 'Web Server', 'Reply Allowed'],
        statusLabel: 'Tracked Session',
        statusTone: 'nominal',
        narration:
          'When an approved request leaves, the stateful firewall records that conversation so only matching return packets are waved back through.',
        perspectiveNotes: {
          beginner: 'The guard remembers you walked out and lets your exact delivery back in.',
          technical: 'Conntrack permits ESTABLISHED replies without static open high ports.',
          redteam: 'Verify unsolicited inbound packets matching no session drop cleanly.',
          blueteam: 'Monitor state-table utilization during traffic surges.',
          executive: 'Stronger protection with simpler, smaller rule lists.',
        },
      },
      {
        id: 'fw-3',
        index: 2,
        title: 'Shadowed Rule Risk',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'An old broad allow rule lets unintended admin access slip through.',
        nodeLabels: ['Internet Probe', 'Broad Rule', 'SSH Open', 'Shadowed Deny'],
        statusLabel: 'Policy Leak',
        statusTone: 'critical',
        narration:
          'Trouble hits when a forgotten "temporary" rule sits above stricter policies, silently allowing public access to sensitive admin ports.',
        perspectiveNotes: {
          beginner: 'Leaving a sticky note saying "let everyone in" overrides the lock below.',
          technical: 'Shadowed rules never trigger because the broad top rule matched first.',
          redteam: 'Flag forgotten public management ports immediately during recon.',
          blueteam: 'Alert on any policy opening 22, 3389, or DB ports to 0.0.0.0/0.',
          executive: 'Expiring exceptions stops small favors from becoming permanent risks.',
        },
      },
      {
        id: 'fw-4',
        index: 3,
        title: 'Default Deny Fallback',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Unmatched traffic hits the final explicit drop-and-log rule.',
        nodeLabels: ['Unknown Flow', 'No Allow', 'Default Deny', 'SIEM Log'],
        statusLabel: 'Dropped Safely',
        statusTone: 'warning',
        narration:
          'Every traffic flow not explicitly listed falls cleanly into the final default-deny rule, getting dropped and logged for visibility.',
        perspectiveNotes: {
          beginner: 'If your name isn’t on the approved list, the door stays closed.',
          technical: 'Explicit deny-all prevents unintended pass-through on policy edits.',
          redteam: 'Verify unapproved ports time out or drop cleanly on both v4 and v6.',
          blueteam: 'Dropped scans reveal reconnaissance right away.',
          executive: 'Predictable security posture aligned with major compliance frameworks.',
        },
      },
      {
        id: 'fw-5',
        index: 4,
        title: 'Version-Controlled Hygiene',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Peer-reviewed rules with expiry dates stay clean over time.',
        nodeLabels: ['Git Policy', 'Peer Review', 'Expiry Tag', 'Protected'],
        statusLabel: 'Policy Clean',
        statusTone: 'protected',
        narration:
          'Managing firewall rules like code with peer review, hit-count pruning, and expiry tags keeps perimeters clean year after year.',
        perspectiveNotes: {
          beginner: 'Clean, labeled rules stay easy to audit and hard to break.',
          technical: 'CI linters catch shadowing, IPv6 drift, and wildcard mistakes pre-deploy.',
          redteam: 'Re-scans show crisp minimal surface area.',
          blueteam: 'Every change maps directly to a ticket and owner.',
          executive: 'Audit evidence generated automatically with zero manual scrambling.',
        },
      },
    ],
    codeComparison: {
      title: 'Firewall Policy: Permissive vs. Scoped Default-Deny',
      language: 'text',
      vulnerableLabel: 'Risky Permissive Policy',
      vulnerableSnippet: `ALLOW tcp 0.0.0.0/0 -> APP_SUBNET port 22,443,5432
ALLOW tcp APP_SUBNET -> 0.0.0.0/0 port any`,
      secureLabel: 'Scoped Stateful Default-Deny Policy',
      secureSnippet: `ALLOW tcp 0.0.0.0/0 -> WEB_LB port 443 (HTTPS)
ALLOW tcp ADMIN_BASTION -> APP_SUBNET port 22 (SSH)
ALLOW state ESTABLISHED,RELATED (return replies)
ALLOW tcp APP_SUBNET -> APPROVED_APIS port 443 (egress)
DENY  any -> any (log)`,
      explanation:
        'Removing public SSH/database exposure, restricting outbound egress, and closing with explicit deny-all enforces true perimeter discipline.',
    },
    quiz: [
      {
        question: 'What happens in a firewall rulebase when a broad allow rule sits above a specific deny rule?',
        options: [
          'The deny rule automatically overrides everything',
          'The broad allow rule matches first, shadowing the stricter rule below it',
          'Both rules cancel each other out safely',
          'The firewall reboots continuously',
        ],
        correctIndex: 1,
        rationale:
          'Most firewalls evaluate rules top-to-bottom on first-match semantics, so specific restrictions must precede broader rules.',
      },
      {
        question: 'Why should servers also enforce outbound (egress) firewall restrictions?',
        options: [
          'To slow down employee downloads',
          'To limit data exfiltration and outbound callbacks if an internal server is compromised',
          'Because inbound rules only work on UDP',
          'To replace TLS encryption',
        ],
        correctIndex: 1,
        rationale:
          'Restricting outbound egress stops compromised workloads from freely downloading tools or leaking data to arbitrary hosts.',
      },
    ],
  },
  {
    id: 'vpn-wireguard-split-tunnel',
    roleId: 'network-engineer',
    order: 5,
    title: 'VPN Tunneling (WireGuard / IPsec) & Split-Tunnel Risks',
    subtitle:
      'Protect remote traffic across untrusted networks while balancing full-tunnel visibility against split-tunnel performance.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Deploy and audit VPN tunnels strictly with organizational authorization and adhere to local privacy laws regarding corporate traffic inspection.',
    keyTerms: [
      {
        term: 'WireGuard',
        definition:
          'Modern, minimal VPN protocol built around ChaCha20-Poly1305 encryption, Curve25519 keys, and fast roaming.',
      },
      {
        term: 'Split Tunneling',
        definition:
          'Routing only corporate internal destinations through the VPN while sending general web traffic straight to the local ISP.',
      },
      {
        term: 'Full Tunnel',
        definition:
          'Sending all device network traffic through the encrypted VPN gateway so corporate security filters inspect everything.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A private sealed expressway connecting your laptop back to the office',
        explanation:
          'On airport or café Wi-Fi, a VPN wraps your network traffic inside a locked tunnel before it leaves your device. With a full tunnel, every website passes through office security first. With split tunneling, only work files use the tunnel while video calls go direct—faster, but needing extra laptop protection.',
        keyPoints: [
          'Encrypted tunnels shield traffic from local Wi-Fi eavesdroppers.',
          'Split tunneling improves speed but skips office firewalls for general browsing.',
          'Strong authentication (MFA) must guard every VPN entry point.',
        ],
        analogyOrExample:
          'An armored courier carries internal company memos while regular magazines travel through the standard mailbox.',
        actionChecklist: [
          'Pair VPN login with phishing-resistant MFA and device posture checks.',
          'Keep VPN gateway appliances patched promptly—they sit right on the internet.',
          'Ensure laptop endpoint security stays active whenever split tunneling is enabled.',
        ],
      },
      technical: {
        headline: 'Cryptokey routing, IPsec IKEv2 vs. WireGuard, and DNS leak prevention',
        explanation:
          'IPsec negotiates security associations via IKEv2 with ESP encapsulation, while WireGuard maps peer public keys directly to allowed IP subnets (`AllowedIPs`), silencing unauthenticated probes completely. Regardless of protocol, misconfigured split tunnels risk DNS leaks or allowing compromised home LAN devices to bridge into corporate subnets.',
        keyPoints: [
          'Enforce tight `AllowedIPs` / traffic selectors instead of exposing whole internal supernets.',
          'Prevent DNS leaks by routing internal domain lookups strictly across the tunnel.',
          'Treat internet-facing VPN appliances as tier-0 patch targets with tight rate limits.',
        ],
        analogyOrExample:
          'WireGuard stays invisible to port scanners because it ignores any packet lacking a valid cryptographic handshake.',
        actionChecklist: [
          'Rotate peer keys cleanly and revoke departed device keys immediately.',
          'Restrict VPN pools to required app subnets via internal firewalls.',
          'Audit DNS resolution paths from remote test clients on both full and split configs.',
        ],
      },
      redteam: {
        headline: 'Checking VPN gateway exposure, auth strength, and internal reachability',
        explanation:
          'VPN appliances are prime perimeter targets. Authorized tests inspect patch levels, MFA enforcement, legacy weak IKE/SSL modes, and whether connecting as one low-privilege remote user unexpectedly grants access to entire internal data centers.',
        keyPoints: [
          'Confirm split-tunnel laptops cannot bridge local home subnet infections into corporate LANs.',
          'Check for stale contractor VPN accounts still holding active certificates.',
          'Test whether device revocation ends an active VPN session right away.',
        ],
        analogyOrExample:
          'One unpatched SSL-VPN appliance with single-factor auth often opens direct internal access without any phishing needed.',
        actionChecklist: [
          'Verify only explicitly approved endpoints are scanned during assessments.',
          'Audit password-only legacy groups or forgotten vendor VPN profiles.',
          'Recommend transitioning broad VPN access toward identity-aware app proxies.',
        ],
      },
      blueteam: {
        headline: 'Telemetry hygiene, rapid gateway patching, and impossible-travel alerts',
        explanation:
          'VPN logs offer gold-standard remote visibility. Monitor failed logins, unusual geographic switches, concurrent sessions from distant IPs, and outdated client versions. Patch VPN gateways under emergency SLAs whenever critical CVEs drop.',
        keyPoints: [
          'Forward VPN auth and tunnel-assigned IP logs straight to SIEM.',
          'Pair VPN login with endpoint posture compliance before granting tunnel IP.',
          'Disable unused local web-admin consoles on VPN hardware completely.',
        ],
        analogyOrExample:
          'Correlating a user’s assigned VPN IP with internal server logs ties every action back cleanly to a verified identity.',
        actionChecklist: [
          'Alert on simultaneous logins for one user from two distant countries.',
          'Keep automatic patch tracking subscribed to your VPN vendor advisories.',
          'Audit inactive VPN accounts monthly and disable dormant access.',
        ],
      },
      executive: {
        headline: 'Balancing remote employee speed with strong perimeter safety',
        explanation:
          'Remote and hybrid work depend on dependable connectivity. Modern tunnels paired with endpoint security let employees work smoothly without choking central bandwidth—while MFA and fast gateway patching protect one of your company’s highest-profile front doors.',
        keyPoints: [
          'Internet-facing VPN gateways demand rapid emergency patch budgets.',
          'Cloud-hosted identity proxies steadily replace bulky legacy VPN concentrators.',
          'Clear split-tunnel decisions balance video-call quality against visibility needs.',
        ],
        analogyOrExample:
          'Investing in smart express lanes keeps remote teams productive while keeping locks tight.',
        actionChecklist: [
          'Mandate MFA and healthy-device checks for 100% of remote access.',
          'Prioritize VPN gateway patching within strict 24–72 hour critical SLAs.',
          'Evaluate phased migration from flat VPNs toward zero-trust app access.',
        ],
      },
    },
    scenes: [
      {
        id: 'vpn-1',
        index: 0,
        title: 'Remote Device on Public Wi-Fi',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Untrusted café or airport network exposes unencrypted traffic.',
        nodeLabels: ['Laptop', 'Public Wi-Fi', 'Local Router', 'Internet'],
        statusLabel: 'Untrusted Link',
        statusTone: 'warning',
        narration:
          'Working from public Wi-Fi puts everyday traffic on a shared local network where bystanders might snoop or tamper with unencrypted links.',
        perspectiveNotes: {
          beginner: 'Using shared Wi-Fi is like working in a busy open café.',
          technical: 'Local Layer-2 peers sit between the laptop and upstream gateway.',
          redteam: 'Ensure remote endpoints fail closed without leaking plaintext traffic.',
          blueteam: 'Keep device firewall and EDR active even before VPN connects.',
          executive: 'Hybrid work requires reliable protection outside office walls.',
        },
      },
      {
        id: 'vpn-2',
        index: 1,
        title: 'Encrypted Tunnel Handshake',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Mutual key exchange + MFA establishes WireGuard or IPsec tunnel.',
        nodeLabels: ['MFA Auth', 'Key Exchange', 'Tunnel Up', 'VPN Gateway'],
        statusLabel: 'Tunnel Active',
        statusTone: 'nominal',
        narration:
          'After checking MFA and device health, the laptop and VPN gateway complete a cryptographic handshake and wrap traffic inside an encrypted tunnel.',
        perspectiveNotes: {
          beginner: 'A sealed private lane opens straight back to the office.',
          technical: 'WireGuard uses Curve25519 + ChaCha20-Poly1305; IPsec uses IKEv2/ESP.',
          redteam: 'Confirm single-factor legacy VPN profiles do not exist.',
          blueteam: 'Log tunnel-assigned IPs alongside authenticated usernames.',
          executive: 'MFA closes the most common VPN credential-stuffing path.',
        },
      },
      {
        id: 'vpn-3',
        index: 2,
        title: 'Split vs. Full Routing Choice',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Work apps enter tunnel; public video may route direct if split.',
        nodeLabels: ['Work Traffic', 'Tunnel Route', 'Public Web', 'Direct ISP'],
        statusLabel: 'Routing Split',
        statusTone: 'warning',
        narration:
          'Full tunneling inspects all traffic centrally, while split tunneling sends heavy public calls direct—requiring strong local laptop security.',
        perspectiveNotes: {
          beginner: 'Send company mail through the armored van; public videos go direct.',
          technical: 'Configure AllowedIPs and internal DNS zones cleanly to stop leaks.',
          redteam: 'Verify split routing cannot expose internal subnets to untrusted LANs.',
          blueteam: 'Ensure protective DNS runs on laptops even when off-tunnel.',
          executive: 'Smooth performance keeps teams happy without skipping protection.',
        },
      },
      {
        id: 'vpn-4',
        index: 3,
        title: 'Internal Access Scoped',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Firewall scopes the tunnel strictly to approved internal applications.',
        nodeLabels: ['VPN IP', 'Internal FW', 'Approved App', 'DB Blocked'],
        statusLabel: 'Scoped Access',
        statusTone: 'nominal',
        narration:
          'Rather than unlocking the whole internal data center, internal firewall rules limit each remote user strictly to the systems their job needs.',
        perspectiveNotes: {
          beginner: 'Opening the office door leads to your desk, not every vault.',
          technical: 'Map SSO role groups to tightly scoped destination subnets.',
          redteam: 'Flat VPN pools remain one of the easiest internal pivot paths.',
          blueteam: 'Review inactive VPN access monthly to trim stale rights.',
          executive: 'Prevents contractor or remote accounts from widening blast radius.',
        },
      },
      {
        id: 'vpn-5',
        index: 4,
        title: 'Patched & Monitored Edge',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Fast patching, posture checks, and impossible-travel alerts stay active.',
        nodeLabels: ['Patch SLA', 'Posture Check', 'SIEM Alerts', 'Protected'],
        statusLabel: 'Edge Secure',
        statusTone: 'protected',
        narration:
          'Continuous gateway patching, active posture verification, and geographic anomaly alerts keep remote entryways fast and dependable.',
        perspectiveNotes: {
          beginner: 'Keeping the armored lane inspected ensures safe travel every day.',
          technical: 'Correlate gateway logs with endpoint risk scores continuously.',
          redteam: 'Periodic checks confirm no stale admin portals sit exposed.',
          blueteam: 'Receive instant paging on suspicious distant concurrent logins.',
          executive: 'Balanced speed, resilience, and predictable governance.',
        },
      },
    ],
    codeComparison: {
      title: 'WireGuard Peer Scope: Broad Wildcard vs. Scoped Subnet',
      language: 'ini',
      vulnerableLabel: 'Over-Broad VPN Subnet Access',
      vulnerableSnippet: `[Peer]
PublicKey = <employee-device-key>
AllowedIPs = 10.0.0.0/8   # Whole corporate internal range`,
      secureLabel: 'Scoped Remote App Access',
      secureSnippet: `[Peer]
PublicKey = <employee-device-key>
AllowedIPs = 10.20.14.0/24  # Approved engineering app subnet only
PersistentKeepalive = 25`,
      explanation:
        'Constraining peer `AllowedIPs` combined with matching gateway firewall rules prevents a single remote device from reaching unrelated internal networks.',
    },
    quiz: [
      {
        question: 'What is the main trade-off of enabling split tunneling on a corporate VPN?',
        options: [
          'It disables all passwords on laptops',
          'General web traffic moves faster directly via the user’s ISP, but bypasses centralized VPN firewall inspection',
          'It permanently erases local files',
          'It blocks internal company websites completely',
        ],
        correctIndex: 1,
        rationale:
          'Split tunneling improves bandwidth and video-call latency, so organizations compensate with strong endpoint security and protective DNS on the laptop.',
      },
      {
        question: 'Why must internet-facing VPN appliances receive rapid emergency patching?',
        options: [
          'Because they run user spreadsheets',
          'They sit directly on the public internet and a single flaw can grant direct internal access',
          'They expire every 24 hours automatically',
          'Patching reduces Wi-Fi signal strength',
        ],
        correctIndex: 1,
        rationale:
          'VPN gateways bridge the public internet straight into internal networks, making critical CVEs against them top exploitation targets.',
      },
    ],
  },
  {
    id: 'arp-spoofing-switch-security',
    roleId: 'network-engineer',
    order: 6,
    title: 'ARP Spoofing & Switch Port Security (DAI)',
    subtitle:
      'Stop local-network impersonation attacks inside offices by hardening Layer-2 switches with DHCP Snooping and Dynamic ARP Inspection.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Practice Layer-2 ARP and switch hardening concepts strictly inside isolated virtual labs—never spoof ARP frames on live shared networks.',
    keyTerms: [
      {
        term: 'ARP',
        definition:
          'Address Resolution Protocol mapping an IP address to a physical network card (MAC) address on a local LAN segment.',
      },
      {
        term: 'Dynamic ARP Inspection',
        definition:
          'Switch feature that drops forged ARP replies contradicting the verified DHCP snooping binding table.',
      },
      {
        term: '802.1X',
        definition:
          'Port-based network access control verifying user or device certificates before unlocking a switch port.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stopping someone inside a classroom from claiming to be the teacher’s desk',
        explanation:
          'Computers on the same office floor shout "Who has the router’s address?" and trust the first answer shouted back. ARP spoofing is someone yelling "I’m the router!" so everyone hands them their mail first. Smart office switches verify answers against the official seating chart and ignore fakes.',
        keyPoints: [
          'Classic ARP was built on trust with zero built-in verification.',
          'Local impersonation can interrupt traffic or eavesdrop on unencrypted protocols.',
          'Managed switches solve this cleanly using snooping and inspection checks.',
        ],
        analogyOrExample:
          'A seating monitor refuses to pass homework forward unless it goes to the verified teacher’s chair.',
        actionChecklist: [
          'Enable DHCP Snooping and Dynamic ARP Inspection on office access switches.',
          'Disable unused wall jacks and authenticate devices with 802.1X.',
          'Always use end-to-end TLS/HTTPS so even intercepted frames stay private.',
        ],
      },
      technical: {
        headline: 'Binding tables, untrusted access ports, and port-security limits',
        explanation:
          'Enable DHCP Snooping with uplinks marked `trusted` and user jacks marked `untrusted`. The switch records validated `(MAC, IP, VLAN, Port)` bindings. Dynamic ARP Inspection (DAI) then inspects every ARP frame entering untrusted ports against that table, dropping spoofed replies instantly while rate-limiting floods.',
        keyPoints: [
          'Static IP devices require explicit static ARP ACL entries before enabling DAI.',
          'Combine DAI with `BPDU Guard` and MAC address limits on wall ports.',
          'Pair Layer-2 hardening with client isolation on guest Wi-Fi SSIDs.',
        ],
        analogyOrExample:
          'If port Gi1/0/14 tries advertising the default gateway’s IP via ARP, DAI drops the frame immediately and raises an SNMP/syslog alert.',
        actionChecklist: [
          'Mark switch uplinks to authorized DHCP servers as `trusted` before flipping DAI on.',
          'Add static bindings for printers, servers, or APs not using DHCP.',
          'Enable client isolation on visitor/guest wireless networks.',
        ],
      },
      redteam: {
        headline: 'Evaluating physical drop security and Layer-2 segmentation',
        explanation:
          'During authorized onsite assessments, testers inspect whether plugging into an unused lobby jack yields DHCP access, allows rogue broadcast spoofing, or reaches internal servers directly. Demonstrating missing port controls justifies 802.1X and DAI rollouts.',
        keyPoints: [
          'Lobby and conference-room jacks frequently bypass normal office security.',
          'Check whether guest Wi-Fi permits peer-to-peer visibility.',
          'Validate findings gently without disrupting legitimate office users.',
        ],
        analogyOrExample:
          'Confirming an open conference-room port grants internal subnet reach highlights why unused jacks belong disabled.',
        actionChecklist: [
          'Perform onsite jack checks solely under written physical-testing scope.',
          'Never poison real employee ARP caches during assessments.',
          'Provide clear switch-hardening templates for access closets.',
        ],
      },
      blueteam: {
        headline: 'Monitoring DAI drops, rogue DHCP alerts, and guest isolation',
        explanation:
          'Once switches enforce binding validation, Layer-2 tampering immediately produces clean syslog entries showing the exact switch port, VLAN, and offending MAC address—letting IT locate misbehaving or plugged-in rogue hardware in seconds.',
        keyPoints: [
          'Alert on repeated DAI invalid-ARP drops originating from one closet port.',
          'Enable err-disable recovery carefully with clear ticketing.',
          'Separate corporate, IoT, and guest VLANs cleanly.',
        ],
        analogyOrExample:
          'Switch alerts point right to "Floor 3, Jack B12" instead of forcing a campus-wide cable hunt.',
        actionChecklist: [
          'Forward switch security syslog events into the central SIEM.',
          'Audit static IP inventories before rolling DAI to new buildings.',
          'Test guest VLAN isolation quarterly.',
        ],
      },
      executive: {
        headline: 'Securing physical offices, conference rooms, and shared Wi-Fi safely',
        explanation:
          'Even as teams embrace the cloud, physical office networks remain essential—especially lobby jacks, printers, and visitor Wi-Fi. Modern managed-switch defaults keep visitors separated from corporate devices with low ongoing maintenance.',
        keyPoints: [
          'Guest Wi-Fi isolation keeps visitor laptops completely separate from company tools.',
          'HTTPS everywhere protects data even when employees travel on untrusted networks.',
          'Standardizing switch templates prevents gaps across regional branch offices.',
        ],
        analogyOrExample:
          'Giving guests a separate lobby waiting area protects private office floors effortlessly.',
        actionChecklist: [
          'Confirm all branch offices enforce guest/corporate Wi-Fi separation.',
          'Disable unused public-area wall ports by default.',
          'Include physical network hygiene in annual site security checks.',
        ],
      },
    },
    scenes: [
      {
        id: 'arp-1',
        index: 0,
        title: 'Normal ARP Broadcast',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Workstation asks the local LAN which MAC owns the gateway IP.',
        nodeLabels: ['Workstation', 'Broadcast', 'Gateway', 'Valid MAC'],
        statusLabel: 'Normal Lookup',
        statusTone: 'nominal',
        narration:
          'On a local office network, a device broadcasts an ARP question asking which physical address belongs to the router’s IP.',
        perspectiveNotes: {
          beginner: 'Calling out "Which desk belongs to the front office?"',
          technical: 'ARP is stateless and accepts unsolicited replies by default.',
          redteam: 'Legacy flat VLANs make local trust assumptions easy to spot.',
          blueteam: 'Segment corporate, IoT, and guest devices onto separate VLANs.',
          executive: 'Good switch defaults keep shared offices orderly and safe.',
        },
      },
      {
        id: 'arp-2',
        index: 1,
        title: 'Forged Reply Attempt',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Untrusted port sends a bogus ARP claim impersonating the router.',
        nodeLabels: ['Rogue Port', 'Fake Reply', 'Poisoned Cache', 'Intercept Risk'],
        statusLabel: 'Spoof Detected',
        statusTone: 'critical',
        narration:
          'Without protection, a rogue device plugged into the same LAN replies first claiming to be the router, redirecting nearby traffic.',
        perspectiveNotes: {
          beginner: 'Someone jumps up and falsely claims "I’m the teacher’s desk!"',
          technical: 'Gratuitous ARP overwrites neighboring endpoint IP-to-MAC caches.',
          redteam: 'Only demonstrate inside isolated virtual labs with zero impact.',
          blueteam: 'HTTPS protects payload confidentiality, while DAI stops redirection.',
          executive: 'Unprotected conference jacks invite easy local disruption.',
        },
      },
      {
        id: 'arp-3',
        index: 2,
        title: 'DHCP Snooping Table',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Switch records legitimate IP/MAC/port leases on trusted uplinks.',
        nodeLabels: ['Trusted DHCP', 'Snooping Log', 'IP + MAC', 'Bound Port'],
        statusLabel: 'Table Built',
        statusTone: 'nominal',
        narration:
          'With DHCP Snooping enabled, the switch builds an official binding chart recording which IP truly belongs on every wall port.',
        perspectiveNotes: {
          beginner: 'The monitor writes down the official seating chart as desks fill.',
          technical: 'Only trusted uplinks may send DHCP offer/ack responses.',
          redteam: 'Stops rogue DHCP servers from handing out fake gateways.',
          blueteam: 'Add explicit static bindings for printers and non-DHCP gear.',
          executive: 'Provides clean inventory visibility across every office floor.',
        },
      },
      {
        id: 'arp-4',
        index: 3,
        title: 'DAI Drops Forged Frame',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Dynamic ARP Inspection rejects replies contradicting the chart.',
        nodeLabels: ['Bogus ARP', 'DAI Check', 'Mismatch Drop', 'Syslog Alert'],
        statusLabel: 'Frame Dropped',
        statusTone: 'warning',
        narration:
          'When a port claims an IP it does not own, Dynamic ARP Inspection drops the frame instantly and alerts network engineers to the exact jack.',
        perspectiveNotes: {
          beginner: 'The seating monitor rejects the fake claim right at the source.',
          technical: 'Invalid ARP packets drop at hardware speed without touching neighbors.',
          redteam: 'Confirms spoofing attacks fail completely on hardened switches.',
          blueteam: 'Logs identify exact closet switch, port, and MAC immediately.',
          executive: 'Fast localization cuts troubleshooting time to minutes.',
        },
      },
      {
        id: 'arp-5',
        index: 4,
        title: '802.1X & Guest Isolation',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Unused jacks stay off; devices authenticate cleanly per port.',
        nodeLabels: ['802.1X Auth', 'Port Lock', 'Guest VLAN', 'Protected'],
        statusLabel: 'LAN Hardened',
        statusTone: 'protected',
        narration:
          'Pairing DAI with 802.1X device authentication and isolated guest Wi-Fi closes local Layer-2 threats cleanly across every branch.',
        perspectiveNotes: {
          beginner: 'Only verified company devices plug into private office jacks.',
          technical: 'Combine DAI, DHCP Snooping, BPDU Guard, and MAC limits.',
          redteam: 'Conference jacks now grant zero unauthenticated internal access.',
          blueteam: 'Centralized alerting keeps office closets quietly protected.',
          executive: 'Enterprise-grade office security across every physical location.',
        },
      },
    ],
    codeComparison: {
      title: 'Switch Port Config: Trust-All vs. DHCP Snooping + DAI',
      language: 'text',
      vulnerableLabel: 'Default Unhardened Access Port',
      vulnerableSnippet: `interface GigabitEthernet1/0/14
  switchport mode access
  switchport access vlan 10
  # Accepts rogue DHCP & forged ARP replies`,
      secureLabel: 'Hardened Switch Access Configuration',
      secureSnippet: `ip dhcp snooping vlan 10
ip arp inspection vlan 10
interface GigabitEthernet1/0/14
  switchport access vlan 10
  switchport port-security maximum 2
  ip arp inspection limit rate 15`,
      explanation:
        'Pairing DHCP snooping with Dynamic ARP Inspection validates every ARP claim against trusted lease records and stops rogue local redirection.',
    },
    quiz: [
      {
        question: 'What data source does Dynamic ARP Inspection rely on to spot forged ARP replies?',
        options: [
          'Public social media profiles',
          'The verified DHCP snooping binding table (plus configured static ACLs)',
          'Browser bookmark history',
          'DNS TXT records',
        ],
        correctIndex: 1,
        rationale:
          'DAI validates every untrusted port’s ARP packets against the trusted IP-to-MAC-to-port bindings collected via DHCP snooping.',
      },
      {
        question: 'Which feature keeps visitors on guest Wi-Fi from probing neighboring visitor laptops?',
        options: [
          'Disabling HTTPS',
          'Wireless client isolation',
          'Removing passwords from access points',
          'Sharing one static gateway IP across buildings',
        ],
        correctIndex: 1,
        rationale:
          'Client isolation blocks direct peer-to-peer Layer-2 communication between devices connected to the same guest network.',
      },
    ],
  },

  // ===================== GRC & SECURITY LEAD (+3) =====================
  {
    id: 'compliance-mapping-frameworks',
    roleId: 'grc-lead',
    order: 4,
    title: 'Security Compliance Mapping (SOC 2, ISO 27001, NIST CSF)',
    subtitle:
      'Build one unified control set that satisfies multiple customer and regulatory audits without duplicating work.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Compliance evidence must stay truthful, complete, and unfabricated. Accurate control reporting protects customer trust and legal integrity.',
    keyTerms: [
      {
        term: 'Control Mapping',
        definition:
          'Linking a single internal security safeguard (like enforcing MFA) simultaneously to overlapping requirements across multiple frameworks.',
      },
      {
        term: 'NIST CSF',
        definition:
          'Cybersecurity Framework organizing security capabilities into Govern, Identify, Protect, Detect, Respond, and Recover.',
      },
      {
        term: 'Continuous Evidence',
        definition:
          'Collecting proof automatically from systems (SSO logs, CI scans) rather than scrambling with manual screenshots once a year.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Studying once and passing three overlapping driving tests smoothly',
        explanation:
          'SOC 2, ISO 27001, and NIST CSF sound intimidating, yet they ask mostly the same sensible questions: Do you know your devices? Are logins protected? Can you spot trouble and recover backups? Mapping those questions to one tidy checklist avoids triple the paperwork.',
        keyPoints: [
          'Compliance proves good habits; it does not replace real security engineering.',
          'Most major frameworks overlap heavily across core controls.',
          'Automated evidence keeps audits calm instead of frantic.',
        ],
        analogyOrExample:
          'A single receipt for changing your car’s brakes proves safety to both your insurer and the annual inspection station.',
        actionChecklist: [
          'List your real security controls once inside one master catalog.',
          'Tag each control with the frameworks it satisfies.',
          'Tie evidence collection directly to normal engineering tools.',
        ],
      },
      technical: {
        headline: 'Unified control libraries, automated API evidence, and exception tracking',
        explanation:
          'Build a normalized control matrix mapping technical policies (TLS 1.3, branch protection, immutable backups, quarterly access reviews) to SOC 2 Trust Services Criteria, ISO 27001 Annex A, and NIST CSF subcategories. Automate evidence snapshots via read-only APIs against IdP, cloud posture, and ticketing systems.',
        keyPoints: [
          'Separate policy definitions from technical configuration checks.',
          'Document compensating controls and formal exception expirations cleanly.',
          'Ensure audit artifacts show population completeness, not cherry-picked samples.',
        ],
        analogyOrExample:
          'Exporting PR approval records directly from Git proves code-review compliance continuously with zero spreadsheet pasting.',
        actionChecklist: [
          'Define clear measurable owners for every automated control check.',
          'Preserve historical timestamped evidence snapshots securely.',
          'Flag configuration drift in Slack/ticketing before auditors discover it.',
        ],
      },
      redteam: {
        headline: 'Testing whether real operational security matches paperwork claims',
        explanation:
          'Audits verify paperwork and settings; ethical hackers verify reality. Comparing documented controls against live behavior uncovers gaps—like a written MFA policy missing one forgotten legacy portal—so teams fix reality before an adversary tests it.',
        keyPoints: [
          'Compliance checkboxes never guarantee an environment cannot be breached.',
          'Focus testing on exceptions, newly launched services, and legacy portals.',
          'Tie penetration test findings straight into control remediation trackers.',
        ],
        analogyOrExample:
          'A binder saying "all doors lock" means little if the side loading dock stays propped open for deliveries.',
        actionChecklist: [
          'Scope annual independent penetration testing to match SOC 2 / ISO expectations.',
          'Retest remediated critical findings before auditor sign-off windows.',
          'Verify cloud exceptions documented in GRC truly carry compensating guards.',
        ],
      },
      blueteam: {
        headline: 'Turning daily defensive work into effortless audit-ready evidence',
        explanation:
          'Security operations already produce evidence every day: alert triage logs, endpoint coverage reports, vulnerability SLA charts, and patch runs. Exporting structured monthly summaries keeps audit seasons completely boring for engineers.',
        keyPoints: [
          'Align ticket templates to capture approval, timestamp, and closure proof.',
          'Schedule recurring access reviews alongside normal quarterly sprints.',
          'Keep SIEM retention matched cleanly to regulatory minimums.',
        ],
        analogyOrExample:
          'Saving receipts inside labeled folders each week beats dumping a shoebox on the table in April.',
        actionChecklist: [
          'Automate monthly EDR health and patch compliance exports.',
          'Archive tabletop exercise notes and remediation owners consistently.',
          'Verify offboarding tickets revoke SSO, VPN, and Git access within target SLA.',
        ],
      },
      executive: {
        headline: 'Unlocking enterprise sales while building measurable security discipline',
        explanation:
          'Enterprise customers demand credible proof before signing contracts—making SOC 2 or ISO 27001 direct revenue enablers. Mapping frameworks once prevents audit fatigue and frees security teams to spend time actually reducing risk.',
        keyPoints: [
          'Clean attestations accelerate enterprise procurement cycles noticeably.',
          'Unified control tracking avoids hiring redundant teams for each standard.',
          'Board reporting benefits from plain outcome metrics, not raw checklist counts.',
        ],
        analogyOrExample:
          'A trusted safety certification lets major partners say yes months faster.',
        actionChecklist: [
          'Pick frameworks aligned strictly with customer and regulatory demands.',
          'Fund automated compliance collection instead of manual screenshot chases.',
          'Treat audit findings as inputs to strengthen real engineering resilience.',
        ],
      },
    },
    scenes: [
      {
        id: 'cmp-1',
        index: 0,
        title: 'Overlapping Framework Demands',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'SOC 2, ISO 27001, and NIST CSF ask similar core questions.',
        nodeLabels: ['SOC 2', 'ISO 27001', 'NIST CSF', 'Overlap'],
        statusLabel: 'Mapping Needs',
        statusTone: 'nominal',
        narration:
          'Different customers ask for different badges—yet most security frameworks overlap deeply on identity, patching, monitoring, and recovery.',
        perspectiveNotes: {
          beginner: 'Three tests covering almost the same safety handbook.',
          technical: 'Normalize criteria into one deduplicated internal control matrix.',
          redteam: 'Ensure testing covers actual runtime reality, not paper claims.',
          blueteam: 'Align daily ops metrics straight to recurring audit questions.',
          executive: 'Eliminates duplicated audit effort across growing sales regions.',
        },
      },
      {
        id: 'cmp-2',
        index: 1,
        title: 'One Unified Control Set',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Single technical control like MFA satisfies multiple clauses at once.',
        nodeLabels: ['Enforce MFA', 'SOC 2 CC6', 'ISO A.8', 'NIST PR.AA'],
        statusLabel: 'Control Linked',
        statusTone: 'nominal',
        narration:
          'Instead of managing three separate spreadsheets, map one strong control—such as enforcing MFA everywhere—across every framework that asks for it.',
        perspectiveNotes: {
          beginner: 'One solid lock checks off three separate inspection lines.',
          technical: 'Tag each control with clear owner, SLA, and exact system scope.',
          redteam: 'Verify edge portals and service accounts are never quietly exempted.',
          blueteam: 'Keep real-time enforcement alerts tied to every core control.',
          executive: 'Lets small teams run enterprise-ready compliance cleanly.',
        },
      },
      {
        id: 'cmp-3',
        index: 2,
        title: 'Automated Evidence Feeds',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Read-only APIs collect continuous configuration and review proofs.',
        nodeLabels: ['IdP Logs', 'Git Reviews', 'Cloud Posture', 'Evidence Store'],
        statusLabel: 'Collecting Live',
        statusTone: 'nominal',
        narration:
          'Connecting read-only integrations to SSO, code repositories, and cloud settings replaces hectic annual screenshot chases with calm continuous proof.',
        perspectiveNotes: {
          beginner: 'The binder fills itself automatically as teams do good work.',
          technical: 'Export timestamped JSON proofs preserving full population coverage.',
          redteam: 'Independent testing validates automated checks miss no blind spots.',
          blueteam: 'Saves engineers hours every quarter during audit windows.',
          executive: 'Reduces external audit delays and unexpected surprise findings.',
        },
      },
      {
        id: 'cmp-4',
        index: 3,
        title: 'Gap Detection & Drift Fix',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Missing review or disabled setting triggers an internal ticket early.',
        nodeLabels: ['Control Drift', 'Alert Fired', 'Owner Ticket', 'Fixed Fast'],
        statusLabel: 'Drift Remediated',
        statusTone: 'warning',
        narration:
          'Whenever a setting drifts out of policy, internal alerts open a fix ticket weeks before an auditor ever asks to see the record.',
        perspectiveNotes: {
          beginner: 'Catching a loose bolt during weekly checks prevents bigger repairs.',
          technical: 'Track formal risk exceptions with firm expiration review dates.',
          redteam: 'Focus extra verification on temporary exception pathways.',
          blueteam: 'Resolve drift automatically where safe via infrastructure-as-code.',
          executive: 'Demonstrates active governance instead of once-a-year scrambling.',
        },
      },
      {
        id: 'cmp-5',
        index: 4,
        title: 'Audit-Ready Customer Trust',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Clean attestation accelerates deals while backing real security.',
        nodeLabels: ['Clean Audit', 'Trust Report', 'Faster Sales', 'Resilient'],
        statusLabel: 'Verified Posture',
        statusTone: 'protected',
        narration:
          'With unified controls and live proof, audit season becomes predictable—giving customers transparent confidence and engineers peace of mind.',
        perspectiveNotes: {
          beginner: 'Proof that your house truly follows the safety rules every day.',
          technical: 'Pair attestation artifacts with ongoing testing and remediation.',
          redteam: 'Schedule the next ethical assessment as part of continuous improvement.',
          blueteam: 'Feed lessons smoothly into next year’s hardening roadmap.',
          executive: 'Security transforms cleanly into measurable commercial trust.',
        },
      },
    ],
    codeComparison: {
      title: 'Compliance Evidence: Manual Screenshot vs. Unified Control Map',
      language: 'yaml',
      vulnerableLabel: 'Manual Fragmented Process',
      vulnerableSnippet: `soc2_doc: "screenshot_mfa_jan.png"
iso_doc: "screenshot_mfa_march_v2.png"
# Duplicates work and misses drift between audits`,
      secureLabel: 'Mapped Continuous Control Definition',
      secureSnippet: `control_id: IAM-001
requirement: "Phishing-resistant MFA enforced for 100% of workforce SSO"
maps_to: [SOC2-CC6.1, ISO27001-A.8.5, NIST-CSF-PR.AA-03]
evidence_source: idp_api_daily_compliance_export
owner: identity_engineering`,
      explanation:
        'Mapping one measurable control across multiple standards with automated evidence keeps compliance continuous and eliminates redundant manual reviews.',
    },
    quiz: [
      {
        question: 'Why do security teams map internal controls across SOC 2, ISO 27001, and NIST CSF once?',
        options: [
          'To skip implementing security controls altogether',
          'To satisfy overlapping requirements with one unified control set and avoid duplicating evidence work',
          'To disable audit logging on production servers',
          'To make policies unreadable to engineers',
        ],
        correctIndex: 1,
        rationale:
          'Control mapping connects one real security safeguard to multiple framework clauses, dramatically cutting audit fatigue and drift.',
      },
      {
        question: 'Does holding a compliance certificate guarantee a system cannot be breached?',
        options: [
          'Yes, compliance stops all zero-day exploits automatically',
          'No; compliance verifies baseline governance and controls, which must be paired with continuous engineering and testing',
          'Yes, as long as screenshots are saved as PDFs',
          'Only if passwords never change',
        ],
        correctIndex: 1,
        rationale:
          'Strong compliance programs support security maturity, but real resilience requires ongoing patching, monitoring, and authorized testing.',
      },
    ],
  },
  {
    id: 'risk-assessment-matrix',
    roleId: 'grc-lead',
    order: 5,
    title: 'Risk Assessment Matrix & Quantitative Impact',
    subtitle:
      'Prioritize finite security budgets objectively by pairing realistic likelihood with concrete business impact.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Communicate risk honestly with documented uncertainty—never conceal critical weaknesses or exaggerate minor issues solely to sway funding.',
    keyTerms: [
      {
        term: 'Inherent vs. Residual Risk',
        definition:
          'Inherent risk is exposure before safeguards; residual risk is what remains after controls are operating.',
      },
      {
        term: 'Risk Treatment',
        definition:
          'Four standard responses to risk: Mitigate (fix/reduce), Transfer (insure/contract), Avoid (stop activity), or Accept (formally own).',
      },
      {
        term: 'Single Loss Expectancy',
        definition:
          'Estimated dollar impact of one occurrence of a given security incident, helping compare investments objectively.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Fixing the leaking roof before repainting the mailbox',
        explanation:
          'No company has unlimited money to fix every tiny theoretical risk at once. Risk assessment ranks problems plainly by two questions: "How likely is this to happen?" and "How badly would it hurt if it did?" That way teams fix urgent dangers first.',
        keyPoints: [
          'Every technical bug translates into real probability and business cost.',
          'Fixing everything with equal urgency means fixing nothing important quickly.',
          'Formal risk acceptance makes conscious business decisions transparent.',
        ],
        analogyOrExample:
          'Checking smoke alarms and brake pads comes before buying fancy floor mats for the car.',
        actionChecklist: [
          'Score likelihood and impact clearly using concrete examples, not guesses.',
          'Always compare inherent risk against residual risk after controls.',
          'Assign an expiration date whenever leadership formally accepts a risk.',
        ],
      },
      technical: {
        headline: 'Moving from subjective red-yellow-green grids to calibrated scenarios',
        explanation:
          'Classic 5×5 qualitative heatmaps help triage quickly, yet often compress very different risks into the same "High" bucket. Quantitative models (such as FAIR-inspired ranges) decompose scenarios into Loss Event Frequency and Loss Magnitude (downtime, response cost, fines)—producing defensible dollar ranges rather than arbitrary labels.',
        keyPoints: [
          'Define explicit scenarios: threat actor, asset, event, and impact window.',
          'Use ranges (e.g., 10th–90th percentile estimates) rather than fake single-point precision.',
          'Pair technical severity (CVSS) with exploitability and real asset exposure.',
        ],
        analogyOrExample:
          'A critical CVE on an isolated offline lab machine carries far lower real risk than a medium bug on an internet-facing checkout API.',
        actionChecklist: [
          'Enrich vulnerability rankings with internet exposure and data sensitivity.',
          'Record exact assumptions and data sources behind every risk estimate.',
          'Re-evaluate risk scores after major architecture or vendor changes.',
        ],
      },
      redteam: {
        headline: 'Demonstrating realistic business impact instead of raw jargon',
        explanation:
          'Great penetration test reports help leaders prioritize effortlessly. Pairing technical findings with realistic impact scenarios—what asset is reachable, how reliably it triggers, and what prevents worse fallout—moves urgent fixes straight to the top of engineering roadmaps.',
        keyPoints: [
          'Avoid inflating every low-impact issue to Critical; credibility matters.',
          'Chain context clearly: an internal bug behind strict MFA differs from public access.',
          'Offer both fast interim mitigations and durable root-cause fixes.',
        ],
        analogyOrExample:
          'Explaining "exposes billing invoice PDFs across tenants" gets fixed days faster than saying "IDOR vulnerability found."',
        actionChecklist: [
          'Tie every finding to realistic likelihood and concrete business assets.',
          'Highlight mitigating controls that already lowered real blast radius.',
          'Verify fixes reduce residual risk down to acceptable levels.',
        ],
      },
      blueteam: {
        headline: 'Matching monitoring intensity directly to business criticality',
        explanation:
          'SOC teams have finite analyst hours. Ranking assets by risk tiers ensures crown-jewel identity, payment, and customer databases receive fastest alert SLAs, tighter thresholds, and highest forensic logging depth.',
        keyPoints: [
          'Tier-0 assets merit 24/7 paging; low-risk sandboxes can route to business-hours queues.',
          'Track risk-reduction progress alongside raw alert counts.',
          'Flag expiring risk-acceptance exceptions automatically for fresh review.',
        ],
        analogyOrExample:
          'Guarding the museum’s crown jewels with lasers while putting simple latches on the supply closet allocates budget wisely.',
        actionChecklist: [
          'Keep asset criticality tags updated inside CMDB and SIEM enrichment.',
          'Tie incident severity definitions directly to calibrated business impact.',
          'Revisit accepted risks whenever new exploits emerge publicly.',
        ],
      },
      executive: {
        headline: 'Making security trade-offs transparently in plain business language',
        explanation:
          'Leadership expects honest trade-offs, not fear tactics. Clear risk quantification shows which investments deliver the greatest drop in expected financial loss, which risks can be insured, and which small residual risks make sense to accept consciously.',
        keyPoints: [
          'Frame cybersecurity spending around risk reduction per dollar invested.',
          'Separate "fix immediately" from "accept for 6 months with monitoring."',
          'Cyber insurance transfers extreme tail risk but never replaces baseline hygiene.',
        ],
        analogyOrExample:
          'Comparing expected loss reduction turns security requests into clear portfolio decisions just like any other investment.',
        actionChecklist: [
          'Require written risk-acceptance sign-off from business owners, not IT alone.',
          'Review top 5 enterprise cyber risks quarterly alongside financial leadership.',
          'Verify risk treatments actually move deadlines and budgets.',
        ],
      },
    },
    scenes: [
      {
        id: 'rsk-1',
        index: 0,
        title: 'Define Concrete Risk Scenario',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Pair specific asset, threat vector, and realistic impact event.',
        nodeLabels: ['Critical Asset', 'Threat Path', 'Event Scope', 'Scenario'],
        statusLabel: 'Scoping Risk',
        statusTone: 'nominal',
        narration:
          'Good risk analysis starts specifically: not vague worries about "hackers," but a concrete asset, realistic threat path, and clear loss event.',
        perspectiveNotes: {
          beginner: 'Name the exact leak you are worried about before picking tools.',
          technical: 'Combine asset exposure, data class, and realistic threat capability.',
          redteam: 'Real assessment chains keep scenarios grounded in evidence.',
          blueteam: 'Tier-0 assets naturally sit at the center of high-priority scenarios.',
          executive: 'Specific scenarios let leaders make concrete budget choices.',
        },
      },
      {
        id: 'rsk-2',
        index: 1,
        title: 'Likelihood & Impact Scored',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Estimate how often it could happen and the dollar/downtime impact.',
        nodeLabels: ['Exposure', 'Likelihood', 'Dollar Impact', 'Inherent Risk'],
        statusLabel: 'Inherent Scored',
        statusTone: 'warning',
        narration:
          'Estimate realistic likelihood and business impact—downtime, recovery cost, and regulatory exposure—to capture inherent risk before safeguards.',
        perspectiveNotes: {
          beginner: 'How likely is it, and how badly would it sting?',
          technical: 'Use defensible frequency and cost ranges instead of arbitrary labels.',
          redteam: 'Document preconditions accurately so likelihood stays honest.',
          blueteam: 'Include historical incident frequency from your own telemetry.',
          executive: 'Quantified ranges align security with finance and legal.',
        },
      },
      {
        id: 'rsk-3',
        index: 2,
        title: 'Account for Existing Controls',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'MFA, WAF, and backups lower exposure to calculate residual risk.',
        nodeLabels: ['Inherent Risk', 'MFA + Seg', 'Backups', 'Residual Risk'],
        statusLabel: 'Controls Applied',
        statusTone: 'nominal',
        narration:
          'Subtract the protection delivered by working safeguards like MFA, segmentation, and immutable backups to reveal true remaining residual risk.',
        perspectiveNotes: {
          beginner: 'Count the locks and alarms already installed before buying more.',
          technical: 'Verify controls actually operate reliably rather than just existing on paper.',
          redteam: 'Tests expose where controls fail silently under real pressure.',
          blueteam: 'Monitoring coverage lowers loss magnitude by catching events early.',
          executive: 'Prevents overspending twice on problems already mitigated.',
        },
      },
      {
        id: 'rsk-4',
        index: 3,
        title: 'Choose Risk Treatment',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Pick mitigate, transfer, avoid, or formally accept with owner.',
        nodeLabels: ['Mitigate', 'Transfer', 'Avoid', 'Accept + Date'],
        statusLabel: 'Decision Logged',
        statusTone: 'warning',
        narration:
          'Every high residual risk gets an explicit decision: mitigate with engineering fixes, transfer partially via insurance, avoid the risky feature, or formally accept it with a review date.',
        perspectiveNotes: {
          beginner: 'Fix it, insure it, stop doing it, or knowingly live with it safely.',
          technical: 'Never leave accepted risks undocumented or permanent.',
          redteam: 'Retests measure how sharply mitigation reduced real likelihood.',
          blueteam: 'Add compensating monitoring whenever acceptance is temporary.',
          executive: 'Creates crisp accountability at the right leadership level.',
        },
      },
      {
        id: 'rsk-5',
        index: 4,
        title: 'Quarterly Re-Evaluation',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Risk register updates as threats, code, and business goals evolve.',
        nodeLabels: ['New Launches', 'New CVEs', 'Review Cycle', 'Balanced'],
        statusLabel: 'Governed',
        statusTone: 'protected',
        narration:
          'Revisit the risk register quarterly as new products launch and threats evolve so finite budgets continuously protect what matters most.',
        perspectiveNotes: {
          beginner: 'Keep the safety list fresh whenever your house changes.',
          technical: 'Trigger automatic reviews on expiring risk exceptions.',
          redteam: 'Fresh assessments keep likelihood calibrated to reality.',
          blueteam: 'Feed incident lessons directly back into risk rankings.',
          executive: 'Calm, evidence-backed governance every board cycle.',
        },
      },
    ],
    codeComparison: {
      title: 'Risk Register Entry: Vague Label vs. Actionable Record',
      language: 'yaml',
      vulnerableLabel: 'Vague Unusable Entry',
      vulnerableSnippet: `risk: "Web vulnerability"
severity: high
owner: TBD`,
      secureLabel: 'Calibrated Scenario Record',
      secureSnippet: `scenario: "Unauthorized cross-tenant invoice read via billing API"
asset_tier: tier-1_customer_data
inherent_risk: high  # public API + weak object auth check
existing_controls: [rate_limiting, api_audit_logs]
treatment: mitigate_via_server_authz_check
owner: billing_platform_lead
review_due: "2027-02-01"`,
      explanation:
        'Specific scenarios paired with real asset tiers, working controls, owners, and deadlines turn risk tracking into genuine engineering progress.',
    },
    quiz: [
      {
        question: 'What is the difference between inherent risk and residual risk?',
        options: [
          'Inherent risk applies only to laptops; residual applies only to phones',
          'Inherent risk is exposure before controls; residual risk is what remains after controls are applied',
          'Residual risk is always higher than inherent risk',
          'They mean the exact same thing',
        ],
        correctIndex: 1,
        rationale:
          'Safeguards reduce inherent risk down to residual risk, which determines whether further treatment or formal acceptance is needed.',
      },
      {
        question: 'Which detail makes a formal "risk acceptance" safe and accountable?',
        options: [
          'Leaving it completely undocumented',
          'Named business owner sign-off, rationale, compensating monitoring, and an expiry review date',
          'Hiding it from engineering teams',
          'Marking it permanently accepted forever',
        ],
        correctIndex: 1,
        rationale:
          'Expiring documented acceptance ensures conscious business trade-offs are revisited regularly as threats and systems evolve.',
      },
    ],
  },
  {
    id: 'bcp-backup-recovery',
    roleId: 'grc-lead',
    order: 6,
    title: 'Business Continuity, Backups & Recovery Drills',
    subtitle:
      'Design realistic recovery time objectives (RTO/RPO) and test clean failover so major outages stay recoverable.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Schedule failover and recovery drills with clear approval windows and rollback steps so exercises never accidentally impact live customers.',
    keyTerms: [
      {
        term: 'RTO',
        definition:
          'Recovery Time Objective—maximum acceptable downtime before a critical service must be back online.',
      },
      {
        term: 'RPO',
        definition:
          'Recovery Point Objective—maximum acceptable age of data lost during an outage (drives backup frequency).',
      },
      {
        term: '3-2-1-1-0 Backup Rule',
        definition:
          '3 copies, 2 media/tiers, 1 offsite, 1 immutable/offline, and 0 verified restore errors.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A backup you never tested restoring is just a wish',
        explanation:
          'Everyone loves knowing backups exist—until a real emergency reveals a password expired or files are corrupted. Business continuity asks two simple promises: "How quickly must we be back?" (RTO) and "How much recent work can we afford to lose?" (RPO), then practices meeting them.',
        keyPoints: [
          'Untested backups fail silently far more often than expected.',
          'Keep one immutable offsite copy safe from local outages and ransomware.',
          'Practice restoring your most critical system first.',
        ],
        analogyOrExample:
          'Packing a spare tire means little if you never checked whether it holds air or fits the lug wrench.',
        actionChecklist: [
          'Confirm RTO and RPO promises with business owners in plain numbers.',
          'Follow the 3-2-1-1-0 rule including one immutable offline copy.',
          'Test restoring real data onto clean sandbox hardware regularly.',
        ],
      },
      technical: {
        headline: 'Dependency sequencing, clean-room restores, and DNS cutover playbooks',
        explanation:
          'Modern apps fail to recover in isolation—DNS, identity providers, secrets managers, and primary databases must return in strict dependency order. Document exact infrastructure-as-code rebuild sequences, checksum verification steps, and clean-room validation prior to re-exposing services to production traffic.',
        keyPoints: [
          'Restore identity/DNS foundations first before launching dependent app tiers.',
          'Automate restore verification scripts to prove backup integrity daily.',
          'Store encryption keys separately from encrypted backup blobs.',
        ],
        analogyOrExample:
          'Discovering during a drill that database backups take 11 hours to restore beats discovering it during a 4-hour SLA crisis.',
        actionChecklist: [
          'Measure actual restore duration—not vendor-estimated throughput.',
          'Verify backup decryption keys remain accessible during SSO outages.',
          'Script step-by-step cutover and rollback commands cleanly in Git.',
        ],
      },
      redteam: {
        headline: 'Probing single points of failure and recovery dependency loops',
        explanation:
          'Resilience reviews ask sharp adversarial questions: What if the backup console relies on the exact same SSO tenant that just got locked? What if restoration pulls an unpatched VM template containing the original vulnerability?',
        keyPoints: [
          'Look for hidden circular dependencies between backups and identity servers.',
          'Verify clean rebuild templates pull current patched base images.',
          'Ensure break-glass emergency accounts stay securely stored and tested.',
        ],
        analogyOrExample:
          'Locking your spare house key inside the house you just locked yourself out of is a classic recovery loop.',
        actionChecklist: [
          'Review recovery plans strictly in collaboration with platform owners.',
          'Test offline access to runbooks when corporate docs or chat are down.',
          'Verify rebuilt environments do not re-introduce stale secrets.',
        ],
      },
      blueteam: {
        headline: 'Clean recovery gating so attackers cannot ride back into restored hosts',
        explanation:
          'Before cutting traffic over to freshly restored systems, security verifies the original entry vector is patched, exposed credentials rotated, and enhanced monitoring enabled. Clean gating ensures recovery ends the incident instead of restarting it.',
        keyPoints: [
          'Scan restored environments before reconnecting them to customer traffic.',
          'Maintain clean golden OS/container images separate from live production.',
          'Increase log verbosity for 14–30 days post-recovery.',
        ],
        analogyOrExample:
          'Replacing the broken lock before moving the furniture back inside prevents immediate repeat entry.',
        actionChecklist: [
          'Confirm root-cause patch is baked into every restored image.',
          'Rotate service tokens and database passwords prior to reopening access.',
          'Coordinate clear status checkpoints between incident command and ops.',
        ],
      },
      executive: {
        headline: 'Protecting revenue continuity and customer trust during worst days',
        explanation:
          'Whether triggered by ransomware, regional cloud outage, or accidental deletion, recovery readiness defines whether disruption lasts hours or weeks. Realistic RTO/RPO investments matched to business revenue protect customers, contracts, and reputation.',
        keyPoints: [
          'Different apps deserve different recovery tiers—avoid overpaying on low-priority tools.',
          'Quarterly drill metrics give boards honest proof of operational resilience.',
          'Document customer communication channels independent of primary systems.',
        ],
        analogyOrExample:
          'Knowing your recovery clock honestly is far stronger than discovering hidden delays under media scrutiny.',
        actionChecklist: [
          'Approve tiered RTO/RPO targets across primary business functions.',
          'Fund at least one realistic end-to-end failover exercise annually.',
          'Confirm emergency vendor and legal contacts live offline.',
        ],
      },
    },
    scenes: [
      {
        id: 'bcp-1',
        index: 0,
        title: 'Define RTO & RPO Targets',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Agree on maximum acceptable downtime and data age per service tier.',
        nodeLabels: ['Tier-1 App', 'RTO Clock', 'RPO Window', 'SLA Match'],
        statusLabel: 'Targets Set',
        statusTone: 'nominal',
        narration:
          'Clear recovery starts with two honest numbers: how fast a service must return (RTO) and how much recent data loss is tolerable (RPO).',
        perspectiveNotes: {
          beginner: 'Agree how fast you must reopen and how much recent paperwork you can redo.',
          technical: 'RPO dictates backup/replication cadence; RTO dictates failover automation.',
          redteam: 'Spot mismatched promises where hourly backups back a 5-minute RPO claim.',
          blueteam: 'Align forensic triage windows cleanly with business recovery goals.',
          executive: 'Matches budget honestly to true revenue downtime risk.',
        },
      },
      {
        id: 'bcp-2',
        index: 1,
        title: '3-2-1-1-0 Backup Layers',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Multiple copies across tiers including one immutable offsite copy.',
        nodeLabels: ['3 Copies', '2 Media', '1 Offsite', '1 Immutable'],
        statusLabel: 'Copies Safe',
        statusTone: 'nominal',
        narration:
          'Follow the 3-2-1-1-0 guideline: three copies, two tiers, one offsite, one immutable lock, and zero unverified restore errors.',
        perspectiveNotes: {
          beginner: 'Keep spare copies in more than one locked building.',
          technical: 'Isolate backup control planes and keys from everyday corporate SSO.',
          redteam: 'Check for circular dependencies between production and backup logins.',
          blueteam: 'Monitor backup completion failures immediately every morning.',
          executive: 'Eliminates single points of failure during regional or cyber crises.',
        },
      },
      {
        id: 'bcp-3',
        index: 2,
        title: 'Scheduled Drill Triggered',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Test real restore into isolated clean-room environment and time it.',
        nodeLabels: ['Clean Room', 'Pull Backup', 'Decrypt Key', 'Measure Time'],
        statusLabel: 'Testing Restore',
        statusTone: 'warning',
        narration:
          'Run scheduled drills restoring real backups into an isolated clean room—measuring exact elapsed time and checking every key and dependency.',
        perspectiveNotes: {
          beginner: 'Test the spare tire before you ever hit a flat on the highway.',
          technical: 'Validate database consistency checks, schema migrations, and secrets access.',
          redteam: 'Unpatched golden images or missing keys show up right away.',
          blueteam: 'Confirm logging pipelines reattach automatically to rebuilt servers.',
          executive: 'Turns theoretical confidence into timed, proven readiness.',
        },
      },
      {
        id: 'bcp-4',
        index: 3,
        title: 'Security Gate Before Cutover',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Patch root cause, rotate keys, and verify clean health checks.',
        nodeLabels: ['Patch Verified', 'Rotate Keys', 'Health Check', 'Go Live'],
        statusLabel: 'Gate Passed',
        statusTone: 'nominal',
        narration:
          'Before returning customers to restored services, teams confirm root causes are patched, keys rotated, and health metrics steady.',
        perspectiveNotes: {
          beginner: 'Verify the leak is truly fixed before inviting guests back in.',
          technical: 'Cut DNS gradually while watching error rates and auth logs closely.',
          redteam: 'Confirm the original flaw cannot reproduce against recovered endpoints.',
          blueteam: 'Keep elevated alert sensitivity active across the recovery window.',
          executive: 'Ensures smooth reopening without painful second outages.',
        },
      },
      {
        id: 'bcp-5',
        index: 4,
        title: 'Resilient Documented Loop',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Update runbooks with drill timings and close discovered gaps.',
        nodeLabels: ['Fix Gaps', 'Offline Copy', 'Next Drill', 'Resilient'],
        statusLabel: 'Drill Passed',
        statusTone: 'protected',
        narration:
          'Every drill closes hidden bottlenecks and refreshes offline runbooks—ensuring real emergencies stay calm, ordered, and recoverable.',
        perspectiveNotes: {
          beginner: 'Every practice makes the real team calmer and faster.',
          technical: 'Version recovery automation scripts alongside application code.',
          redteam: 'Feed new findings smoothly into the next annual test.',
          blueteam: 'Keep on-call contact trees fresh and verified.',
          executive: 'Proven operational resilience backed by real drill metrics.',
        },
      },
    ],
    codeComparison: {
      title: 'Recovery Strategy: Unverified Local vs. 3-2-1-1-0 Tested Plan',
      language: 'yaml',
      vulnerableLabel: 'Fragile Backup Setup',
      vulnerableSnippet: `backup_location: same_server_disk
restore_test: never
rto_goal: "ASAP"  # No measurable commitment`,
      secureLabel: 'Verified Tier-1 Continuity Plan',
      secureSnippet: `copies: [primary_db, local_snapshot, offsite_immutable_worm]
rpo_target: 15m
rto_target: 2h
key_escrow: separate_kms_break_glass
last_verified_restore: "clean_room_drill_1h18m"`,
      explanation:
        'Combining offsite immutable copies, isolated recovery keys, measurable RTO/RPO goals, and timed drills proves recovery works when needed.',
    },
    quiz: [
      {
        question: 'What does Recovery Point Objective (RPO) measure?',
        options: [
          'How many employees own laptops',
          'The maximum acceptable age of data lost during an outage (guiding backup frequency)',
          'The total cost of office Wi-Fi',
          'Maximum password length',
        ],
        correctIndex: 1,
        rationale:
          'RPO defines how much recent data a business can tolerate losing; for example, a 15-minute RPO requires frequent snapshots or replication.',
      },
      {
        question: 'What does the "0" represent in the 3-2-1-1-0 backup guideline?',
        options: [
          'Zero offsite copies',
          'Zero errors confirmed during automated/regular restore verification testing',
          'Zero passwords on backup consoles',
          'Zero encryption on archives',
        ],
        correctIndex: 1,
        rationale:
          'Testing backups ensures zero silent corruption or missing decryption keys spoil recovery during a real incident.',
      },
    ],
  },
];
