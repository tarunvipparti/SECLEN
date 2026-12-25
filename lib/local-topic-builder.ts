import { CATALOG_TOPICS, CatalogTopic } from '@/lib/encyclopedia';
import type {
  CodeComparison,
  DiagramType,
  RoleId,
  SecurityTopic,
  VideoScene,
} from '@/lib/types';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function inferDiagramType(text: string): DiagramType {
  const lower = text.toLowerCase();
  if (/sql|query|inject|xss|html|script|xxe|command|payload|template|ast/.test(lower)) {
    return 'query-ast';
  }
  if (/kerberos|ldap|ad |active directory|oauth|saml|oidc|jwt|auth|iam|password|session|cookie|csrf|bola|idor|privilege/.test(lower)) {
    return 'auth-graph';
  }
  if (/siem|log|splunk|wazuh|sysmon|alert|hunt|forensic|ir |incident|malware|edr|telemetry|detect/.test(lower)) {
    return 'log-pipeline';
  }
  if (/dns|tcp|udp|http|tls|ssl|packet|arp|dhcp|routing|vpn|firewall|port|scan|nmap|ssrf|network|bgp|ssh|smb/.test(lower)) {
    return 'packet-flow';
  }
  return 'defense-layers';
}

function findBestCatalogMatch(query: string): CatalogTopic | undefined {
  const normalized = query.trim().toLowerCase();
  const slug = slugify(normalized);
  const tokens = normalized.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);

  let best: CatalogTopic | undefined;
  let bestScore = 0;

  for (const item of CATALOG_TOPICS) {
    const titleLower = item.title.toLowerCase();
    const hay = `${item.id} ${titleLower} ${item.summary} ${item.keyTerms.join(' ')}`.toLowerCase();
    let score = 0;

    if (item.id === slug || titleLower === normalized) score += 100;
    else if (titleLower.includes(normalized) || normalized.includes(titleLower)) score += 35;

    for (const tok of tokens) {
      if (titleLower.includes(tok)) score += 8;
      else if (hay.includes(tok)) score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return bestScore >= 8 ? best : undefined;
}

function buildCodeComparison(title: string, diagramType: DiagramType): CodeComparison {
  if (diagramType === 'query-ast') {
    return {
      title: `${title}: Input Handling Pattern`,
      language: 'typescript',
      vulnerableLabel: 'Risky String Concatenation',
      vulnerableSnippet: `// Unsafe: blends untrusted user input into execution syntax
const userInput = req.query.filter || '';
const query = "SELECT id, name FROM records WHERE name = '" + userInput + "'";
const rows = await db.execute(query);`,
      secureLabel: 'Safe Parameterized Binding',
      secureSnippet: `// Safe: separates trusted syntax from untrusted data values
const userInput = String(req.query.filter || '').slice(0, 64);
const rows = await db.execute(
  'SELECT id, name FROM records WHERE name = $1',
  [userInput]
);`,
      explanation:
        'Separating executable structure from user-supplied data prevents untrusted characters from altering intended logic.',
    };
  }

  if (diagramType === 'auth-graph') {
    return {
      title: `${title}: Ownership & Access Check`,
      language: 'typescript',
      vulnerableLabel: 'Missing Ownership Guard',
      vulnerableSnippet: `// Unsafe: trusts client-supplied resource ID without checking owner
app.get('/records/:id', requireLogin, async (req, res) => {
  const record = await db.records.findById(req.params.id);
  return res.json(record);
});`,
      secureLabel: 'Server-Verified Access Scope',
      secureSnippet: `// Safe: scopes query directly to authenticated session owner
app.get('/records/:id', requireLogin, async (req, res) => {
  const record = await db.records.findFirst({
    where: { id: req.params.id, ownerId: req.session.userId },
  });
  return record ? res.json(record) : res.sendStatus(404);
});`,
      explanation:
        'Every state-changing or private read operation should verify authorization server-side against the authenticated identity.',
    };
  }

  if (diagramType === 'packet-flow') {
    return {
      title: `${title}: Outbound Network Boundary`,
      language: 'yaml',
      vulnerableLabel: 'Overly Permissive Rule',
      vulnerableSnippet: `# Unsafe: allows unrestricted inbound/outbound reachability
ingress:
  - from: 0.0.0.0/0
    ports: [22, 80, 3389, 5432]
logging: disabled`,
      secureLabel: 'Least-Privilege Segmentation',
      secureSnippet: `# Safe: exposes only required TLS port and logs denials
ingress:
  - from: edge-proxy-subnet
    ports: [443]
egress:
  - to: approved-internal-services
logging: enabled-utc`,
      explanation:
        'Restricting reachable ports and subnets shrinks blast radius dramatically while keeping audit logs actionable.',
    };
  }

  return {
    title: `${title}: Default-Safe Configuration`,
    language: 'yaml',
    vulnerableLabel: 'Weak Default Posture',
    vulnerableSnippet: `# Unsafe: broad privileges and silent failures
service:
  runAsRoot: true
  debugMode: true
  auditLog: off`,
    secureLabel: 'Hardened Baseline',
    secureSnippet: `# Safe: least privilege, strict defaults, immutable audit trail
service:
  runAsRoot: false
  debugMode: false
  auditLog: central-siem-utc`,
    explanation:
      'Running with least privilege, disabled debug interfaces, and centralized logging prevents small errors from cascading into breaches.',
  };
}

/**
 * Builds a complete offline SecurityTopic briefing locally with zero API calls.
 * Reuses real encyclopedia prose whenever a matching topic exists in the 728-topic catalog.
 */
export function buildLocalCustomTopic(rawTopic: string, roleId: RoleId): SecurityTopic {
  const cleaned = rawTopic.trim();
  const match = findBestCatalogMatch(cleaned);
  const title = match && slugify(match.title) === slugify(cleaned) ? match.title : cleaned;
  const diagramType = inferDiagramType(
    `${cleaned} ${match?.title || ''} ${match?.domain || ''} ${match?.keyTerms.join(' ') || ''}`
  );

  const summary =
    match?.summary ||
    `${title} is a core cybersecurity subject covering how systems enforce trust, where misconfigurations appear, and how teams verify defenses safely.`;
  const readableText =
    match?.readableText ||
    `${title} matters because modern applications, identities, and networks depend on clear boundaries that behave predictably under pressure. Understanding both the baseline architecture and the common failure modes lets engineers harden systems proactively, SOC analysts spot unusual activity early, and leaders prioritize practical risk reduction.`;
  const attackView =
    match?.attackView ||
    `Authorized testers review ${title} for weak defaults, missing validation, over-permissive access rights, stale versions, or blind spots in monitoring.`;
  const defenseView =
    match?.defenseView ||
    `Defenders protect ${title} with least privilege, strict input and identity validation, timely patching, segmentation, and UTC-timestamped audit telemetry.`;

  const keyTermStrings = match?.keyTerms?.length
    ? match.keyTerms.slice(0, 4)
    : ['Trust Boundary', 'Least Privilege', 'Telemetry', 'Authorized Scope'];

  const keyTerms = keyTermStrings.map((term) => ({
    term,
    definition: `Essential concept involved in designing, auditing, or defending ${title}.`,
  }));

  const scenes: VideoScene[] = [
    {
      id: 'scene-1',
      index: 0,
      title: `What ${title} Governs`,
      durationSec: 12,
      diagramStage: 0,
      visualCaption: `Defining the boundary and normal baseline for ${title}.`,
      nodeLabels: ['Client', 'Boundary', 'Core', 'Logs'],
      statusLabel: 'BASELINE',
      statusTone: 'nominal',
      narration: `${summary} Every secure design begins by naming the trust boundary clearly.`,
      perspectiveNotes: {
        beginner: `Start with the simple question: who is allowed in, and what should stay protected?`,
        technical: `Inventory entry points, protocol handlers, and identity assertions tied to ${title}.`,
        redteam: `Confirm written Rules of Engagement and lab scope before mapping any surface.`,
        blueteam: `Document healthy baseline behavior so deviations stand out immediately.`,
        executive: `Tie this control directly to the customer data or critical service it protects.`,
      },
    },
    {
      id: 'scene-2',
      index: 1,
      title: 'How Normal Requests Flow',
      durationSec: 13,
      diagramStage: 1,
      visualCaption: 'Inputs pass validation, authentication, and policy checks before execution.',
      nodeLabels: ['Request', 'Policy Gate', 'Service', 'Audit'],
      statusLabel: 'VALIDATED',
      statusTone: 'nominal',
      narration: `In healthy operation, every request passes validation and least-privilege checks before reaching core logic. Outcomes are recorded consistently in centralized logs.`,
      perspectiveNotes: {
        beginner: `Think of this like checking ID and ticket at the gate before letting anyone inside.`,
        technical: `Enforce schema constraints, signed identity claims, and deterministic state transitions.`,
        redteam: `Compare how different roles, headers, or edge inputs alter the policy gate decision.`,
        blueteam: `Confirm actor identity, resource ID, and decision status are logged in UTC.`,
        executive: `Consistent guardrails scale far better than relying on manual human reviews.`,
      },
    },
    {
      id: 'scene-3',
      index: 2,
      title: 'Where Weaknesses Appear',
      durationSec: 14,
      diagramStage: 2,
      visualCaption: 'Gaps open when defaults, permissions, or validation are skipped.',
      nodeLabels: ['Input', 'Gap', 'Exposure', 'Risk'],
      statusLabel: 'RISK SIGNAL',
      statusTone: 'warning',
      narration: `${attackView} Small inconsistencies often chain together when sibling components are missed.`,
      perspectiveNotes: {
        beginner: `One unlocked side door can undermine a very strong front lock.`,
        technical: `Audit edge routes, legacy versions, error handling, and unmonitored service accounts.`,
        redteam: `Validate impact non-destructively inside approved scope and capture minimal evidence.`,
        blueteam: `Tune detection rules around unexpected failures, privilege shifts, or bursts.`,
        executive: `Prioritize weaknesses exposed to the internet or touching crown-jewel assets first.`,
      },
    },
    {
      id: 'scene-4',
      index: 3,
      title: 'Detection & Response',
      durationSec: 12,
      diagramStage: 3,
      visualCaption: 'Telemetry correlates anomalies and triggers rapid containment.',
      nodeLabels: ['Sensor', 'Collector', 'SIEM Rule', 'Triage'],
      statusLabel: 'ALERTING',
      statusTone: 'critical',
      narration: `Fast defenders do not rely on prevention alone. Correlated logs let SOC analysts identify suspicious patterns early and contain impact before spread.`,
      perspectiveNotes: {
        beginner: `Even strong doors need smoke alarms and cameras so issues are noticed fast.`,
        technical: `Ship structured logs off-host and correlate identity, network, and process events.`,
        redteam: `Purple-team reviews verify whether authorized lab tests actually raise actionable alerts.`,
        blueteam: `Pair every high-severity rule with a clear owner and containment playbook.`,
        executive: `Measuring detection and recovery time proves resilience improves quarter by quarter.`,
      },
    },
    {
      id: 'scene-5',
      index: 4,
      title: 'Hardening & Retest',
      durationSec: 12,
      diagramStage: 4,
      visualCaption: 'Root-cause fixes and automated regression checks close the loop.',
      nodeLabels: ['Fix', 'Automate', 'Retest', 'Protected'],
      statusLabel: 'PROTECTED',
      statusTone: 'protected',
      narration: `${defenseView} Retesting in staging and automating checks keeps the fix durable over time.`,
      perspectiveNotes: {
        beginner: `Fix the root problem once, then set up an automatic check so it never creeps back.`,
        technical: `Embed baseline validation into CI/CD, IaC templates, and regular drift audits.`,
        redteam: `Confirm the remediation closes the entire class of issue—not just one example.`,
        blueteam: `Verify post-fix telemetry stays clean and archive lessons learned.`,
        executive: `Durable automation lowers long-term risk and speeds up compliance audits.`,
      },
    },
  ];

  const domainTag = match ? ` · Aligned with ${match.domain}` : '';

  return {
    id: `custom-${slugify(cleaned) || 'topic'}-${Date.now().toString(36)}`,
    roleId,
    order: 999,
    title,
    subtitle: `${summary.slice(0, 140)}${summary.length > 140 ? '…' : ''}`,
    difficulty:
      match?.level === 'Advanced' || match?.level === 'Professional'
        ? 'Advanced'
        : match?.level === 'Beginner'
          ? 'Foundational'
          : 'Intermediate',
    durationLabel: '1 min briefing',
    diagramType,
    ethicsNote: `Educational and authorized-lab briefing only${domainTag}. Works 100% locally offline with zero API calls.`,
    keyTerms,
    perspectives: {
      beginner: {
        headline: `${title} in plain English`,
        explanation: `${summary} ${readableText}`,
        keyPoints: [
          `Focuses on keeping trust boundaries clear and predictable.`,
          `Strong habits prevent common accidents before attackers notice them.`,
          `Clear records help teams fix surprises calmly and fast.`,
        ],
        analogyOrExample: `Picture ${title} like a guarded checkpoint: everyone shows valid credentials, only accesses the area they need, and leaves a clear sign-in record.`,
        actionChecklist: [
          `Explain ${title} aloud in two jargon-free sentences.`,
          `List the main system, user, or asset this control protects.`,
          `Review the safe baseline snippet below and spot what changed.`,
        ],
      },
      technical: {
        headline: `Mechanics, trust boundaries & controls for ${title}`,
        explanation: `${readableText} Engineers evaluate ${keyTermStrings.join(', ')} together across entry gates, policy enforcement layers, and centralized telemetry.`,
        keyPoints: [
          `Enforce strict validation and least privilege at every boundary.`,
          `Eliminate drift across environments via repeatable config-as-code.`,
          `Emit structured, UTC-timestamped audit logs off-host.`,
        ],
        analogyOrExample: `During review, trace one request end to end—client input, gate check, core handler, storage, and audit record—confirming zero implicit trust.`,
        actionChecklist: [
          `Verify configuration defaults match CIS / OWASP / NIST guidance.`,
          `Test boundary behavior inside an isolated local VM or container.`,
          `Confirm negative tests emit expected security logs.`,
        ],
      },
      redteam: {
        headline: `Authorized assessment lens for ${title}`,
        explanation: `${attackView} Always operate strictly inside written Rules of Engagement using minimal, non-destructive verification.`,
        keyPoints: [
          `Start with asset inventory and documented scope boundaries.`,
          `Look for inconsistent controls across sibling routes or environments.`,
          `Document exact reproduction steps and root-cause remediation clearly.`,
        ],
        analogyOrExample: `A disciplined tester checks whether an isolated staging host matches production hardening—catching drift before release.`,
        actionChecklist: [
          `Confirm written scope, rate limits, and emergency contacts first.`,
          `Collect redacted proof of concept without touching unrelated data.`,
          `Verify whether blue-team alerting caught the authorized test.`,
        ],
      },
      blueteam: {
        headline: `Detection, hardening & containment for ${title}`,
        explanation: `${defenseView} Pair preventative guardrails with tuned behavioral alerts so anomalies surface quickly with low false-positive noise.`,
        keyPoints: [
          `Centralize relevant auth, process, and network telemetry in UTC.`,
          `Prioritize high-signal alerts tied to real risk outcomes.`,
          `Maintain repeatable containment and retest checklists.`,
        ],
        analogyOrExample: `Run a harmless scheduled purple-team check to confirm alerts actually reach the analyst queue with owner context attached.`,
        actionChecklist: [
          `Deploy baseline hardening across every environment consistently.`,
          `Map detection hypotheses to MITRE ATT&CK / D3FEND techniques.`,
          `Validate backups, rollback steps, and escalation contacts.`,
        ],
      },
      executive: {
        headline: `Business risk & investment priority for ${title}`,
        explanation: `${summary} Addressing root causes systematically lowers breach likelihood, protects customer trust, and simplifies audit readiness.`,
        keyPoints: [
          `Focus budget on internet-exposed and high-value systems first.`,
          `Automate checks so security scales alongside engineering velocity.`,
          `Track remediation SLA, coverage, and verified retest rates.`,
        ],
        analogyOrExample: `Systemic fixes—like default-safe templates and automated scans—eliminate whole classes of recurring incidents at lower cost.`,
        actionChecklist: [
          `Assign a clear technical owner for ${title} controls.`,
          `Review quarterly trend metrics rather than raw alert volume.`,
          `Align remediation priorities with active regulatory and customer risk.`,
        ],
      },
    },
    scenes,
    codeComparison: buildCodeComparison(title, diagramType),
    quiz: [
      {
        question: `What is the strongest first step before running any active test related to ${title}?`,
        options: [
          'Verify explicit written authorization and isolated scope boundaries.',
          'Disable security logging to keep test output quiet.',
          'Run unthrottled scans against public production hosts.',
          'Reuse default administrator credentials.',
        ],
        correctIndex: 0,
        rationale: 'Ethical security work always requires written scope approval and safe testing limits.',
      },
      {
        question: `Which strategy keeps ${title} resilient over the long term?`,
        options: [
          'Hiding configuration names without changing permissions.',
          defenseView,
          'Fixing one example while leaving sibling services unchanged.',
          'Skipping post-fix retesting and monitoring.',
        ],
        correctIndex: 1,
        rationale: `Systemic hardening and visibility prevent repeat exposure: ${defenseView}`,
      },
    ],
    isCustom: true,
    createdAt: new Date().toISOString(),
  };
}
