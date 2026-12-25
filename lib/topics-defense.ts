import { SecurityTopic } from './types';

export const DEFENSE_TOPICS: SecurityTopic[] = [
  // ===================== SOC ANALYST =====================
  {
    id: 'siem-log-correlation',
    roleId: 'soc-analyst',
    order: 1,
    title: 'SIEM Log Correlation & Alert Triage',
    subtitle:
      'Turn thousands of noisy endpoint and network events into high-confidence security investigations.',
    difficulty: 'Foundational',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Log review must follow privacy and least-privilege access policies. Analysts inspect only telemetry relevant to authorized security monitoring and incident response.',
    keyTerms: [
      {
        term: 'SIEM',
        definition:
          'Security Information and Event Management platform that collects, normalizes, and correlates logs across an environment.',
      },
      {
        term: 'False Positive',
        definition:
          'An alert triggered by benign activity that resembles an attack pattern, requiring tuning to reduce analyst fatigue.',
      },
      {
        term: 'Event Normalization',
        definition:
          'Mapping fields from different log sources into one consistent schema (such as source IP, user, and timestamp).',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A security control room that spots patterns across many cameras',
        explanation:
          'A single failed door swipe is usually someone fumbling with their badge. Five failed swipes at midnight followed immediately by a propped-open loading dock door is a real story. A SIEM collects logs from every laptop, server, and firewall into one place so analysts can connect those dots instead of staring at isolated clues.',
        keyPoints: [
          'Individual logs rarely prove an attack; sequences across multiple sources do.',
          'Triage is the quick sorting step that separates harmless mistakes from real threats.',
          'Clean alerts protect human focus so critical incidents get noticed immediately.',
        ],
        analogyOrExample:
          'Think of a bank fraud team: buying coffee in your hometown is normal, but buying electronics overseas 3 minutes later triggers a high-confidence alert because two normal facts contradict each other.',
        actionChecklist: [
          'Read the full timeline before labeling an alert suspicious or safe.',
          'Verify whether the user, device, and hour match normal work patterns.',
          'Document why you closed or escalated an alert so teammates can learn.',
        ],
      },
      technical: {
        headline: 'Normalization, sliding-window joins, and tiered enrichment',
        explanation:
          'Raw telemetry arrives in heterogeneous formats (Syslog, Windows Event XML, JSON CloudTrail). Ingestion parsers map fields into a common schema (like ECS or OCSF). Detection rules execute stateful sliding-window correlations—for example, joining authentication failures (Event ID 4625) with a subsequent success (4624) and privileged token creation (4672) sharing the same normalized source IP within 5 minutes.',
        keyPoints: [
          'Normalize timestamps to UTC before performing cross-source joins.',
          'Enrich events with asset criticality, GeoIP, and identity directory context.',
          'Measure rule signal-to-noise ratio using true-positive escalation rates.',
        ],
        analogyOrExample:
          'Correlating firewall deny spikes with endpoint DNS NXDOMAIN bursts within a 180-second window surfaces beaconing behavior that either log source would miss alone.',
        actionChecklist: [
          'Check ingestion lag and dropped event counters during triage.',
          'Pivot across host ID, process GUID, and session token rather than IP alone.',
          'Suppress known-safe scanners using scoped, expiring allowlists.',
        ],
      },
      redteam: {
        headline: 'Understanding what leaves high-signal trails during authorized tests',
        explanation:
          'During an authorized purple-team or penetration test, assessors study which actions cross correlation thresholds. Loud sequential scans and rapid credential spraying trigger automated rules immediately, whereas blending into expected administrative windows helps reveal blind spots in detection engineering so the defender can close them.',
        keyPoints: [
          'Every command produces artifacts across process, network, and identity logs.',
          'Purple-team exercises pair each test step with an immediate SIEM check.',
          'Document exact UTC timestamps for every authorized test action to simplify validation.',
        ],
        analogyOrExample:
          'Running a broad directory enumeration from a developer laptop stands out immediately; reporting which log field missed the check gives the blue team an actionable rule fix.',
        actionChecklist: [
          'Confirm test windows and logging scope in the written rules of engagement.',
          'Share exact command timestamps with the SOC after each exercise stage.',
          'Flag alerts that fired late or lacked sufficient context to identify the host.',
        ],
      },
      blueteam: {
        headline: 'Risk-based alerting, triage playbooks, and noise reduction',
        explanation:
          'SOC teams move away from single-event paging toward risk-based correlation. Rather than waking an analyst for one failed login, events accumulate risk points per user or host until crossing a threshold. Every high-severity alert carries a playbook specifying enrichment queries, escalation criteria, and containment options.',
        keyPoints: [
          'Pair automated enrichment (asset owner, recent MFA prompts) with every ticket.',
          'Separate informational telemetry dashboards from urgent paging queues.',
          'Review closed false positives weekly to refine rule logic and thresholds.',
        ],
        analogyOrExample:
          'Escalating only when risk score exceeds 80 across two distinct MITRE tactics cuts alert volume by more than half while catching multi-stage intrusions faster.',
        actionChecklist: [
          'Validate user activity through an out-of-band channel before resetting access.',
          'Capture host process tree and recent outbound connections during triage.',
          'File a detection-tuning note whenever a rule fires on routine automation.',
        ],
      },
      executive: {
        headline: 'Measuring detection maturity through dwell time and analyst retention',
        explanation:
          'Unstructured logging creates two costly problems: real breaches linger unnoticed, and burned-out analysts quit from endless false alarms. Well-tuned SIEM correlation compresses mean time to detect (MTTD), reduces external breach costs, and turns compliance log retention into genuine operational defense.',
        keyPoints: [
          'More log volume does not equal better security without curated detection rules.',
          'Track mean time to detect (MTTD) and mean time to acknowledge (MTTA) quarterly.',
          'Invest in parser maintenance and purple-team testing alongside tool licenses.',
        ],
        analogyOrExample:
          'Funding a dedicated detection engineer often delivers higher risk reduction than purchasing an additional unmonitored security appliance.',
        actionChecklist: [
          'Prioritize log onboarding for crown-jewel identity, cloud, and payment systems.',
          'Review quarterly false-positive trends to protect SOC capacity.',
          'Verify retention windows satisfy regulatory audit requirements (e.g., 365 days).',
        ],
      },
    },
    scenes: [
      {
        id: 'siem-1',
        index: 0,
        title: 'Raw Telemetry Ingestion',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Endpoints, firewalls, and identity servers emit continuous logs.',
        nodeLabels: ['Endpoints', 'Collector', 'Correlation', 'SOC Queue'],
        statusLabel: 'Ingesting Events',
        statusTone: 'nominal',
        narration:
          'Every laptop, server, and firewall generates thousands of events per minute. On their own, most of these lines look completely ordinary.',
        perspectiveNotes: {
          beginner: 'Think of raw logs as individual puzzle pieces arriving in separate boxes.',
          technical: 'Collectors ship Syslog, Event XML, and JSON streams normalized to UTC.',
          redteam: 'Authorized tests generate observable trails across multiple log sources.',
          blueteam: 'Verify heartbeat health so blind hosts never slip out of visibility.',
          executive: 'Collect high-value identity and cloud logs first to control storage cost.',
        },
      },
      {
        id: 'siem-2',
        index: 1,
        title: 'Normalization & Parsing',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Different vendor formats map into one shared field schema.',
        nodeLabels: ['Raw Logs', 'ECS Parser', 'Enrichment', 'Rule Engine'],
        statusLabel: 'Normalizing Fields',
        statusTone: 'nominal',
        narration:
          'The collector translates wildly different log formats into one consistent schema, matching IP addresses, usernames, and UTC timestamps.',
        perspectiveNotes: {
          beginner: 'Translating every witness statement into the same language makes comparisons fast.',
          technical: 'Field mapping unifies source.ip, user.name, and event.outcome across vendors.',
          redteam: 'Malformed field names occasionally break parsers during log-injection tests.',
          blueteam: 'Monitor parser error queues so critical events are never dropped silently.',
          executive: 'Shared schemas let your team switch tools later without losing history.',
        },
      },
      {
        id: 'siem-3',
        index: 2,
        title: 'Cross-Source Correlation',
        durationSec: 14,
        diagramStage: 2,
        visualCaption: 'Multiple failed logins followed by success and privilege change trigger a join.',
        nodeLabels: ['4625 Fails', '4624 Success', '4672 Admin', 'Alert Rule'],
        statusLabel: 'Pattern Matched',
        statusTone: 'warning',
        narration:
          'When several weak signals appear together within a short time window, the correlation engine links them into a single suspicious sequence.',
        perspectiveNotes: {
          beginner: 'One mistake is noise; three connected anomalies form a clear warning.',
          technical: 'Sliding 5-minute window joins 4625 failures with 4624 success and 4672 elevation.',
          redteam: 'Multi-step chains trigger correlations even when single actions look benign.',
          blueteam: 'Tune window duration and risk weights to catch slow-and-low attempts.',
          executive: 'Correlation catches active intrusions before data leaves the building.',
        },
      },
      {
        id: 'siem-4',
        index: 3,
        title: 'Context Enrichment & Triage',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Analyst checks asset owner, MFA log, and normal login hours.',
        nodeLabels: ['Alert Ticket', 'Asset DB', 'MFA History', 'Analyst Call'],
        statusLabel: 'Verifying Context',
        statusTone: 'critical',
        narration:
          'During triage, the analyst enriches the alert with asset criticality, user travel status, and recent authentication history to rule out false alarms.',
        perspectiveNotes: {
          beginner: 'Before pulling the fire alarm, verify whether someone burned toast or started a fire.',
          technical: 'Pivot by session ID and process GUID to confirm whether activity is legitimate.',
          redteam: 'Note whether the SOC could tell authorized testing apart from routine admin work.',
          blueteam: 'Out-of-band confirmation prevents acting on unverified assumptions.',
          executive: 'Fast, accurate triage prevents unnecessary downtime for healthy systems.',
        },
      },
      {
        id: 'siem-5',
        index: 4,
        title: 'Containment & Rule Feedback',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Confirmed threats escalate; benign patterns feed rule tuning.',
        nodeLabels: ['Decision', 'Contain Host', 'Document', 'Tune Rule'],
        statusLabel: 'Closed & Tuned',
        statusTone: 'protected',
        narration:
          'Confirmed incidents move straight to containment, while benign matches feed back into rule tuning so next week’s queue is even sharper.',
        perspectiveNotes: {
          beginner: 'Every solved alert teaches the control room how to spot the next one faster.',
          technical: 'Apply scoped allowlists with expiration dates and regression-test detections.',
          redteam: 'Deliver a clear mapping of missed detections to improve overall resilience.',
          blueteam: 'Update playbooks and close the feedback loop with detection engineering.',
          executive: 'Continuous tuning lowers burnout while shrinking breach dwell time.',
        },
      },
    ],
    codeComparison: {
      title: 'Correlation Rule Design: Single Event vs. Stateful Sequence',
      language: 'yaml',
      vulnerableLabel: 'Noisy Single-Event Alert (High False Positives)',
      vulnerableSnippet: `rule: single_failed_login
condition: event.id == 4625
severity: high
action: page_on_call_analyst`,
      secureLabel: 'Correlated Sequence Alert (High Confidence)',
      secureSnippet: `rule: brute_force_then_success
sequence:
  - count(event.id == 4625) >= 8 within 5m by user.name
  - event.id == 4624 same user.name, same source.ip
severity: high
enrich: [asset_criticality, mfa_challenge_status]`,
      explanation:
        'Paging on a single failed login floods the SOC with forgotten-password noise. Correlating repeated failures followed by a success on the same account pinpoints genuine credential compromise.',
    },
    quiz: [
      {
        question:
          'Why is normalizing log timestamps to UTC essential before running SIEM correlation rules?',
        options: [
          'It compresses the log file size by roughly 50%',
          'It aligns sequences accurately across servers operating in different time zones',
          'It automatically encrypts personally identifiable information',
          'It removes all false positives from authentication logs',
        ],
        correctIndex: 1,
        rationale:
          'Without UTC normalization, a login event and a firewall event from different time zones appear hours apart, breaking sliding-window joins.',
      },
      {
        question:
          'Which event sequence represents a higher-confidence signal than a single failed login?',
        options: [
          'One typoed password during business hours from a corporate VPN',
          'A scheduled nightly backup job completing on schedule',
          'Ten failed logins followed by a successful login and admin privilege assignment within 5 minutes',
          'A user clearing their browser cache after an update',
        ],
        correctIndex: 2,
        rationale:
          'Chaining failures, a sudden success, and privilege elevation across a short window signals possible credential stuffing or brute-force compromise.',
      },
    ],
  },

  {
    id: 'phishing-header-analysis',
    roleId: 'soc-analyst',
    order: 2,
    title: 'Phishing Header Analysis & Containment',
    subtitle:
      'Trace email authentication records, spot spoofed senders, and contain malicious attachments safely.',
    difficulty: 'Foundational',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Never open suspicious links or attachments on a corporate workstation. Inspect headers as plain text and detonate artifacts solely in isolated, authorized analysis sandboxes.',
    keyTerms: [
      {
        term: 'SPF',
        definition:
          'Sender Policy Framework DNS record listing which mail servers are allowed to send on behalf of a domain.',
      },
      {
        term: 'DKIM',
        definition:
          'DomainKeys Identified Mail cryptographic signature proving the message was signed by the sending domain and unaltered in transit.',
      },
      {
        term: 'DMARC',
        definition:
          'Policy instructing receiving servers how to handle messages that fail SPF or DKIM alignment checks.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking the postmark on an envelope before trusting the letter',
        explanation:
          'Anyone can write a bank’s name on the return address of a paper envelope. Email works the same way: the "From" name you see can be faked easily. Email headers contain the real postmarks showing which server actually sent the message and whether the bank’s official stamp verified.',
        keyPoints: [
          'The display name shown in an inbox is easy to spoof.',
          'SPF, DKIM, and DMARC act like automated postmark verifiers.',
          'Urgent requests for passwords or wire transfers are classic social-engineering pressure.',
        ],
        analogyOrExample:
          'If a courier drops off a "Payroll Notice" stamped from an unrelated warehouse across town, the mismatch tells you immediately to pause and verify.',
        actionChecklist: [
          'Hover over links to inspect the real domain before clicking.',
          'Report suspicious messages through the company phishing button.',
          'Verify urgent payment or credential requests by calling a known number.',
        ],
      },
      technical: {
        headline: 'Tracing Received hops, Return-Path alignment, and Authentication-Results',
        explanation:
          'Read `Received:` headers from bottom to top to trace the genuine originating relay—top headers are appended by your own gateway and bottom ones can be forged. Compare the `From:` header domain against `Return-Path:` (SPF envelope sender) and the DKIM `d=` signing domain, then confirm DMARC alignment passed.',
        keyPoints: [
          'Inspect `Reply-To:` mismatches that redirect replies to external lookalike domains.',
          'Defang URLs (`hxxps://example[.]com`) before pasting them into tickets.',
          'Remember that valid SPF/DKIM on a compromised legitimate vendor account still carries malicious payloads.',
        ],
        analogyOrExample:
          'A message showing `From: billing@trusted.example` with `Return-Path: bounce@lookalike-pay.net` and `dmarc=fail` is a clear spoofing attempt.',
        actionChecklist: [
          'Verify the Authentication-Results header written by your trusted inbound gateway.',
          'Check for homoglyphs or newly registered lookalike domains in links.',
          'Search mail logs for identical Message-ID or sender IP across all recipients.',
        ],
      },
      redteam: {
        headline: 'Testing human and technical resilience under authorized simulation rules',
        explanation:
          'Authorized phishing assessments test two separate layers: whether email gateways enforce DMARC and sandboxing properly, and whether staff report lures quickly instead of entering credentials. Good assessments measure reporting speed and control gaps rather than shaming individuals.',
        keyPoints: [
          'Assess DMARC policy enforcement (`p=none` vs. `p=reject`) before drafting scenarios.',
          'Evaluate how quickly the SOC detects and purges simulated messages fleet-wide.',
          'Use clearly scoped landing pages that never store real employee passwords.',
        ],
        analogyOrExample:
          'Discovering that an organization’s domain sits on `p=none` gives leadership a concrete, low-cost DNS hardening fix immediately.',
        actionChecklist: [
          'Obtain explicit executive and legal approval prior to any phishing test.',
          'Never capture or log plaintext credentials on training portals.',
          'Pair simulation metrics with constructive, quick coaching feedback.',
        ],
      },
      blueteam: {
        headline: 'Automated gateway filtering, tenant-wide purge, and session revocation',
        explanation:
          'When a user reports a phish, speed limits blast radius. Analysts verify headers, search mail logs to see how many mailboxes received the campaign, purge remaining copies, block sender IOCs, and—if any user clicked and entered credentials—immediately revoke active sessions and rotate passwords.',
        keyPoints: [
          'Enforce `p=reject` on corporate domains after auditing legitimate third-party senders.',
          'Pair phishing-resistant MFA (FIDO2/passkeys) so stolen passwords alone cannot sign in.',
          'Check proxy and IdP logs for clicks or token issuances from affected users.',
        ],
        analogyOrExample:
          'One user reporting a fake invoice within 4 minutes lets the SOC remove 240 unread copies before the rest of the company opens them.',
        actionChecklist: [
          'Extract sender IP, URL, and attachment hash and pivot across mail and proxy logs.',
          'Revoke refresh tokens—not just passwords—for anyone who submitted credentials.',
          'Add newly observed lookalike domains to DNS and gateway blocklists.',
        ],
      },
      executive: {
        headline: 'Preventing business email compromise and invoice fraud',
        explanation:
          'Phishing remains the leading initial access vector for both ransomware and wire-transfer fraud. Investing in strict DMARC enforcement, phishing-resistant MFA, and a blame-free reporting culture stops costly financial losses long before an adversary reaches core infrastructure.',
        keyPoints: [
          'A single unverified wire request can cost far more than annual email security controls.',
          'Track median time from first phish delivery to employee report and purge.',
          'Require dual out-of-band approval for vendor bank account changes.',
        ],
        analogyOrExample:
          'Treating phishing reporting like a safety near-miss builds a faster human sensor network than punitive click-rate scorecards.',
        actionChecklist: [
          'Confirm all primary customer-facing domains enforce DMARC `p=reject`.',
          'Mandate hardware-backed or FIDO2 MFA for finance and administrator roles.',
          'Run quarterly tabletop checks covering compromised vendor email accounts.',
        ],
      },
    },
    scenes: [
      {
        id: 'phish-1',
        index: 0,
        title: 'Inbound Message Arrives',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Sender server contacts the organization’s inbound mail gateway.',
        nodeLabels: ['Sender Mail', 'Inbound MX', 'Inbox Filter', 'Employee'],
        statusLabel: 'Mail Received',
        statusTone: 'nominal',
        narration:
          'When an email arrives, your mail gateway speaks to the sending server and records its real network origin inside the hidden message headers.',
        perspectiveNotes: {
          beginner: 'The mailroom stamps the envelope before delivering it to your desk.',
          technical: 'Your MX server appends the topmost Received header with the connecting IP.',
          redteam: 'Authorized tests reveal whether gateways flag unexpected sending infrastructure.',
          blueteam: 'Log every SMTP transaction for retrospective fleet-wide search.',
          executive: 'Your mail gateway is the frontline barrier against invoice fraud.',
        },
      },
      {
        id: 'phish-2',
        index: 1,
        title: 'SPF & DKIM Verification',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Gateway checks DNS records to confirm the server and signature match.',
        nodeLabels: ['SPF DNS', 'DKIM Key', 'Auth Check', 'Policy Gate'],
        statusLabel: 'Auth Failed',
        statusTone: 'warning',
        narration:
          'The gateway checks DNS to verify whether the sending server is authorized and whether the cryptographic signature remained intact during delivery.',
        perspectiveNotes: {
          beginner: 'It verifies the return address and wax seal against the company’s official list.',
          technical: 'Compare Envelope-From for SPF and the d= signing domain for DKIM.',
          redteam: 'Weak DNS records like ~all or missing DKIM allow direct domain spoofing.',
          blueteam: 'Alert on external messages attempting exact-match corporate From headers.',
          executive: 'Strong domain authentication protects customers from impersonated invoices.',
        },
      },
      {
        id: 'phish-3',
        index: 2,
        title: 'DMARC Alignment Check',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'DMARC checks alignment with the visible From header and applies policy.',
        nodeLabels: ['From Header', 'Return-Path', 'DMARC Rule', 'Quarantine'],
        statusLabel: 'Mismatch Found',
        statusTone: 'critical',
        narration:
          'DMARC ensures the visible From address actually aligns with the verified server. On strict policies, unaligned fakes are quarantined or rejected outright.',
        perspectiveNotes: {
          beginner: 'If the envelope name and verified postmark disagree, the letter goes straight to hold.',
          technical: 'Alignment requires either SPF or DKIM domain match under strict or relaxed mode.',
          redteam: 'Check for p=none monitoring policies that pass forged mail into inboxes.',
          blueteam: 'Move domains stepwise from p=none to p=quarantine to p=reject.',
          executive: 'p=reject prevents strangers from sending mail pretending to be your CEO.',
        },
      },
      {
        id: 'phish-4',
        index: 3,
        title: 'Safe Triage & Defanging',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Analyst reads headers as text and defangs URLs before sharing.',
        nodeLabels: ['Raw Header', 'Defang URL', 'Link Sandbox', 'Hunt Logs'],
        statusLabel: 'Analyzing Safe',
        statusTone: 'warning',
        narration:
          'Analysts inspect headers as plain text, defang any suspicious links, and search mail logs to discover every other employee who received the campaign.',
        perspectiveNotes: {
          beginner: 'Put on gloves before examining a suspicious package—never click links directly.',
          technical: 'Replace http with hxxp and dots with [.] before storing IOCs in tickets.',
          redteam: 'Assess how quickly analysts detect and correlate multi-recipient campaigns.',
          blueteam: 'Pivot on Message-ID, attachment SHA-256, and URL path across the tenant.',
          executive: 'Rapid triage limits exposure to minutes instead of entire workdays.',
        },
      },
      {
        id: 'phish-5',
        index: 4,
        title: 'Purge & Session Revocation',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Copies are purged fleet-wide and active tokens are revoked if clicked.',
        nodeLabels: ['Mail Purge', 'Block IOC', 'Revoke Token', 'Contained'],
        statusLabel: 'Contained',
        statusTone: 'protected',
        narration:
          'The team deletes remaining copies across every inbox, blocks the sender indicators, and revokes active tokens for anyone who interacted with the lure.',
        perspectiveNotes: {
          beginner: 'Locking the side door and pulling all copies off desks stops the trick immediately.',
          technical: 'Invalidate OAuth refresh tokens and active SSO sessions—not just passwords.',
          redteam: 'Verify that session revocation actually ends ongoing browser access.',
          blueteam: 'Confirm via IdP logs that zero suspicious logins follow remediation.',
          executive: 'Clean containment avoids regulatory notification and financial loss.',
        },
      },
    ],
    codeComparison: {
      title: 'Email Header Check: Spoofed vs. Properly Authenticated',
      language: 'text',
      vulnerableLabel: 'Spoofed Message Indicators',
      vulnerableSnippet: `From: "Finance Desk" <billing@acme-corp.example>
Return-Path: <bounce@unverified-mailer.net>
Reply-To: payments@acme-pay-check.net
Authentication-Results: spf=softfail; dkim=none; dmarc=fail`,
      secureLabel: 'Legitimate Aligned Message',
      secureSnippet: `From: "Finance Desk" <billing@acme-corp.example>
Return-Path: <bounces@acme-corp.example>
Reply-To: billing@acme-corp.example
Authentication-Results: spf=pass; dkim=pass header.d=acme-corp.example; dmarc=pass`,
      explanation:
        'A mismatch between the visible From domain, Return-Path, and Reply-To—combined with failing SPF, DKIM, and DMARC checks—is a textbook spoofing signature.',
    },
    quiz: [
      {
        question: 'In which direction should you read Received: headers to find the earliest mail relay?',
        options: [
          'From top to bottom',
          'From bottom to top',
          'Alphabetically by domain name',
          'Only the very first line matters',
        ],
        correctIndex: 1,
        rationale:
          'Each mail relay prepends a new Received header at the top, so reading from bottom to top follows the message’s journey from origin to inbox.',
      },
      {
        question: 'Which immediate action matters most if an employee entered credentials on a phishing page?',
        options: [
          'Delete only the email from their Sent folder',
          'Wait until the next monthly password cycle',
          'Reset the password and revoke active session/refresh tokens immediately',
          'Reply to the sender asking them to remove the link',
        ],
        correctIndex: 2,
        rationale:
          'Attackers often steal session cookies or refresh tokens during phishing; revoking active sessions ensures they lose access right away.',
      },
    ],
  },

  {
    id: 'lateral-movement-detection',
    roleId: 'soc-analyst',
    order: 3,
    title: 'Lateral Movement Detection via Event Logs',
    subtitle:
      'Spot stolen credentials moving quietly across internal workstations and servers before core assets are reached.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 06s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Investigate internal authentication logs strictly on systems under your operational mandate. Never replay captured credentials across hosts outside an authorized lab.',
    keyTerms: [
      {
        term: 'Lateral Movement',
        definition:
          'Techniques used after initial entry to pivot from one internal machine to others in search of valuable data or higher privileges.',
      },
      {
        term: 'Logon Type 3',
        definition:
          'Windows network logon event used when accessing remote file shares, services, or administrative interfaces over the network.',
      },
      {
        term: 'East-West Traffic',
        definition:
          'Network traffic flowing laterally between internal systems rather than entering or leaving the internet perimeter.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Watching for a visitor wandering down hallways they never use',
        explanation:
          'Once a burglar slips into a lobby, they rarely stay there—they try doorknobs down the corridor looking for the server room. Lateral movement is that exact hallway exploration inside a computer network. By noticing when an ordinary account suddenly connects to ten unusual computers, defenders stop the intrusion early.',
        keyPoints: [
          'Initial entry is rarely the final goal; pivoting reaches sensitive systems.',
          'Normal employees talk to servers, not dozens of coworkers’ laptops directly.',
          'Internal segmentation turns one locked room into a barrier against spreading.',
        ],
        analogyOrExample:
          'An intern’s badge opening the coffee lounge is normal; the same badge attempting the payroll vault and three engineering labs at 2 a.m. is an urgent warning.',
        actionChecklist: [
          'Question workstation-to-workstation remote administration connections.',
          'Check whether the account has a legitimate job reason to reach that server.',
          'Isolate affected hosts before the pivot reaches domain controllers.',
        ],
      },
      technical: {
        headline: 'Correlating Logon Type 3/10, remote service creation, and Kerberos anomalies',
        explanation:
          'Internal pivoting relies on protocols like SMB (TCP 445), WinRM (5985/5986), RDP (3389), or SSH. In Windows environments, defenders correlate network logons (4624 Type 3) and remote interactive logons (Type 10) with explicit credential use (4648), new remote services (7045), or scheduled tasks (4698) created by the same account across multiple destination hosts.',
        keyPoints: [
          'Baseline peer-to-peer admin tools so unexpected PsExec, WMI, or SSH hops stand out.',
          'Monitor NTLM fallback events when Kerberos is normally enforced.',
          'Flag unusual service-ticket encryption downgrades or anomalous TGS request rates.',
        ],
        analogyOrExample:
          'A non-admin workstation initiating SMB 445 connections to 15 sibling workstations inside 60 seconds strongly indicates internal discovery or credential reuse.',
        actionChecklist: [
          'Join Event 4624 Logon Type 3 with destination host name and source process.',
          'Inspect Windows Event 7045 / 4698 for newly dropped remote execution artifacts.',
          'Cross-check EDR network telemetry for unexpected east-west port scanning.',
        ],
      },
      redteam: {
        headline: 'Mapping trust paths and verifying internal blast radius responsibly',
        explanation:
          'Under written scope, ethical hackers test whether compromising one low-privilege workstation allows straightforward pivoting to sensitive servers. Demonstrating flat internal networks, shared local admin passwords, or overly broad SSH keys helps engineers justify micro-segmentation and credential rotation.',
        keyPoints: [
          'Shared local administrator passwords turn one laptop breach into full fleet reach.',
          'Overly permissive jump hosts create single choke points with excessive trust.',
          'Map only authorized subnets and halt immediately upon proving the trust path.',
        ],
        analogyOrExample:
          'If a test account on a marketing laptop can query sensitive finance shares across an unsegmented VLAN, that path is the primary finding—no need to touch data.',
        actionChecklist: [
          'Stay strictly within approved subnets listed in the engagement scope.',
          'Stop and capture proof as soon as an unintended trust path is validated.',
          'Recommend concrete segmentation and unique credential controls (e.g., LAPS).',
        ],
      },
      blueteam: {
        headline: 'Containing east-west spread with LAPS, tiered admin, and network rules',
        explanation:
          'Defenders break lateral movement by removing shared secrets and limiting east-west pathways. Enforce unique randomized local admin passwords via LAPS, block direct workstation-to-workstation SMB/RDP at the host firewall, and run tiered administration so high-privilege credentials never touch everyday browsing endpoints.',
        keyPoints: [
          'Host-based firewall rules block peer-to-peer pivoting even on flat office Wi-Fi.',
          'Unique local admin passwords stop credential replay between endpoints.',
          'Alert on any account authenticating to an unusual fan-out of distinct hosts.',
        ],
        analogyOrExample:
          'Separating workstation admin accounts from server admin accounts means a phished laptop cannot hand over the keys to core identity servers.',
        actionChecklist: [
          'Deploy unique randomized local admin passwords across all managed endpoints.',
          'Restrict SMB (445) and RDP (3389) from workstation subnets to admin jump hosts.',
          'Configure SIEM fan-out alerts when one account touches >= 5 new hosts in 10 minutes.',
        ],
      },
      executive: {
        headline: 'Stopping small incidents from becoming company-wide ransomware',
        explanation:
          'Almost every major ransomware event starts with a single compromised device and escalates through unchecked lateral movement. Eliminating shared passwords and isolating internal zones ensures one bad click stays a minor local ticket instead of halting global operations.',
        keyPoints: [
          'Blast radius determines whether an incident costs hours or weeks of downtime.',
          'Tiered administration and unique local passwords are high-ROI foundational controls.',
          'Tabletop exercises should measure how fast teams can sever east-west access.',
        ],
        analogyOrExample:
          'Submarines have watertight bulkheads so one hull breach doesn’t sink the entire vessel; network segmentation serves the exact same role.',
        actionChecklist: [
          'Fund internal segmentation between user offices, servers, and backups.',
          'Track percentage of endpoints enforcing unique local administrator credentials.',
          'Ensure offline or immutable backups cannot be reached from standard admin accounts.',
        ],
      },
    },
    scenes: [
      {
        id: 'lat-1',
        index: 0,
        title: 'Single Workstation Compromise',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'An attacker gains initial foothold on one low-privilege workstation.',
        nodeLabels: ['Host A', 'User Creds', 'Internal LAN', 'Core Server'],
        statusLabel: 'Initial Entry',
        statusTone: 'warning',
        narration:
          'After an initial foothold on one laptop, the adversary still lacks access to high-value systems and begins looking sideways across the internal network.',
        perspectiveNotes: {
          beginner: 'Entering the lobby is only step one; valuable records live deeper inside.',
          technical: 'Initial host context determines reachable subnets and cached tokens.',
          redteam: 'Authorized tests start from a realistic assumed-breach workstation baseline.',
          blueteam: 'Early endpoint isolation contains threats before any pivot begins.',
          executive: 'Containing a single laptop is far cheaper than recovering an entire fleet.',
        },
      },
      {
        id: 'lat-2',
        index: 1,
        title: 'Discovery & Shared Secret Abuse',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Suspicious account scans internal hosts looking for reused access.',
        nodeLabels: ['Host A', 'SMB 445', 'Host B & C', 'Host D'],
        statusLabel: 'Fan-Out Detected',
        statusTone: 'critical',
        narration:
          'Using internal protocols like SMB or WinRM, the compromised account contacts multiple peer workstations to see where its credentials work.',
        perspectiveNotes: {
          beginner: 'It’s like trying the same spare key on every door down the hallway.',
          technical: 'Correlate spikes in Event 4624 Type 3 and outbound port 445/5985 traffic.',
          redteam: 'Demonstrate risk cleanly without touching sensitive production data.',
          blueteam: 'Block direct workstation-to-workstation SMB and alert on fan-out spikes.',
          executive: 'Shared passwords magnify one small mistake into enterprise exposure.',
        },
      },
      {
        id: 'lat-3',
        index: 2,
        title: 'Remote Execution Telemetry',
        durationSec: 14,
        diagramStage: 2,
        visualCaption: 'Unexpected remote service installation logged on destination server.',
        nodeLabels: ['Event 4624', 'Event 7045', 'SIEM Join', 'SOC Alert'],
        statusLabel: 'Pivot Confirmed',
        statusTone: 'critical',
        narration:
          'When a network logon is immediately followed by a newly created remote service or scheduled task, SIEM correlation raises a high-priority pivot alert.',
        perspectiveNotes: {
          beginner: 'Someone unlocking a room and instantly installing unfamiliar equipment stands out.',
          technical: 'Pair 4624 Type 3 with 7045 Service Install or 4698 Scheduled Task creation.',
          redteam: 'Note whether remote execution leaves expected high-fidelity alerts in the SOC.',
          blueteam: 'Verify parent process lineage and service binary path immediately.',
          executive: 'Fast detection interrupts attackers before they locate critical databases.',
        },
      },
      {
        id: 'lat-4',
        index: 3,
        title: 'Host Isolation & Token Reset',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Affected workstations are isolated from east-west traffic immediately.',
        nodeLabels: ['Host A', 'Quarantine', 'Host B', 'Revoke Auth'],
        statusLabel: 'Spread Blocked',
        statusTone: 'warning',
        narration:
          'Responders quarantine the affected endpoints from the internal network and invalidate compromised credentials to sever every active pivot path.',
        perspectiveNotes: {
          beginner: 'Closing the bulkhead doors stops the leak from reaching the rest of the ship.',
          technical: 'Quarantine via EDR, disable compromised account, and rotate Kerberos/admin secrets.',
          redteam: 'Validate containment speed during tabletop and purple-team drills.',
          blueteam: 'Preserve volatile memory and logs before rebuilding affected endpoints.',
          executive: 'Clear containment playbooks keep healthy business units running.',
        },
      },
      {
        id: 'lat-5',
        index: 4,
        title: 'Micro-Segmentation Hardening',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Unique local admin secrets and host firewalls block future pivoting.',
        nodeLabels: ['LAPS Keys', 'Tiered Admin', 'Host FW', 'Protected'],
        statusLabel: 'Path Eliminated',
        statusTone: 'protected',
        narration:
          'Long-term hardening pairs unique per-device passwords with strict host firewall rules so a single compromised laptop can never spread sideways again.',
        perspectiveNotes: {
          beginner: 'Giving every room its own unique key removes the master-key problem.',
          technical: 'Enforce LAPS, restrict east-west 445/3389, and isolate Tier-0 identity hosts.',
          redteam: 'Retest confirms the previously open pivot route is now completely closed.',
          blueteam: 'Continuously audit firewall exceptions and stale admin group memberships.',
          executive: 'Structural hardening reduces both insurance premiums and outage risk.',
        },
      },
    ],
    codeComparison: {
      title: 'East-West Access Policy: Flat Network vs. Scoped Host Firewall',
      language: 'text',
      vulnerableLabel: 'Permissive Flat Workstation Subnet',
      vulnerableSnippet: `ALLOW tcp 10.10.0.0/16 -> 10.10.0.0/16 port 445 (SMB)
ALLOW tcp 10.10.0.0/16 -> 10.10.0.0/16 port 3389 (RDP)
LOCAL_ADMIN: shared_password_all_laptops`,
      secureLabel: 'Segmented Zero-Lateral-Trust Policy',
      secureSnippet: `DENY  tcp WORKSTATIONS -> WORKSTATIONS port 445,3389,5985
ALLOW tcp ADMIN_JUMP_HOST -> SERVERS port 5986 (TLS WinRM)
LOCAL_ADMIN: unique_rotated_per_device (LAPS)
ALERT: event_4624_type_3 distinct_dest_hosts >= 5 in 10m`,
      explanation:
        'Normal user workstations never need direct SMB or WinRM access to one another. Blocking peer-to-peer admin ports and rotating unique local passwords collapses lateral movement.',
    },
    quiz: [
      {
        question: 'Which control most directly eliminates shared local administrator credential replay across laptops?',
        options: [
          'Using a longer company-wide shared password',
          'Deploying unique, automatically rotated local admin passwords per device (such as LAPS)',
          'Disabling DHCP on office networks',
          'Increasing screen lock timeout to 30 minutes',
        ],
        correctIndex: 1,
        rationale:
          'When every device has its own unique rotated local admin password, extracting one host’s credential grants zero access to neighboring machines.',
      },
      {
        question: 'What does a sudden spike in Windows Logon Type 3 events from one workstation to many peers suggest?',
        options: [
          'Routine printer driver updates',
          'Potential internal network scanning or lateral movement',
          'A healthy DNS zone transfer',
          'Normal browser cookie expiration',
        ],
        correctIndex: 1,
        rationale:
          'Logon Type 3 records network logons; a single workstation contacting many peers unusually fast indicates possible pivoting or reconnaissance.',
      },
    ],
  },

  // ===================== NETWORK SECURITY ENGINEER =====================
  {
    id: 'tcp-handshake-syn-flood',
    roleId: 'network-engineer',
    order: 1,
    title: 'TCP Three-Way Handshake & SYN Flood Mitigation',
    subtitle:
      'See how reliable connections are established and how SYN cookies keep servers reachable during exhaustion floods.',
    difficulty: 'Foundational',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Never perform stress testing, packet flooding, or load generation against networks you do not own or explicitly have written authorization to test in an isolated lab.',
    keyTerms: [
      {
        term: 'SYN / SYN-ACK / ACK',
        definition:
          'The three control packets used to synchronize sequence numbers and establish a reliable TCP connection.',
      },
      {
        term: 'Half-Open Connection',
        definition:
          'A TCP state (SYN_RECEIVED) where the server has replied with SYN-ACK and is holding memory waiting for the final ACK.',
      },
      {
        term: 'SYN Cookies',
        definition:
          'Stateless cryptographic encoding of connection parameters inside the initial sequence number to avoid allocating memory until ACK arrives.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Holding the line open for prank callers who never speak back',
        explanation:
          'Before sending web pages, two computers politely confirm they can hear each other: "Hello" (SYN), "I hear you" (SYN-ACK), "Great, ready" (ACK). A SYN flood is like thousands of callers ringing the receptionist, saying "Hello," and immediately staying silent so real customers get a busy signal. SYN cookies let the server skip holding a notepad until the caller actually responds.',
        keyPoints: [
          'Every normal web connection starts with a three-step greeting.',
          'Waiting for silent callers fills up the server’s temporary waiting list.',
          'Stateless cookies and edge rate-limiting keep the door open for real users.',
        ],
        analogyOrExample:
          'Instead of reserving a restaurant table for every phone ring, the host hands out a numbered confirmation slip and seats guests only when they show up.',
        actionChecklist: [
          'Enable SYN cookies on public-facing Linux servers and load balancers.',
          'Place DDoS-absorbing edge proxies in front of critical web services.',
          'Monitor half-open connection queue metrics (`SYN_RECV`) during traffic spikes.',
        ],
      },
      technical: {
        headline: 'Backlog queue exhaustion (`sk_max_ack_backlog`) and stateless cookie defense',
        explanation:
          'Upon receiving a TCP SYN packet, the kernel allocates a `request_sock` entry in the SYN backlog queue and sends SYN-ACK with a timer. If spoofed sources never transmit the final ACK, the backlog saturates and legitimate SYNs drop. With `tcp_syncookies = 1`, once the queue fills, the server encodes MSS, timestamp, and a secret hash into the 32-bit ISN and allocates zero memory until a valid ACK returns.',
        keyPoints: [
          'Standard TCP backlog queues are finite and vulnerable to asymmetric spoofing.',
          'SYN cookies verify legitimacy cryptographically via the returned ACK number (`ISN + 1`).',
          'Combine kernel tuning with upstream scrubbing because bandwidth exhaustion happens earlier.',
        ],
        analogyOrExample:
          'Inspecting `ss -tan state syn-recv | wc -l` quickly reveals abnormal half-open buildup before full application timeouts begin.',
        actionChecklist: [
          'Set `net.ipv4.tcp_syncookies = 1` and right-size `somaxconn` / `tcp_max_syn_backlog`.',
          'Deploy ingress BCP 38 / anti-spoofing filters where controlling edge routing.',
          'Use anycast edge proxies to terminate TCP handshakes away from origin servers.',
        ],
      },
      redteam: {
        headline: 'Validating availability resilience strictly inside approved capacity tests',
        explanation:
          'Availability assessments test whether edge protection, SYN cookies, and alerting respond gracefully to abnormal connection surges. Ethical testers use agreed rate caps inside staging environments or dedicated DDoS-test vendors—never unapproved volumetric attacks against live production links.',
        keyPoints: [
          'Verify whether SYN flood protection silently drops legitimate mobile users.',
          'Test how quickly network monitoring flags rising `SYN_RECV` ratios.',
          'Document exact timeout behavior and recovery time after the test stops.',
        ],
        analogyOrExample:
          'A properly tuned staging load test proves the origin server stays responsive while alerts notify on-call engineers within 60 seconds.',
        actionChecklist: [
          'Coordinate explicit time windows and rate ceilings with network owners.',
          'Monitor origin CPU, backlog counters, and legitimate user latency continuously.',
          'Confirm automated rollback or stop switches are ready before running tests.',
        ],
      },
      blueteam: {
        headline: 'Layered protection: edge scrubbing, kernel cookies, and egress hygiene',
        explanation:
          'Defense works in concentric layers. At the ISP and CDN edge, scrubbers absorb malformed floods before they reach your pipe. At the load balancer and host kernel, SYN cookies prevent state-table exhaustion. Meanwhile, BCP 38 egress filtering ensures your own network never sends spoofed packets outward.',
        keyPoints: [
          'Alert on sudden divergence between incoming SYNs and completed ACKs.',
          'Verify firewalls do not become the weakest state-table bottleneck.',
          'Keep runbooks ready to shift origin DNS behind emergency scrubbing centers.',
        ],
        analogyOrExample:
          'Tracking the SYN-to-ACK completion ratio catches exhaustion storms far earlier than waiting for customer uptime alerts.',
        actionChecklist: [
          'Confirm SYN cookies are enabled on all internet-exposed gateways.',
          'Configure rate thresholds and NetFlow anomaly alerts at edge routers.',
          'Test upstream DDoS mitigation failover annually.',
        ],
      },
      executive: {
        headline: 'Protecting revenue uptime and SLA commitments from simple disruption',
        explanation:
          'Availability attacks require almost no sophistication yet can knock customer portals offline for hours, breaching service-level agreements and eroding trust. Upstream scrubbing and hardened edge architecture keep critical revenue channels reachable at predictable cost.',
        keyPoints: [
          'Downtime directly hits checkout revenue, support volume, and brand trust.',
          'Cloud/CDN edge protection converts unpredictable outage losses into fixed budget.',
          'Availability testing belongs inside annual business-continuity planning.',
        ],
        analogyOrExample:
          'An automatic floodgate costs a fraction of rebuilding a flooded ground floor after a storm.',
        actionChecklist: [
          'Review SLA downtime exposure for primary customer-facing APIs and websites.',
          'Ensure upstream DDoS mitigation covers both transport floods and HTTP surges.',
          'Run one scheduled failover drill per year with engineering leadership.',
        ],
      },
    },
    scenes: [
      {
        id: 'tcp-1',
        index: 0,
        title: 'Client Sends SYN',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Client initiates contact with a synchronize (SYN) flag.',
        nodeLabels: ['Client', 'Edge Router', 'Server Queue', 'App Worker'],
        statusLabel: 'SYN Sent',
        statusTone: 'nominal',
        narration:
          'Every reliable TCP connection begins when a client sends a SYN packet asking the server to agree on starting sequence numbers.',
        perspectiveNotes: {
          beginner: 'Step one is saying hello and asking if the line is clear.',
          technical: 'Client picks an initial sequence number (ISN) and sets the SYN flag.',
          redteam: 'Observe baseline handshake timing before any approved capacity check.',
          blueteam: 'Log normal SYN/sec baseline per public service for anomaly detection.',
          executive: 'Healthy handshakes are the foundation of fast customer page loads.',
        },
      },
      {
        id: 'tcp-2',
        index: 1,
        title: 'Server Replies SYN-ACK',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Server acknowledges and allocates a temporary backlog slot.',
        nodeLabels: ['Client', 'SYN-ACK', 'SYN Backlog', 'Wait State'],
        statusLabel: 'Half-Open Slot',
        statusTone: 'nominal',
        narration:
          'The server replies with SYN-ACK and temporarily sets aside a small slot in its backlog queue while waiting for confirmation.',
        perspectiveNotes: {
          beginner: 'The host writes down your reservation and waits for you to confirm.',
          technical: 'Without cookies, the kernel reserves a request_sock entry in SYN_RECEIVED.',
          redteam: 'Half-open state asymmetry explains why small floods can exhaust memory.',
          blueteam: 'Monitor backlog utilization alongside legitimate connection latency.',
          executive: 'Small unmitigated bottlenecks can stall much larger application servers.',
        },
      },
      {
        id: 'tcp-3',
        index: 2,
        title: 'Normal ACK vs. Silent Flood',
        durationSec: 14,
        diagramStage: 2,
        visualCaption: 'Flooding SYNs without returning ACKs fills the waiting queue.',
        nodeLabels: ['Spoofed SYNs', 'No ACK Reply', 'Queue Full', 'Users Dropped'],
        statusLabel: 'Queue Exhausted',
        statusTone: 'critical',
        narration:
          'In a SYN flood, spoofed senders never return the final ACK. As the waiting list fills up, legitimate customers get turned away at the door.',
        perspectiveNotes: {
          beginner: 'Prank callers fill every waiting line so real callers hear busy signals.',
          technical: 'Unacknowledged slots linger until retransmission timers expire.',
          redteam: 'Only verify flood tolerance inside isolated, explicitly approved test beds.',
          blueteam: 'Spot sharp spikes in SYN-to-ACK mismatch ratios via NetFlow.',
          executive: 'Unprotected queues turn cheap traffic bursts into visible outages.',
        },
      },
      {
        id: 'tcp-4',
        index: 3,
        title: 'Stateless SYN Cookies Engage',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Server encodes state into the sequence number without storing memory.',
        nodeLabels: ['Incoming SYN', 'HMAC Cookie', 'Reply ISN', 'Zero Memory'],
        statusLabel: 'Cookie Active',
        statusTone: 'warning',
        narration:
          'When SYN cookies engage, the server encodes handshake details mathematically inside its reply sequence number—holding zero memory for silent callers.',
        perspectiveNotes: {
          beginner: 'Hand out a claim ticket instead of holding a chair before guests arrive.',
          technical: 'Server hashes tuple, MSS, and timestamp into the 32-bit SYN-ACK ISN.',
          redteam: 'Verify edge devices do not break cookies when forwarding valid options.',
          blueteam: 'Enable tcp_syncookies = 1 as standard hardening baseline across Linux hosts.',
          executive: 'Low-cost kernel hardening keeps critical services steady during surges.',
        },
      },
      {
        id: 'tcp-5',
        index: 4,
        title: 'Legitimate ACK Verified',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Real client returns valid ACK + 1 and establishes its session cleanly.',
        nodeLabels: ['Valid ACK', 'Hash Check', 'Session Open', 'Protected'],
        statusLabel: 'Traffic Restored',
        statusTone: 'protected',
        narration:
          'Real clients faithfully return the next sequence number. The server verifies the cookie math, opens the session, and drops fake traffic harmlessly.',
        perspectiveNotes: {
          beginner: 'Only real guests bring back the claim ticket, so everyone genuine gets seated.',
          technical: 'Reconstructing socket state only upon verified ACK eliminates queue exhaustion.',
          redteam: 'Confirm legitimate HTTPS requests succeed at full speed during mitigation.',
          blueteam: 'Pair kernel cookies with upstream scrubbing to protect raw bandwidth.',
          executive: 'Customers stay connected and SLAs remain intact under pressure.',
        },
      },
    ],
    codeComparison: {
      title: 'Linux Kernel Hardening: Vulnerable Default vs. SYN-Cookie Protection',
      language: 'ini',
      vulnerableLabel: 'Weak Backlog Handling',
      vulnerableSnippet: `net.ipv4.tcp_syncookies = 0
net.ipv4.tcp_max_syn_backlog = 128
net.core.somaxconn = 128`,
      secureLabel: 'Hardened Edge Transport Config',
      secureSnippet: `net.ipv4.tcp_syncookies = 1
net.ipv4.tcp_max_syn_backlog = 4096
net.ipv4.tcp_synack_retries = 2
net.core.somaxconn = 4096`,
      explanation:
        'Enabling stateless SYN cookies, trimming excessive SYN-ACK retries, and sizing socket queues properly prevents small half-open floods from stalling legitimate TCP connections.',
    },
    quiz: [
      {
        question: 'How do SYN cookies defend a server against backlog exhaustion?',
        options: [
          'By blocking all incoming TCP connections during high traffic',
          'By encoding handshake state mathematically in the sequence number until a valid ACK returns',
          'By switching all traffic permanently from TCP to ICMP',
          'By forcing every browser to solve an image puzzle inside the kernel',
        ],
        correctIndex: 1,
        rationale:
          'SYN cookies store no memory per half-open request; the server validates the client only when a genuine matching ACK packet comes back.',
      },
      {
        question: 'Why are SYN cookies alone not enough against massive volumetric DDoS attacks?',
        options: [
          'SYN cookies only work on IPv6 networks',
          'They protect server memory, but cannot prevent incoming flood traffic from saturating the network link itself',
          'They disable HTTPS encryption automatically',
          'They require restarting the server every hour',
        ],
        correctIndex: 1,
        rationale:
          'Once a raw flood fills your internet bandwidth pipe, upstream scrubbing at the ISP or CDN edge is required to drop junk traffic before arrival.',
      },
    ],
  },

  {
    id: 'tls-key-exchange-mitm',
    roleId: 'network-engineer',
    order: 2,
    title: 'TLS 1.3 Key Exchange & MITM Prevention',
    subtitle:
      'Understand how browsers verify server identity and agree on encrypted session keys across untrusted networks.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Never intercept or decrypt user traffic without explicit legal authorization and informed endpoint trust configuration (e.g., corporate testing labs).',
    keyTerms: [
      {
        term: 'ECDHE',
        definition:
          'Elliptic Curve Diffie-Hellman Ephemeral key exchange allowing two parties to derive a shared secret over a public channel with forward secrecy.',
      },
      {
        term: 'Certificate Authority (CA)',
        definition:
          'Trusted issuer that cryptographically signs server certificates binding a domain name to its public key.',
      },
      {
        term: 'Perfect Forward Secrecy',
        definition:
          'Property ensuring that even if a server’s long-term private key is later stolen, past recorded traffic cannot be decrypted.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking an official passport before whispering a shared secret',
        explanation:
          'Public Wi-Fi is like a crowded café where anyone nearby can overhear you. TLS 1.3 solves two separate problems: first, the website shows a digital passport signed by a trusted authority so you know it isn’t an impostor; second, you both mix fresh secret numbers to create a one-time lockbox code nobody listening in can guess.',
        keyPoints: [
          'Encryption without identity verification still lets an impostor read your data.',
          'Certificates prove you are talking to the real domain, not a café eavesdropper.',
          'Fresh one-time session keys protect yesterday’s traffic even after a future leak.',
        ],
        analogyOrExample:
          'Imagine mixing two secret paint colors in public—outsiders see the finished shade, not the ingredients needed to recreate your private key.',
        actionChecklist: [
          'Never click past browser certificate warnings on untrusted Wi-Fi.',
          'Redirect all HTTP traffic permanently to HTTPS with HSTS enabled.',
          'Automate certificate renewal so valid sites never look suspicious.',
        ],
      },
      technical: {
        headline: '1-RTT ephemeral handshake, certificate validation, and AEAD ciphers',
        explanation:
          'TLS 1.3 removes legacy static RSA key transport and weak CBC/RC4 ciphers. The client sends supported cipher suites and an ephemeral Diffie-Hellman key share in `ClientHello`. The server replies with its key share, certificate chain, and `CertificateVerify` signature in `ServerHello`—completing an authenticated, forward-secret AEAD tunnel (AES-GCM or ChaCha20-Poly1305) in one round trip.',
        keyPoints: [
          'Client validates signature chain up to a trusted root CA, expiry window, and SAN match.',
          'Ephemeral session keys are discarded immediately after connection teardown.',
          'HSTS (`Strict-Transport-Security`) eliminates initial plaintext HTTP downgrade risks.',
        ],
        analogyOrExample:
          'Dropping TLS 1.0/1.1 and static RSA shrinks handshake latency while ensuring captured pcaps remain unreadable even if the server key later leaks.',
        actionChecklist: [
          'Restrict server configs strictly to TLS 1.2 (AEAD + ECDHE) and TLS 1.3.',
          'Deploy HSTS headers with long `max-age` after validating HTTPS on all subdomains.',
          'Monitor Certificate Transparency logs for unauthorized certificates issued to your domains.',
        ],
      },
      redteam: {
        headline: 'Auditing downgrade paths, weak ciphers, and missing HSTS headers',
        explanation:
          'Authorized transport assessments check whether servers still accept deprecated protocols, expired certificates, mismatched hostnames, or weak ciphers. Assessors also verify whether mobile apps validate certificate chains properly instead of blindly trusting every certificate on the network.',
        keyPoints: [
          'A single subdomain lacking HSTS can allow session cookie stripping over plain HTTP.',
          'Hardcoded insecure TLS bypasses in mobile code expose API tokens immediately.',
          'Missing CAA DNS records widen the pool of CAs permitted to issue certificates.',
        ],
        analogyOrExample:
          'Testing with a self-signed lab proxy quickly confirms whether a mobile app correctly rejects untrusted certificates rather than failing open.',
        actionChecklist: [
          'Scan authorized endpoints for TLS 1.0/1.1 support and expiring certificates.',
          'Verify mobile clients never disable hostname or chain verification in release builds.',
          'Check DNS CAA records to restrict issuance to approved certificate authorities.',
        ],
      },
      blueteam: {
        headline: 'Lifecycle automation, CT monitoring, and strict transport baselines',
        explanation:
          'Blue teams pair modern TLS configuration with automated issuance and continuous monitoring. Automated ACME renewals prevent surprise outages, while Certificate Transparency alerts catch rogue certificates quickly. Strong cipher policies also simplify compliance auditing across load balancers and API gateways.',
        keyPoints: [
          'Automate renewal at 30 days remaining to eliminate manual expiration incidents.',
          'Pin or monitor root CA changes and unexpected certificate issuers.',
          'Maintain an inventory of internal service-to-service TLS (mTLS) certificates.',
        ],
        analogyOrExample:
          'Certificate Transparency alerts flag a lookalike or unauthorized cert within minutes of issuance instead of months later.',
        actionChecklist: [
          'Enforce TLS 1.3 preference across CDN, ingress, and API gateways.',
          'Add `includeSubDomains` and HSTS headers cleanly across production domains.',
          'Track certificate expiry dates in automated observability dashboards.',
        ],
      },
      executive: {
        headline: 'Securing customer trust, privacy compliance, and zero-outage renewals',
        explanation:
          'Modern encryption protects sensitive customer transactions across every coffee shop, home router, and backbone link they cross. Just as importantly, automating certificate management removes one of the most common causes of embarrassing self-inflicted website outages.',
        keyPoints: [
          'Upgrading to TLS 1.3 simultaneously strengthens security and speeds up checkout pages.',
          'Expired certificates trigger scary browser warnings that cost immediate conversions.',
          'Strong transport standards satisfy PCI DSS, SOC 2, and GDPR baseline expectations.',
        ],
        analogyOrExample:
          'An expired certificate feels to a customer exactly like walking up to a bank door with a taped warning sign across the glass.',
        actionChecklist: [
          'Approve automated certificate lifecycle tooling to end manual spreadsheet tracking.',
          'Require TLS 1.2+ / 1.3 standards in third-party vendor security questionnaires.',
          'Confirm renewal alerts notify a team distribution list, never a single individual.',
        ],
      },
    },
    scenes: [
      {
        id: 'tls-1',
        index: 0,
        title: 'ClientHello & Key Share',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Browser announces TLS 1.3 support and sends its fresh public share.',
        nodeLabels: ['Browser', 'ClientHello', 'Untrusted Net', 'Web Server'],
        statusLabel: 'Initiating TLS 1.3',
        statusTone: 'nominal',
        narration:
          'In TLS 1.3, the browser kicks off the handshake with its preferred modern ciphers and a freshly generated ephemeral public key share.',
        perspectiveNotes: {
          beginner: 'You send over your first secret-mixing ingredient and preferred language.',
          technical: 'ClientHello carries supported AEAD suites and an ECDHE key_share extension.',
          redteam: 'Check whether the server accepts downgraded TLS 1.0 or weak cipher offers.',
          blueteam: 'Disable legacy protocols so weak handshakes are rejected immediately.',
          executive: 'Faster 1-RTT handshakes improve page speed while boosting security.',
        },
      },
      {
        id: 'tls-2',
        index: 1,
        title: 'Server Certificate & Signature',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Server returns its own key share plus a CA-signed identity certificate.',
        nodeLabels: ['Web Server', 'Root CA', 'Certificate', 'Browser'],
        statusLabel: 'Verifying Identity',
        statusTone: 'nominal',
        narration:
          'The server replies with its own key share and a certificate signed by a trusted authority proving it genuinely owns the domain name.',
        perspectiveNotes: {
          beginner: 'The website flashes an official passport so you know it isn’t a café impostor.',
          technical: 'CertificateVerify proves possession of the private key matching the SAN.',
          redteam: 'Verify apps never skip certificate chain or hostname validation.',
          blueteam: 'Monitor Certificate Transparency logs for rogue issuances on your domain.',
          executive: 'Automated renewals prevent expired passports from scaring away buyers.',
        },
      },
      {
        id: 'tls-3',
        index: 2,
        title: 'Intercept Attempt Fails',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'An impostor without the CA-signed private key triggers a hard warning.',
        nodeLabels: ['Client', 'Impostor Proxy', 'Chain Mismatch', 'Blocked'],
        statusLabel: 'MITM Rejected',
        statusTone: 'critical',
        narration:
          'If an eavesdropper tries to substitute a fake certificate, the signature chain fails immediately and the browser refuses to send any sensitive data.',
        perspectiveNotes: {
          beginner: 'A forged passport fails inspection, stopping the conversation before secrets flow.',
          technical: 'Missing trusted issuer signature aborts the handshake prior to Finished.',
          redteam: 'Test downgrade paths and missing HSTS where initial HTTP can be stripped.',
          blueteam: 'Train users never to click through unexpected certificate warnings.',
          executive: 'HSTS prevents impostors from quietly downgrading secure banking links.',
        },
      },
      {
        id: 'tls-4',
        index: 3,
        title: 'Ephemeral Secret Derived',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Both sides independently compute the identical one-time session key.',
        nodeLabels: ['Client Share', 'Server Share', 'HKDF Keys', 'Forward Secrecy'],
        statusLabel: 'Keys Derived',
        statusTone: 'warning',
        narration:
          'Using ephemeral Diffie-Hellman math, both sides derive identical encryption keys without ever transmitting the secret across the network.',
        perspectiveNotes: {
          beginner: 'Both parties finish with the exact same lockbox code, unheard by bystanders.',
          technical: 'HKDF derives traffic keys for AES-GCM or ChaCha20-Poly1305 AEAD records.',
          redteam: 'Ensure static RSA key transport is fully disabled to maintain forward secrecy.',
          blueteam: 'Verify past traffic remains safe even if a server key must be rotated.',
          executive: 'Forward secrecy sharply limits fallout if an encryption key is ever exposed.',
        },
      },
      {
        id: 'tls-5',
        index: 4,
        title: 'Encrypted Tunnel Active',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Application traffic flows confidentially with integrity protection.',
        nodeLabels: ['Browser', 'AEAD Tunnel', 'Tamper Check', 'Web Server'],
        statusLabel: 'Encrypted',
        statusTone: 'protected',
        narration:
          'All HTTP traffic now travels inside an encrypted, tamper-evident tunnel. Even altering a single bit in transit causes the receiver to reject it cleanly.',
        perspectiveNotes: {
          beginner: 'Your private conversation stays sealed and unaltered from end to end.',
          technical: 'AEAD authentication tags guarantee confidentiality and packet integrity.',
          redteam: 'Confirm sensitive cookies carry Secure, HttpOnly, and SameSite attributes.',
          blueteam: 'Enforce HSTS headers so future visits jump straight to HTTPS.',
          executive: 'Verified end-to-end encryption safeguards customer privacy and trust.',
        },
      },
    ],
    codeComparison: {
      title: 'Web Server TLS Configuration: Legacy Weak vs. Modern TLS 1.3 Baseline',
      language: 'nginx',
      vulnerableLabel: 'Legacy Weak Transport Config',
      vulnerableSnippet: `ssl_protocols TLSv1 TLSv1.1 TLSv1.2;
ssl_ciphers HIGH:!aNULL:!MD5:RC4;
# Missing Strict-Transport-Security header`,
      secureLabel: 'Hardened TLS 1.3 + HSTS Config',
      secureSnippet: `ssl_protocols TLSv1.2 TLSv1.3;
ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
ssl_prefer_server_ciphers off;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;`,
      explanation:
        'Removing deprecated TLS 1.0/1.1, enforcing ephemeral AEAD suites, and adding HSTS blocks downgrade attacks while keeping modern handshakes fast.',
    },
    quiz: [
      {
        question: 'What does Perfect Forward Secrecy guarantee?',
        options: [
          'A website never needs to renew its TLS certificate',
          'Even if a server’s long-term private key is stolen later, previously recorded traffic cannot be decrypted',
          'Attackers cannot send phishing emails to your domain',
          'Every HTTP request is automatically compressed',
        ],
        correctIndex: 1,
        rationale:
          'Forward secrecy uses temporary ephemeral key shares discarded after each session, protecting past recorded communications.',
      },
      {
        question: 'Which HTTP response header prevents browsers from trying an initial plaintext HTTP connection?',
        options: [
          'Content-Type',
          'Cache-Control',
          'Strict-Transport-Security (HSTS)',
          'Accept-Language',
        ],
        correctIndex: 2,
        rationale:
          'HSTS instructs the browser to automatically upgrade future visits to HTTPS directly, blocking plaintext downgrade interception.',
      },
    ],
  },

  {
    id: 'zero-trust-segmentation',
    roleId: 'network-engineer',
    order: 3,
    title: 'Zero Trust Segmentation & Micro-Perimeter Design',
    subtitle:
      'Replace implicit office-network trust with per-request identity verification and fine-grained service boundaries.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Network architecture changes and segmentation audits must follow change-control approval to prevent unintended disruption to safety-critical or production services.',
    keyTerms: [
      {
        term: 'Zero Trust',
        definition:
          'Security model where network location alone never grants implicit trust; every request is verified by identity, device health, and context.',
      },
      {
        term: 'Micro-Segmentation',
        definition:
          'Splitting internal networks into small isolated zones with explicit service-to-service access policies.',
      },
      {
        term: 'Policy Enforcement Point (PEP)',
        definition:
          'Gateway, proxy, or host control that verifies every request against centralized policy before forwarding traffic.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Replacing a castle moat with room-by-room keycards',
        explanation:
          'Old networks acted like castles: hard walls outside, total trust once you crossed the drawbridge. In a world of remote work and cloud apps, that moat breaks down. Zero trust checks your identity badge and laptop health at every single doorway—whether you work from the office or from home.',
        keyPoints: [
          'Being inside the office Wi-Fi should not unlock every internal database.',
          'Every connection checks who you are, which device you use, and whether it’s healthy.',
          'Small locked compartments keep minor mistakes tiny and containable.',
        ],
        analogyOrExample:
          'A hospital keycard opens the floor where a nurse works, not the pharmacy vault or billing archive—even while standing inside the same building.',
        actionChecklist: [
          'Require verified identity and healthy device checks for internal apps.',
          'Grant access to specific apps rather than broad whole-network VPN tunnels.',
          'Re-verify access immediately when a device falls out of compliance.',
        ],
      },
      technical: {
        headline: 'Decoupling identity, device posture, and service-level authorization',
        explanation:
          'Zero trust architecture separates the Policy Decision Point (PDP) from distributed Policy Enforcement Points (PEPs). Each request carries cryptographically verified user identity (OIDC/mTLS), device posture assertions (OS patch level, disk encryption), and resource intent. East-west micro-segmentation enforces explicit allowlists (`frontend -> orders-api:8443`), denying implicit subnet reachability.',
        keyPoints: [
          'Use mTLS with short-lived workload certificates for service-to-service auth.',
          'Default-deny policies force explicit documentation of legitimate data flows.',
          'Log every allow/deny policy decision for continuous drift analysis.',
        ],
        analogyOrExample:
          'A compromised static marketing container cannot connect to the billing database when network policy allows only `checkout-service` with a valid SPIFFE identity.',
        actionChecklist: [
          'Start with flow logging in monitor mode before flipping micro-segments to deny.',
          'Replace broad L3 VPN subnets with identity-aware L7 application proxies.',
          'Automate workload identity rotation via short-lived mTLS certificates.',
        ],
      },
      redteam: {
        headline: 'Testing whether implicit network reachability undermines identity controls',
        explanation:
          'During authorized internal assessments, penetration testers verify whether zero-trust policies are truly enforced or merely cosmetic. Common bypasses include legacy management VLANs, over-broad default security groups, or health endpoints accessible without service authentication.',
        keyPoints: [
          'Test reachability across namespaces, environments (dev vs. prod), and legacy ports.',
          'Check whether revoking device compliance blocks access right away.',
          'Look for overly generous service allowlists that restore flat-network behavior.',
        ],
        analogyOrExample:
          'Proving that a dev container can query a production read-replica immediately highlights a missing environment boundary.',
        actionChecklist: [
          'Confirm permitted target subnets and services before scanning boundaries.',
          'Verify both ingress and egress restrictions on segmented workloads.',
          'Highlight legacy flat paths that bypass the identity-aware proxy.',
        ],
      },
      blueteam: {
        headline: 'Smaller blast radius and crystal-clear policy violation alerts',
        explanation:
          'Micro-segmentation makes defensive monitoring dramatically quieter and sharper. Because legitimate services only talk over documented ports, any unauthorized connection attempt to an unapproved zone immediately creates a high-signal alert rather than hiding inside normal office chatter.',
        keyPoints: [
          'Explicit deny logs surface reconnaissance instantly with minimal false positives.',
          'Automate policy rollback checks to prevent accidental service outages.',
          'Separate management planes (SSH/DB consoles) behind strict step-up MFA.',
        ],
        analogyOrExample:
          'Instead of hunting through a crowded city square, analysts watch a handful of clearly labeled security doors.',
        actionChecklist: [
          'Build allowlists iteratively from 30 days of verified flow telemetry.',
          'Alert on any denied attempt targeting production data stores or identity nodes.',
          'Review temporary exception rules monthly and auto-expire unused entries.',
        ],
      },
      executive: {
        headline: 'Enabling safe remote work while shrinking breach blast radius',
        explanation:
          'Zero trust is not a single boxed product—it is a phased operating model that reduces dependency on fragile VPNs while dramatically limiting damage when an account or device is compromised. Start with the most critical systems first to show measurable risk reduction fast.',
        keyPoints: [
          'Prioritize identity, device posture, and crown-jewel app boundaries before edge cases.',
          'Modern app access often speeds up remote work compared to congested corporate VPNs.',
          'Incremental rollouts deliver value quickly without disruptive "rip and replace" projects.',
        ],
        analogyOrExample:
          'Protecting the most valuable rooms first yields 80% of the safety benefit in a fraction of the project timeline.',
        actionChecklist: [
          'Map the top five business-critical applications for phased zero-trust migration.',
          'Track percentage of employee devices passing posture checks before access.',
          'Measure reduction in broad whole-network VPN entitlements quarterly.',
        ],
      },
    },
    scenes: [
      {
        id: 'zt-1',
        index: 0,
        title: 'Legacy Perimeter Assumption',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Traditional castle-and-moat trusts anything once inside the VPN.',
        nodeLabels: ['VPN User', 'Outer Wall', 'Flat LAN', 'All Servers'],
        statusLabel: 'Implicit Trust',
        statusTone: 'warning',
        narration:
          'Traditional networks trust everyone once they cross the outer firewall. If one laptop or contractor account is compromised, everything inside sits exposed.',
        perspectiveNotes: {
          beginner: 'Once past the lobby guard, every interior hallway door stands unlocked.',
          technical: 'Flat L3 VPN tunnels grant broad subnet access regardless of target app.',
          redteam: 'Legacy implicit trust lets a single foothold explore unrelated production zones.',
          blueteam: 'Wide internal reach makes malicious east-west noise hard to distinguish.',
          executive: 'Remote and cloud workloads make the single outer moat obsolete.',
        },
      },
      {
        id: 'zt-2',
        index: 1,
        title: 'Identity & Device Check',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Every request verifies user MFA identity and healthy device posture.',
        nodeLabels: ['User + MFA', 'Device Health', 'Policy Engine', 'Decision'],
        statusLabel: 'Verifying Context',
        statusTone: 'nominal',
        narration:
          'Zero trust removes implicit trust. Every request checks verified identity, MFA strength, and whether the connecting device is patched and encrypted.',
        perspectiveNotes: {
          beginner: 'You show your badge and prove your laptop is safe at every single door.',
          technical: 'PDP combines OIDC claims, device posture telemetry, and risk context.',
          redteam: 'Test whether stale sessions stay open after a device becomes non-compliant.',
          blueteam: 'Step-up authentication blocks risky requests automatically.',
          executive: 'Remote staff access apps safely without needing bulky whole-network VPNs.',
        },
      },
      {
        id: 'zt-3',
        index: 2,
        title: 'Per-Service Micro-Perimeter',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Requests pass through a dedicated proxy enforcing least-privilege app rules.',
        nodeLabels: ['PEP Proxy', 'App Allowlist', 'Short mTLS', 'Target API'],
        statusLabel: 'Scoped Access',
        statusTone: 'nominal',
        narration:
          'The Policy Enforcement Point grants access strictly to the one approved service—never the entire surrounding network—using short-lived encrypted identities.',
        perspectiveNotes: {
          beginner: 'Your keycard opens your assigned office, not the building master vault.',
          technical: 'Workload mTLS identities replace static IP allowlists across dynamic clouds.',
          redteam: 'Confirm dev workloads cannot pivot directly to production data tiers.',
          blueteam: 'Maintain documented flow policies with automated drift alerting.',
          executive: 'Phased rollouts protect crown-jewel systems without halting delivery.',
        },
      },
      {
        id: 'zt-4',
        index: 3,
        title: 'Unauthorized Pivot Denied',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Attempted cross-zone access fails closed and raises a clean alert.',
        nodeLabels: ['Compromised', 'PEP Gate', 'Rule Deny', 'SOC Alert'],
        statusLabel: 'Blocked & Logged',
        statusTone: 'critical',
        narration:
          'When a compromised host attempts to reach an unapproved database zone, the boundary fails closed and generates a crisp, unmistakable alert.',
        perspectiveNotes: {
          beginner: 'A locked door stops the intruder and immediately notifies security.',
          technical: 'Default-deny micro-segmentation drops unapproved TCP/L7 flows instantly.',
          redteam: 'Validating the deny log proves controls actively detect boundary testing.',
          blueteam: 'Explicit policy denials cut alert noise dramatically.',
          executive: 'A single mistake stays contained instead of triggering company-wide outage.',
        },
      },
      {
        id: 'zt-5',
        index: 4,
        title: 'Continuous Re-Evaluation',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Posture and risk signals stay under continuous review throughout the session.',
        nodeLabels: ['Live Signal', 'Risk Engine', 'Dynamic Policy', 'Resilient'],
        statusLabel: 'Continuously Verified',
        statusTone: 'protected',
        narration:
          'Trust is never permanent. As risk changes, policies adapt dynamically—revoking stale sessions before small anomalies grow into full breaches.',
        perspectiveNotes: {
          beginner: 'Doors keep checking conditions instead of trusting yesterday’s entry.',
          technical: 'Short-lived tokens and continuous posture feeds drive near-real-time revocation.',
          redteam: 'Confirm revocation actually cuts active connections within expected SLAs.',
          blueteam: 'Feed endpoint risk scores directly into conditional access rules.',
          executive: 'Zero trust turns security into a measurable, adaptable safety net.',
        },
      },
    ],
    codeComparison: {
      title: 'Network Access Policy: Broad Subnet Trust vs. Identity-Scoped Policy',
      language: 'yaml',
      vulnerableLabel: 'Flat Network Allow Rule',
      vulnerableSnippet: `policy: corp_vpn_access
source: vpn-users-subnet (10.20.0.0/16)
destination: internal-datacenter (10.50.0.0/16)
ports: any`,
      secureLabel: 'Zero-Trust Micro-Segment Policy',
      secureSnippet: `policy: billing_console_access
source_identity: role == "finance-analyst" && mfa == "fido2"
device_posture: disk_encrypted == true && os_current == true
destination: service == "billing-portal" port 443 (mTLS)
default_action: deny_and_log`,
      explanation:
        'Granting access by subnet exposes every server in the range. Conditioning access on verified identity, device health, and exact target service shrinks blast radius dramatically.',
    },
    quiz: [
      {
        question: 'What is the core principle separating Zero Trust from a traditional castle-and-moat network?',
        options: [
          'Removing all firewalls and relying purely on encryption',
          'Never granting implicit trust based solely on network location',
          'Disallowing employees from working remotely',
          'Replacing passwords with shared team passcodes',
        ],
        correctIndex: 1,
        rationale:
          'Zero trust verifies identity, device posture, and authorization on every request whether the caller is inside or outside the office.',
      },
      {
        question: 'Why should micro-segmentation policies usually begin in monitor/log-only mode?',
        options: [
          'Monitor mode permanently prevents all attacks without rules',
          'To map legitimate service flows first and avoid accidentally breaking production traffic',
          'Because firewalls cannot log denied packets',
          'To slow down external visitors',
        ],
        correctIndex: 1,
        rationale:
          'Observing real traffic first ensures every legitimate dependency is allowlisted cleanly before flipping the boundary to default-deny.',
      },
    ],
  },

  // ===================== GRC & SECURITY LEAD =====================
  {
    id: 'stride-threat-modeling',
    roleId: 'grc-lead',
    order: 1,
    title: 'STRIDE Threat Modeling for New Releases',
    subtitle:
      'Find design-level security flaws on a whiteboard before a single line of vulnerable code reaches production.',
    difficulty: 'Foundational',
    durationLabel: '1 min 04s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Threat modeling examines your own architecture proactively to eliminate risk before deployment. Frame findings constructively around system design, never individual blame.',
    keyTerms: [
      {
        term: 'Trust Boundary',
        definition:
          'A line across a data-flow diagram where data crosses from one privilege or verification level to another (e.g., browser to API).',
      },
      {
        term: 'STRIDE',
        definition:
          'Mnemonic covering six threat categories: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.',
      },
      {
        term: 'Compensating Control',
        definition:
          'An alternative safeguard that lowers risk when fixing the original design flaw directly is temporarily impractical.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stress-testing house blueprints before pouring concrete',
        explanation:
          'It costs very little to move a door on a paper floorplan and a fortune to knock down a brick wall after construction. Threat modeling does that for software: teams draw how information moves, ask "what could go wrong here?" using six simple prompts, and bake safety right into the design.',
        keyPoints: [
          'Draw the system first so everyone shares the same mental picture.',
          'Pay closest attention wherever data crosses from untrusted to trusted areas.',
          'Fix big architectural flaws early instead of chasing bugs forever later.',
        ],
        analogyOrExample:
          'Checking lock placement and fire exits on a blueprint takes an hour; retrofitting them after opening day shuts down the building.',
        actionChecklist: [
          'Ask four plain questions: What are we building? What can go wrong? What will we do? Did we check?',
          'Invite developers, product owners, and security together in one 45-minute session.',
          'Turn top three risks directly into normal engineering tickets.',
        ],
      },
      technical: {
        headline: 'Data-flow decomposition across trust boundaries using STRIDE prompts',
        explanation:
          'Build a Data Flow Diagram (DFD) containing external entities, processes, data stores, data flows, and explicit trust boundaries. Walk every crossing edge and component through Spoofing (authN), Tampering (integrity), Repudiation (audit logs), Information Disclosure (confidentiality), Denial of Service (availability), and Elevation of Privilege (authZ).',
        keyPoints: [
          'Focus sharpest scrutiny on trust-boundary crossings such as webhook ingress or admin APIs.',
          'Map each confirmed threat to a concrete technical mitigation and verification test.',
          'Store threat models alongside code in Markdown so they stay version-controlled.',
        ],
        analogyOrExample:
          'Inspecting a payment webhook edge quickly surfaces Tampering (missing HMAC check) and Repudiation (no immutable event ID log).',
        actionChecklist: [
          'Version your DFD inside the repo so reviewers revisit it on major changes.',
          'Link every high-severity STRIDE finding to a unit or integration security test.',
          'Verify default-deny authorization on every newly exposed process node.',
        ],
      },
      redteam: {
        headline: 'Turning design assumptions into targeted ethical test plans',
        explanation:
          'Threat models make penetration tests dramatically smarter. Instead of guessing blindly, assessors inspect the trust boundaries and ask which assumptions fail under real pressure—for example, whether an internal service trusts a spoofable header or skips object-level authorization checks.',
        keyPoints: [
          'Highest-impact findings often break a design assumption rather than a single syntax bug.',
          'Compare documented trust boundaries against actual deployed network reality.',
          'Validate whether compensating controls truly block abuse paths.',
        ],
        analogyOrExample:
          'When a design assumes "only our mobile app calls this endpoint," red teamers verify whether direct API calls bypass intended checks.',
        actionChecklist: [
          'Review current architecture diagrams during engagement scoping.',
          'Build test cases directly targeting undocumented or newly added trust crossings.',
          'Update the threat model afterward with any newly discovered paths.',
        ],
      },
      blueteam: {
        headline: 'Designing auditability and alerts before launch day',
        explanation:
          'Repudiation and Information Disclosure prompts directly inform what defenders need on day one. Threat modeling ensures teams emit structured audit logs, protect sensitive secrets, and wire rate limits before a new feature ever sees public traffic.',
        keyPoints: [
          'Require security-relevant events (role changes, exports) to log immutable actor IDs.',
          'Define alert thresholds during design rather than scrambling after an incident.',
          'Flag third-party SaaS integrations needing token scoping and egress rules.',
        ],
        analogyOrExample:
          'Asking "how would we notice mass data scraping?" before launch gets rate alerts shipped alongside version one.',
        actionChecklist: [
          'Confirm audit log fields capture who, what, when, source, and outcome.',
          'Verify sensitive fields are masked from debug and exception logs.',
          'Establish runbook ownership prior to production rollout.',
        ],
      },
      executive: {
        headline: 'Cutting rework costs and accelerating predictable releases',
        explanation:
          'Late-stage security surprises delay launches right before customer deadlines. Lightweight threat modeling catches major compliance and privacy risks during planning—turning security from a last-minute gatekeeper into a predictable engineering habit that saves money.',
        keyPoints: [
          'Design-stage fixes cost dramatically less than post-release emergency patches.',
          'Reserve full threat models for material changes (payments, auth, sensitive data).',
          'Creates clean audit evidence demonstrating "security by design" for customers.',
        ],
        analogyOrExample:
          'A 45-minute design review avoids the multi-week slip caused by discovering a missing encryption control during launch week.',
        actionChecklist: [
          'Embed lightweight threat-review triggers inside existing sprint planning templates.',
          'Track percentage of major features reviewed before coding begins.',
          'Accept residual low-priority risks formally with an owner and review date.',
        ],
      },
    },
    scenes: [
      {
        id: 'stride-1',
        index: 0,
        title: 'Map Data Flows',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Sketch users, APIs, databases, and where data crosses trust levels.',
        nodeLabels: ['Customer App', 'Trust Line', 'API Service', 'Data Store'],
        statusLabel: 'Modeling System',
        statusTone: 'nominal',
        narration:
          'Start with a simple diagram showing users, services, and databases—then draw dashed trust boundaries wherever data enters a more privileged zone.',
        perspectiveNotes: {
          beginner: 'Draw the map of rooms and doors before checking where locks belong.',
          technical: 'Keep DFDs lightweight: entities, processes, stores, flows, and boundaries.',
          redteam: 'Trust boundaries immediately mark the highest-value targets for verification.',
          blueteam: 'Identify every component needing audit telemetry from day one.',
          executive: 'Shared diagrams align product, engineering, and security in under an hour.',
        },
      },
      {
        id: 'stride-2',
        index: 1,
        title: 'Inspect Spoofing & Tampering',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Ask how identity could be faked or requests altered in transit.',
        nodeLabels: ['Spoofing', 'Tampering', 'AuthN Check', 'HMAC Verify'],
        statusLabel: 'Checking Integrity',
        statusTone: 'warning',
        narration:
          'First, test identity and integrity: could someone impersonate another user or silently modify a webhook or request payload on the way in?',
        perspectiveNotes: {
          beginner: 'Can someone pretend to be you or change the numbers on a signed check?',
          technical: 'Mitigate Spoofing with strong AuthN and Tampering with HMAC/AEAD signatures.',
          redteam: 'Check unsigned webhooks, weak tokens, and client-controlled price fields.',
          blueteam: 'Log signature failures and authentication anomalies cleanly.',
          executive: 'Prevents unauthorized account access and financial tampering flaws.',
        },
      },
      {
        id: 'stride-3',
        index: 2,
        title: 'Repudiation & Info Disclosure',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Ensure critical actions leave unforgeable logs and hide private data.',
        nodeLabels: ['Repudiation', 'Disclosure', 'Audit Trail', 'Encryption'],
        statusLabel: 'Privacy & Audit',
        statusTone: 'warning',
        narration:
          'Next, verify accountability and secrecy: could someone deny an action due to missing logs, or read private fields exposed in responses or errors?',
        perspectiveNotes: {
          beginner: 'Keep a clear guestbook and stop private notes from showing up on public slips.',
          technical: 'Mitigate with append-only audit logs, field allowlisting, and encryption.',
          redteam: 'Inspect verbose stack traces, API over-fetching, and backup permissions.',
          blueteam: 'Confirm sensitive PII is scrubbed before hitting debug log stores.',
          executive: 'Directly underpins privacy regulation compliance and forensic readiness.',
        },
      },
      {
        id: 'stride-4',
        index: 3,
        title: 'Availability & Elevation',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Check resource limits and strict authorization on admin actions.',
        nodeLabels: ['DoS Risk', 'Elevation', 'Rate Limits', 'AuthZ Check'],
        statusLabel: 'Boundary Hardened',
        statusTone: 'critical',
        narration:
          'Finally, ask whether heavy requests can knock the service offline or whether a standard user could reach administrator-only endpoints.',
        perspectiveNotes: {
          beginner: 'Make sure one noisy visitor can’t jam the line or walk behind the counter.',
          technical: 'Apply rate limits, bounded payloads, and server-side RBAC/ABAC checks.',
          redteam: 'Probe horizontal and vertical authorization gaps on every state-changing route.',
          blueteam: 'Wire availability alerts and privilege-escalation detections pre-launch.',
          executive: 'Protects uptime SLAs and keeps sensitive admin powers tightly gated.',
        },
      },
      {
        id: 'stride-5',
        index: 4,
        title: 'Track Fixes & Ship Safely',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Convert top findings into backlog tickets with automated tests.',
        nodeLabels: ['Top Risks', 'Backlog Fix', 'Verify Test', 'Sign-Off'],
        statusLabel: 'Ready to Ship',
        statusTone: 'protected',
        narration:
          'Prioritize the highest-impact gaps, convert them into concrete engineering tickets, and verify each control with an automated test before launch.',
        perspectiveNotes: {
          beginner: 'Fix the blueprints now so launch day stays smooth and boring.',
          technical: 'Store findings in the repo and link mitigations to automated CI tests.',
          redteam: 'Re-check residual assumptions during post-launch ethical assessments.',
          blueteam: 'Confirm monitoring dashboards go live alongside the new feature.',
          executive: 'Turns security into predictable engineering rhythm without launch delays.',
        },
      },
    ],
    codeComparison: {
      title: 'Webhook Design Review: Unverified vs. STRIDE-Hardened Handler',
      language: 'ts',
      vulnerableLabel: 'Before Threat Model (Spoofing & Tampering Open)',
      vulnerableSnippet: `export async function POST(req: Request) {
  const event = await req.json();
  await markInvoicePaid(event.invoiceId); // Trusts caller blindly
  return Response.json({ ok: true });
}`,
      secureLabel: 'After Threat Model (HMAC + Replay + Audit)',
      secureSnippet: `export async function POST(req: Request) {
  const raw = await req.text();
  verifyHmacSignature(raw, req.headers.get('x-signature'));
  const event = parseWebhook(raw);
  if (await alreadyProcessed(event.id)) return Response.json({ ok: true });
  await markInvoicePaidAndAudit(event.invoiceId, event.id);
  return Response.json({ ok: true });
}`,
      explanation:
        'A quick STRIDE walkthrough caught spoofing/tampering (fixed via HMAC verification), replay/DoS (idempotency check), and repudiation (audit record).',
    },
    quiz: [
      {
        question: 'In a STRIDE threat model, which threat category directly addresses missing audit trails?',
        options: ['Spoofing', 'Repudiation', 'Denial of Service', 'Tampering'],
        correctIndex: 1,
        rationale:
          'Repudiation occurs when a user or system performs an action without reliable, unforgeable logs to prove who did it and when.',
      },
      {
        question: 'Where on a data-flow diagram should a team focus the deepest STRIDE scrutiny?',
        options: [
          'Only on decorative CSS stylesheets',
          'At trust boundaries where data crosses between different privilege levels',
          'Only on offline printed user manuals',
          'Only after a breach has already happened',
        ],
        correctIndex: 1,
        rationale:
          'Trust boundaries mark transitions between untrusted inputs and privileged systems, making them the most critical risk junctions.',
      },
    ],
  },

  {
    id: 'incident-response-lifecycle',
    roleId: 'grc-lead',
    order: 2,
    title: 'Incident Response Lifecycle & Breach Containment',
    subtitle:
      'Coordinate calm, repeatable containment, evidence preservation, recovery, and post-incident learning under pressure.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'log-pipeline',
    ethicsNote:
      'Preserve legal privilege and chain-of-custody records during real incidents. Coordinate external disclosures strictly through designated legal and leadership contacts.',
    keyTerms: [
      {
        term: 'Containment',
        definition:
          'Short- and long-term actions that halt an incident’s spread without destroying vital forensic evidence.',
      },
      {
        term: 'Chain of Custody',
        definition:
          'Chronological documentation tracking who collected, handled, and analyzed forensic evidence so findings remain trustworthy.',
      },
      {
        term: 'Blameless Post-Mortem',
        definition:
          'Structured review focused on system and process improvements rather than punishing individuals.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Practicing the fire drill so nobody improvises during an emergency',
        explanation:
          'When smoke appears, calm teams don’t argue about who calls the fire department—they follow a practiced checklist. Incident response splits every cyber emergency into clear phases: prepare early, spot the issue, contain the spread, clean up properly, and learn how to prevent a repeat.',
        keyPoints: [
          'Decisions made at 2 a.m. fail when nobody agreed on roles ahead of time.',
          'First stop the bleeding; preserve clues so you actually fix the root cause.',
          'Blameless reviews make people report problems faster next time.',
        ],
        analogyOrExample:
          'An emergency room runs smoothly because triage nurses, surgeons, and coordinators each know their exact role before the ambulance arrives.',
        actionChecklist: [
          'Know who the incident commander and legal contacts are before an emergency.',
          'Keep an offline copy of contact lists in case corporate chat goes down.',
          'Record every decision with timestamps in one shared incident log.',
        ],
      },
      technical: {
        headline: 'Evidence-preserving isolation, eradication, and verified recovery',
        explanation:
          'Effective technical response follows NIST SP 800-61 phases: Preparation, Detection & Analysis, Containment, Eradication & Recovery, and Post-Incident Activity. Avoid immediately wiping compromised hosts before collecting volatile memory, active connections, and disk snapshots; otherwise attackers return via the same unpatched root cause.',
        keyPoints: [
          'Snapshot forensic images and hash artifacts immediately for chain of custody.',
          'Eradicate root causes (patched flaw, rotated keys, removed persistence) before reconnecting.',
          'Restore from verified, clean backups and monitor intensely for re-entry.',
        ],
        analogyOrExample:
          'Rebooting a compromised server too early destroys in-memory indicators that would have revealed the exact entry vector.',
        actionChecklist: [
          'Quarantine network access via EDR or VLAN rather than powering off blindly.',
          'Rotate service credentials, API keys, and signing certificates in coordinated waves.',
          'Validate recovered services with enhanced logging before declaring all-clear.',
        ],
      },
      redteam: {
        headline: 'Adversary-emulation drills that pressure-test playbooks realistically',
        explanation:
          'Authorized red-team and tabletop exercises reveal whether incident playbooks work in real life or only on paper. Testing communication handoffs, backup restoration timing, and out-of-band escalation channels exposes hidden bottlenecks while stakes are zero.',
        keyPoints: [
          'Check whether responders can communicate if primary email or chat is untrusted.',
          'Verify backups actually restore cleanly within the promised recovery window.',
          'Observe where legal, PR, and engineering teams stall awaiting approval.',
        ],
        analogyOrExample:
          'Discovering during a calm drill that backup decryption keys live on the same outage-affected server prevents a real catastrophe.',
        actionChecklist: [
          'Design realistic tabletop injects reflecting the organization’s real tech stack.',
          'Measure time-to-isolate, time-to-escalate, and decision bottlenecks.',
          'Convert drill friction points into updated runbooks with clear owners.',
        ],
      },
      blueteam: {
        headline: 'Clear incident command, scoped containment, and comms discipline',
        explanation:
          'Separate the Incident Commander role (coordinating stakeholders and timeline) from hands-on investigators (analyzing artifacts and isolating hosts). Clear role separation keeps technical responders focused while leadership receives accurate, scheduled status updates instead of chaotic ad-hoc pings.',
        keyPoints: [
          'Use one single source of truth channel and timeline log per incident.',
          'Confirm all affected identity providers and cloud accounts before closing eradication.',
          'Publish brief status updates on a steady cadence (e.g., every 30 minutes).',
        ],
        analogyOrExample:
          'One calm coordinator fielding executive questions protects investigators from losing focus during critical log analysis.',
        actionChecklist: [
          'Assign Incident Commander, Comms Lead, and Technical Lead within 15 minutes.',
          'Verify eradication across endpoints, SaaS apps, and CI/CD pipelines.',
          'Schedule the blameless post-incident review within 5 business days.',
        ],
      },
      executive: {
        headline: 'Protecting reputation, legal obligations, and business continuity',
        explanation:
          'How an organization communicates during an incident often shapes customer trust more than the bug itself. Pre-approved legal notification timelines, cyber-insurance retainers, and practiced decision authority keep leadership calm, accurate, and compliant with breach-reporting deadlines.',
        keyPoints: [
          'Regulatory clocks (e.g., 72-hour reporting rules) start ticking upon awareness.',
          'Pre-negotiated forensics and legal retainers eliminate scrambling under stress.',
          'Avoid premature speculation in public updates—share verified facts calmly.',
        ],
        analogyOrExample:
          'An airline earns passenger trust through honest, timely updates and practiced safety crews—not by hoping emergencies never occur.',
        actionChecklist: [
          'Confirm current emergency contacts for legal counsel, insurers, and PR.',
          'Run one executive tabletop exercise annually involving non-technical leaders.',
          'Ensure recovery budgets prioritize immutable, offline-verified backups.',
        ],
      },
    },
    scenes: [
      {
        id: 'ir-1',
        index: 0,
        title: 'Preparation & Readiness',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Playbooks, offline contacts, and retainers are ready before trouble starts.',
        nodeLabels: ['Playbooks', 'Offline Roster', 'Forensic Kit', 'Ready State'],
        statusLabel: 'Prepared',
        statusTone: 'nominal',
        narration:
          'Strong incident response happens mostly on quiet days—assigning roles, preparing offline contacts, and testing backups long before an alert pages.',
        perspectiveNotes: {
          beginner: 'Keep the fire extinguishers checked and escape map posted clearly.',
          technical: 'Maintain pre-staged forensic collection scripts and isolated analysis storage.',
          redteam: 'Assess readiness realistically through scheduled tabletop simulations.',
          blueteam: 'Verify alert routing and on-call escalation paths every quarter.',
          executive: 'Pre-approved legal and insurance retainers remove costly panic delays.',
        },
      },
      {
        id: 'ir-2',
        index: 1,
        title: 'Detection & Triage Declaration',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Confirmed anomaly elevates into a formal incident with an Incident Commander.',
        nodeLabels: ['Alert', 'Verify Scope', 'Declare SEV', 'Commander'],
        statusLabel: 'Incident Active',
        statusTone: 'warning',
        narration:
          'Once triage confirms a real intrusion, the team declares a severity level, opens a single timeline log, and appoints an Incident Commander.',
        perspectiveNotes: {
          beginner: 'Switch from guessing to an organized team response with one clear leader.',
          technical: 'Preserve UTC timestamps and initial alert indicators in the incident record.',
          redteam: 'Check how long it takes to move from detection to formal command.',
          blueteam: 'Use out-of-band chat if corporate identity infrastructure is suspected.',
          executive: 'Start tracking potential regulatory notification timelines immediately.',
        },
      },
      {
        id: 'ir-3',
        index: 2,
        title: 'Containment Without Wiping Clues',
        durationSec: 14,
        diagramStage: 2,
        visualCaption: 'Isolate compromised systems cleanly while snapshotting forensic artifacts.',
        nodeLabels: ['Isolate Host', 'Snapshot RAM', 'Revoke Keys', 'Contained'],
        statusLabel: 'Stopping Spread',
        statusTone: 'critical',
        narration:
          'Responders quarantine affected machines and revoke active tokens right away—while capturing forensic snapshots so the real root cause stays visible.',
        perspectiveNotes: {
          beginner: 'Close off the damaged room carefully without erasing footprints.',
          technical: 'Network-isolate via EDR, snapshot memory/disk, and document SHA-256 hashes.',
          redteam: 'Verify containment stops secondary persistence channels too.',
          blueteam: 'Keep containment actions synchronized across endpoints, cloud, and SaaS.',
          executive: 'Balanced containment halts losses while protecting legal evidence.',
        },
      },
      {
        id: 'ir-4',
        index: 3,
        title: 'Eradication & Clean Recovery',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Patch root causes, rotate secrets, and restore from verified backups.',
        nodeLabels: ['Fix Root Cause', 'Rotate Secrets', 'Clean Restore', 'Watch Closely'],
        statusLabel: 'Recovering',
        statusTone: 'warning',
        narration:
          'After closing the entry gap and rotating exposed credentials, teams rebuild from trusted backups and watch telemetry closely for any return attempts.',
        perspectiveNotes: {
          beginner: 'Fix the broken latch before unlocking the door and reopening for business.',
          technical: 'Validate backup integrity prior to cutover and stage elevated detection rules.',
          redteam: 'Confirm the original weakness can no longer be reproduced.',
          blueteam: 'Monitor re-enabled accounts and rebuilt hosts closely for 14–30 days.',
          executive: 'Restore critical customer revenue paths first using agreed priorities.',
        },
      },
      {
        id: 'ir-5',
        index: 4,
        title: 'Blameless Post-Incident Review',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Convert timeline lessons into concrete system and playbook upgrades.',
        nodeLabels: ['Timeline', 'Root Causes', 'Action Items', 'Stronger'],
        statusLabel: 'Lessons Applied',
        statusTone: 'protected',
        narration:
          'Every incident concludes with a blameless review converting real lessons into sharper alerts, clearer playbooks, and stronger architectural defenses.',
        perspectiveNotes: {
          beginner: 'Focus on fixing the system so nobody falls into the same trap twice.',
          technical: 'Track concrete engineering owners and deadlines for every remediation item.',
          redteam: 'Feed newly uncovered patterns into future validation exercises.',
          blueteam: 'Update playbooks immediately while event details are still fresh.',
          executive: 'Transparent learning builds long-term resilience across the company.',
        },
      },
    ],
    codeComparison: {
      title: 'Initial Response Action: Destructive vs. Evidence-Preserving',
      language: 'text',
      vulnerableLabel: 'Ad-Hoc Response (Loses Root Cause Evidence)',
      vulnerableSnippet: `1. Immediately wipe and reimage compromised server
2. Reset user password (leave API/refresh tokens active)
3. Skip incident timeline and notify nobody`,
      secureLabel: 'Structured Containment Checklist',
      secureSnippet: `1. Assign Incident Commander & open timestamped log
2. Network-isolate host (preserve RAM/disk snapshot + SHA-256)
3. Disable account, revoke OAuth/refresh tokens & API keys
4. Patch root cause, rebuild from verified backup, monitor 30d`,
      explanation:
        'Wiping a compromised machine immediately hides how the attacker entered and leaves backdoors open on neighboring systems. Isolating first preserves both uptime and evidence.',
    },
    quiz: [
      {
        question: 'Why should responders avoid immediately wiping a compromised server before snapshotting it?',
        options: [
          'Wiping servers violates all internet routing protocols',
          'It destroys forensic clues needed to find the root cause and verify no other systems were affected',
          'Snapshots make old passwords valid again',
          'Wiping removes the need for backups',
        ],
        correctIndex: 1,
        rationale:
          'Without preserving evidence to understand the entry path, teams risk rebuilding the exact same vulnerability and letting attackers back in.',
      },
      {
        question: 'Why do mature security teams run blameless post-incident reviews?',
        options: [
          'To hide incidents from customers permanently',
          'To encourage rapid honest reporting and fix underlying system weaknesses',
          'To skip rotating compromised credentials',
          'To replace technical monitoring altogether',
        ],
        correctIndex: 1,
        rationale:
          'When engineers fear punishment, reporting slows down during emergencies. Blameless reviews uncover systemic flaws and speed future response.',
      },
    ],
  },

  {
    id: 'supply-chain-risk-auditing',
    roleId: 'grc-lead',
    order: 3,
    title: 'Supply Chain Risk & Dependency Auditing',
    subtitle:
      'Reduce exposure to compromised open-source packages, build pipelines, and trusted third-party vendors.',
    difficulty: 'Advanced',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Audit dependencies and CI/CD configurations strictly on authorized repositories. Follow responsible disclosure whenever discovering a vulnerability in an upstream open-source package.',
    keyTerms: [
      {
        term: 'SBOM',
        definition:
          'Software Bill of Materials—an accurate machine-readable inventory of every library and transitive dependency shipped inside an application.',
      },
      {
        term: 'Typosquatting',
        definition:
          'Publishing a malicious package under a name very similar to a popular library hoping developers mistype it during installation.',
      },
      {
        term: 'Build Provenance',
        definition:
          'Cryptographic attestation proving an artifact was built by a specific trusted repository and unmodified CI pipeline.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking the ingredients inside every pre-made sauce you cook with',
        explanation:
          'Modern software rarely builds everything from scratch—apps assemble hundreds of open-source building blocks written by strangers. If one hidden ingredient becomes tainted, your finished meal inherits the risk. Keeping an ingredient list (SBOM) and checking supplier reputations keeps surprises out.',
        keyPoints: [
          'You inherit the security of every third-party library your app pulls in.',
          'Even tiny utility packages can bring dozens of hidden sub-dependencies.',
          'Lockfiles and verified releases prevent silent unreviewed swaps.',
        ],
        analogyOrExample:
          'A car recall starts by checking which vehicles contain a specific batch of brakes—an SBOM lets software teams do that in minutes instead of weeks.',
        actionChecklist: [
          'Review new dependencies before adding them—favor well-maintained libraries.',
          'Commit lockfiles so every developer and server installs identical versions.',
          'Turn on automated alerts for newly disclosed package vulnerabilities.',
        ],
      },
      technical: {
        headline: 'Lockfile pinning, ephemeral CI runners, and signed provenance attestations',
        explanation:
          'Supply chain compromises target three stages: source dependencies (typosquatting, hijacked maintainer tokens, dependency confusion), CI/CD build systems (mutable tags, exposed runner secrets), and distribution artifacts. Mitigate via pinned lockfiles with checksum verification (`npm ci`), least-privilege short-lived OIDC CI tokens, disabled unreviewed install scripts, and SLSA-aligned build provenance.',
        keyPoints: [
          'Pin CI actions and base container images by immutable SHA digest, not mutable tags.',
          'Generate CycloneDX or SPDX SBOMs automatically on every release build.',
          'Separate private internal registries from public scopes to stop dependency confusion.',
        ],
        analogyOrExample:
          'Pinning a GitHub Action to `@v4` trusts a moving pointer; pinning to a full 40-character commit SHA locks exact reviewed code.',
        actionChecklist: [
          'Run `npm ci` / locked installs inside ephemeral, single-use build runners.',
          'Enable branch protection and required signed reviews for release pipelines.',
          'Scan containers and SBOMs automatically against known CVE feeds on every build.',
        ],
      },
      redteam: {
        headline: 'Reviewing pipeline trust boundaries and package resolution order',
        explanation:
          'Authorized AppSec and red-team reviews evaluate how code travels from pull request to production artifact. Assessors look for public-vs-private package namespace confusion, over-scoped CI tokens capable of pushing unsigned images, and unpinned third-party build steps.',
        keyPoints: [
          'Pull requests from untrusted forks must never receive access to deployment secrets.',
          'Verify whether an unprivileged workflow step can publish directly to production.',
          'Check for stale maintainer accounts holding publishing rights on internal packages.',
        ],
        analogyOrExample:
          'Spotting an unscoped internal package name missing from the public registry highlights a textbook dependency-confusion risk for immediate reservation.',
        actionChecklist: [
          'Audit CI workflows strictly in authorized test repositories.',
          'Map which build jobs hold signing keys, registry write scope, or cloud roles.',
          'Report overly broad pipeline permissions with concrete least-privilege YAML fixes.',
        ],
      },
      blueteam: {
        headline: 'Rapid fleet-wide impact triage when a global library CVE drops',
        explanation:
          'When a critical library vulnerability breaks in the news, teams without an SBOM spend days frantically grepping repositories. Teams with indexed SBOMs query the exact vulnerable package version across all deployed containers and rank exposed internet-facing services within minutes.',
        keyPoints: [
          'Combine SBOM version matching with runtime reachability to prioritize real risk.',
          'Alert on unexpected outbound connections originating from CI/CD build runners.',
          'Maintain emergency rebuild pipelines capable of patching base images fast.',
        ],
        analogyOrExample:
          'An indexed SBOM answers "are we affected?" in 30 seconds instead of halting engineering for three days of manual spreadsheets.',
        actionChecklist: [
          'Centralize SBOM artifacts from every production service in one searchable store.',
          'Restrict outbound network egress from build jobs to approved package mirrors.',
          'Track mean time to remediate critical exploited dependencies.',
        ],
      },
      executive: {
        headline: 'Managing third-party concentration risk before the next major CVE',
        explanation:
          'Boards and regulators increasingly ask organizations to stand behind not just their own code, but their entire vendor and open-source supply chain. Clear SBOM inventories, vendor security tiers, and hardened build pipelines protect customer contracts and shrink regulatory liability.',
        keyPoints: [
          'Prioritize vendor reviews based on the sensitivity of data each supplier touches.',
          'Keep contractual notification SLAs requiring vendors to disclose breaches rapidly.',
          'Standardizing SBOM output satisfies enterprise customer procurement checklists.',
        ],
        analogyOrExample:
          'Knowing every supplier in your chain turns a headline software vulnerability into a calm, targeted patch plan.',
        actionChecklist: [
          'Require tier-1 software vendors to provide SOC 2 reports and vulnerability SLAs.',
          'Fund centralized dependency visibility and automated update tooling.',
          'Include a third-party SaaS compromise scenario in annual crisis drills.',
        ],
      },
    },
    scenes: [
      {
        id: 'sup-1',
        index: 0,
        title: 'Direct & Transitive Packages',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'One chosen package silently pulls in dozens of nested dependencies.',
        nodeLabels: ['App Code', 'Direct Dep', 'Sub-Deps', 'Build Tree'],
        statusLabel: 'Mapping Tree',
        statusTone: 'nominal',
        narration:
          'Adding just a single helper library often installs dozens of hidden transitive packages behind the scenes—each expanding your real attack surface.',
        perspectiveNotes: {
          beginner: 'Buying a premade frosting brings along every sub-ingredient inside it.',
          technical: 'Transitive trees inherit maintainer compromise and version drift risks.',
          redteam: 'Assess unused dependencies and abandoned packages still entering builds.',
          blueteam: 'Capture the entire resolved dependency graph inside every build SBOM.',
          executive: 'Visibility prevents surprise exposure during major global CVE announcements.',
        },
      },
      {
        id: 'sup-2',
        index: 1,
        title: 'Typosquatting & Build Risk',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Lookalike names or unpinned CI tags sneak unreviewed code into builds.',
        nodeLabels: ['Public Registry', 'Lookalike Pkg', 'CI Pipeline', 'Secret Leak'],
        statusLabel: 'Exposure Found',
        statusTone: 'critical',
        narration:
          'Attackers target the weakest link: lookalike package names, compromised maintainer accounts, or unpinned build steps carrying overly broad deployment secrets.',
        perspectiveNotes: {
          beginner: 'A misspelled brand label lets a counterfeit part slip onto the assembly line.',
          technical: 'Mutable tags (`@v4`) and unscoped internal names invite substitution.',
          redteam: 'Flag fork PRs or unreviewed actions that can read CI secret tokens.',
          blueteam: 'Monitor CI runner egress for unexpected data uploads during installs.',
          executive: 'A single tampered build step can reach every customer using your product.',
        },
      },
      {
        id: 'sup-3',
        index: 2,
        title: 'Pinning & Private Scoping',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Lockfiles with checksums and SHA-pinned actions block silent swaps.',
        nodeLabels: ['Lockfile SHA', 'Scoped Mirror', 'Review Gate', 'Verified'],
        statusLabel: 'Inputs Pinned',
        statusTone: 'warning',
        narration:
          'Teams lock down inputs using checksum-verified lockfiles, SHA-pinned CI actions, and scoped private mirrors so unreviewed changes cannot sneak through.',
        perspectiveNotes: {
          beginner: 'Check the exact seal and part number before allowing anything onto the line.',
          technical: 'Use `npm ci`, full commit SHAs, and private scoped registry routing.',
          redteam: 'Verify locked builds reject hash mismatches reliably.',
          blueteam: 'Require peer review on lockfile updates alongside code changes.',
          executive: 'Standardized guardrails lower risk without slowing developer velocity.',
        },
      },
      {
        id: 'sup-4',
        index: 3,
        title: 'SBOM & Provenance Signing',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Every release emits a searchable ingredient list and signed attestation.',
        nodeLabels: ['Build Runner', 'SBOM Export', 'Sign Digest', 'Registry'],
        statusLabel: 'Attested Build',
        statusTone: 'nominal',
        narration:
          'Each build runs on a clean ephemeral runner, emits a machine-readable SBOM, and signs cryptographic provenance proving exactly how the artifact was produced.',
        perspectiveNotes: {
          beginner: 'Every finished box gets an official ingredient label and tamper-proof seal.',
          technical: 'Emit SPDX/CycloneDX SBOMs alongside SLSA-aligned OIDC attestations.',
          redteam: 'Confirm production only accepts artifacts carrying valid signatures.',
          blueteam: 'Index SBOMs centrally for instant vulnerability lookups across services.',
          executive: 'Delivers clear assurance evidence for enterprise buyers and auditors.',
        },
      },
      {
        id: 'sup-5',
        index: 4,
        title: 'Rapid Patch Response',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'New CVEs match affected services instantly for targeted patching.',
        nodeLabels: ['New CVE', 'SBOM Query', 'Target Patch', 'Protected'],
        statusLabel: 'Risk Contained',
        statusTone: 'protected',
        narration:
          'When a critical library flaw goes public, centralized SBOM search pinpoints every affected service in seconds so teams patch calmly and completely.',
        perspectiveNotes: {
          beginner: 'You know right away which jars need replacing instead of tossing the whole pantry.',
          technical: 'Pair CVE database matches with runtime reachability to prioritize fixes.',
          redteam: 'Retest patched artifacts to verify remediation closed the flaw.',
          blueteam: 'Automate rebuilds for base container images carrying urgent CVEs.',
          executive: 'Fast, accurate answers protect both uptime and customer confidence.',
        },
      },
    ],
    codeComparison: {
      title: 'CI/CD Pipeline Hardening: Mutable Tag vs. SHA-Pinned & Least Privilege',
      language: 'yaml',
      vulnerableLabel: 'Risky Unpinned Workflow',
      vulnerableSnippet: `permissions: write-all
steps:
  - uses: third-party/deploy-action@main
  - run: npm install`,
      secureLabel: 'Hardened Reproducible Workflow',
      secureSnippet: `permissions:
  contents: read
  id-token: write
steps:
  - uses: third-party/deploy-action@9c8f1a2b3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f80
  - run: npm ci --ignore-scripts`,
      explanation:
        'Limiting workflow permissions, pinning third-party actions to immutable commit SHAs, and using locked installs drastically reduces build-pipeline compromise risk.',
    },
    quiz: [
      {
        question: 'What primary question does a Software Bill of Materials (SBOM) help answer instantly?',
        options: [
          'Which employees clicked a phishing test email',
          'Which applications and versions include a specific vulnerable library',
          'How fast your office Wi-Fi router operates',
          'Whether a user forgot their password yesterday',
        ],
        correctIndex: 1,
        rationale:
          'An SBOM catalogs every direct and transitive component inside a build so teams can immediately locate affected services when a new CVE appears.',
      },
      {
        question: 'Why is pinning a CI action to a full commit SHA safer than referencing @main or @v2?',
        options: [
          'It cuts build times by 90%',
          'It prevents an upstream tag change or compromise from silently pulling unreviewed code into your pipeline',
          'It automatically encrypts all database columns',
          'It eliminates the need for peer code review',
        ],
        correctIndex: 1,
        rationale:
          'Branch names and tags are mutable pointers that can be moved; a full commit SHA references one exact immutable snapshot.',
      },
    ],
  },
];
