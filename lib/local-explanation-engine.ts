import type { FullTopicPageData } from '@/lib/topic-builder';
import type { EncyclopediaDomain } from '@/lib/encyclopedia';

export type ExplanationMode = 'complete' | 'beginner' | 'technical' | 'exam';

const FENCE = '```';

function getDomainDiagram(domain: EncyclopediaDomain, title: string): string {
  const shortTitle = title.length > 26 ? `${title.slice(0, 23)}...` : title;

  switch (domain) {
    case 'Web Application Security':
      return `${FENCE}text
[ Browser / Client ]
        |
        | 1. HTTPS request (headers, cookies, JSON body)
        v
[ Reverse Proxy / WAF ] ---> Inspects rate limits, TLS, origin headers
        |
        v
[ App / API Handler ] -----> AuthN + AuthZ + strict input validation
   |             |
   | 2. Safe     | 3. Audit event (UTC, actor, action, status)
   v             v
[ Database ]  [ SIEM / Logs ]  (${shortTitle})
${FENCE}`;

    case 'Network & Protocol Security':
      return `${FENCE}text
[ Source Host ]                                  [ Destination Host ]
  App Layer    --- encrypted payload (TLS/SSH) --->  App Layer
  Transport    --- TCP/UDP ports & sequence ------>  Transport
  Network (IP) --- routing / ACL / NAT checks ---->  Network (IP)
        |                                                  ^
        +----> [ Firewall / IDS / Zeek Sensor ] -----------+
               Logs flows, handshakes & anomalies
${FENCE}`;

    case 'Active Directory & Identity':
      return `${FENCE}text
[ User / Endpoint ] ---> 1. Authenticate (MFA / Kerberos AS-REQ)
                                   |
                                   v
                       [ IdP / Domain Controller ]
                       Issues short-lived signed token / TGT
                                   |
                                   v
[ Service / App ] <----- 2. Verify signature, audience & RBAC
        |
        +--------------> 3. Ship sign-in & privilege audit logs to SIEM
${FENCE}`;

    case 'Cloud & Container Security':
      return `${FENCE}text
[ Code & IaC Repo ] ---> CI Checks (SAST, Secrets, SCA, Trivy)
        |
        v
[ Signed Registry ] ---> Image digest & SBOM verification
        |
        v
[ Orchestrator / K8s ] -> Admission control + least-privilege IAM role
        |
        v
[ Runtime Workload ] ---> Non-root, read-only FS, network policy
        |
        +--------------> CloudTrail / Audit Logs -> SIEM & Alerting
${FENCE}`;

    case 'Cryptography & PKI':
      return `${FENCE}text
[ Root CA (Offline) ] ---> Signs ---> [ Intermediate CA ]
                                              |
                                              v
                                   Issues Leaf Certificate
                                   (Public Key + Domain + Expiry)
                                              |
[ Client ] <--- Verifies Chain & Signature ---+
    |
    +--- Ephemeral Key Exchange (ECDHE) ---> [ Server ]
    +=== Encrypted & Authenticated Channel (AEAD / AES-GCM / ChaCha20) ===+
${FENCE}`;

    case 'Malware & Threat Intelligence':
    case 'Digital Forensics & IR':
      return `${FENCE}text
[ Suspicious Artifact / Alert ]
        |
        v
1. Preserve Evidence  ---> Write-blocked copy + SHA-256 hash chain
        |
        v
2. Isolated Triage    ---> Offline VM / read-only RAM & PCAP analysis
        |
        v
3. Extract Context    ---> Timeline (UTC), IOCs, behaviors & ATT&CK TTPs
        |
        v
4. Contain & Harden   ---> Block IOCs, update detections & recover cleanly
${FENCE}`;

    case 'SOC, SIEM & Detection':
      return `${FENCE}text
[ Endpoints (Sysmon/EDR) ] --+
[ Network (Zeek/Firewall) ] -+--> [ Collector / Parser ] --> [ SIEM Index ]
[ Cloud & IAM Audit Logs ] --+                                    |
                                                                  v
                                                        [ Detection Rules ]
                                                        (Sigma / SPL / KQL)
                                                                  |
                                                                  v
                                                      [ SOC Triage & Response ]
${FENCE}`;

    case 'Wireless, Mobile & IoT/OT':
      return `${FENCE}text
[ Mobile App / Sensor / PLC ]
        |
        |  1. Hardware identity / encrypted radio or field link
        v
[ Secure Gateway / Zone Boundary ]
   - Strict IT/OT segmentation (Purdue model)
   - Certificate pinning & signed firmware updates
        |
        v
[ Backend API / Historian ] ---> Passive anomaly monitoring & alerts
${FENCE}`;

    case 'Vulnerability Management':
      return `${FENCE}text
[ Asset Inventory ] ---> 1. Discover software, versions & owners
        |
        v
[ Scanner / Advisories ] -> 2. Match CVE / CWE / CPE / NVD records
        |
        v
[ Risk Prioritization ] --> 3. Score by Exposure + KEV + EPSS + CVSS
        |
        v
[ Patch / Mitigation ] ---> 4. Remediate within SLA + retest closure
${FENCE}`;

    case 'Governance, Risk & Compliance':
      return `${FENCE}text
[ Business Objectives & Assets ]
        |
        v
[ Risk Assessment ] ----> Likelihood x Impact (NIST / ISO 27001)
        |
        v
[ Control Selection ] --> Preventive, Detective & Recovery Guardrails
        |
        v
[ Audit Evidence ] -----> Continuous proof, exception tracking & review
${FENCE}`;

    case 'AI, Privacy & Emerging Tech':
      return `${FENCE}text
[ User Prompt / Data ] ---> 1. Input checks & data minimization
        |
        v
[ Model / RAG Pipeline ] -> 2. Document ACL filtering (least privilege)
        |
        v
[ Output & Tool Gate ] ---> 3. Schema check + human approval for actions
        |
        +-----------------> 4. Log decisions, redactions & anomalies
${FENCE}`;

    case 'Ethical Hacking & Recon':
    case 'System & Endpoint Security':
    case 'DevSecOps & Secure Coding':
    case 'Social Engineering & Human Risk':
    case 'Fundamentals & Principles':
    default:
      return `${FENCE}text
[ Written Scope / Policy ]
        |
        v
[ Boundary / Entry Point ] ---> [ Validation & Access Control ]
                                              |
                    +-------------------------+-------------------------+
                    |                                                   |
                    v                                                   v
         [ Hardened Core System ]                           [ Audit Logs / SIEM ]
         Least privilege & patched defaults                 UTC timestamps & alerts
${FENCE}`;
  }
}

function getBeginnerAnalogy(domain: EncyclopediaDomain, title: string): string {
  switch (domain) {
    case 'Web Application Security':
      return `Think of **${title}** like a bank teller standing behind safety glass. Every request slips through one narrow slot; the teller checks your ID, confirms you are only asking for *your own* account, and writes down the transaction before opening the drawer.`;
    case 'Network & Protocol Security':
      return `Think of **${title}** like a modern postal system with sealed envelopes, numbered tracking labels, and security checkpoints at every sorting hub. The rules keep messages moving to the right desk without letting strangers read or tamper with them mid-route.`;
    case 'Active Directory & Identity':
      return `Think of **${title}** like a building keycard system. Instead of giving everyone a brass master key that works forever, reception verifies who you are once, prints a temporary pass for only the rooms you need, and logs every door tap.`;
    case 'Cloud & Container Security':
      return `Think of **${title}** like shipping standardized cargo containers. Before any container enters the port, inspectors verify its manifest, seal number, and cargo weight—then place it in a fenced yard with cameras and strict gate passes.`;
    case 'Cryptography & PKI':
      return `Think of **${title}** like a tamper-evident lockbox paired with a notary seal. Anyone can verify the notary's signature matches the sender, and only the intended recipient holds the matching key to unlock the contents inside.`;
    case 'SOC, SIEM & Detection':
      return `Think of **${title}** like a modern air-traffic control tower. Individual sensors send constant radio blips; the tower lines them up on one shared screen, filters out routine weather noise, and flags real collision paths early.`;
    case 'Digital Forensics & IR':
    case 'Malware & Threat Intelligence':
      return `Think of **${title}** like a fire investigation after an alarm sounds. First you protect the scene and freeze untouched copies of the evidence, then you rebuild the timeline minute by minute so the real cause is fixed permanently.`;
    case 'Wireless, Mobile & IoT/OT':
      return `Think of **${title}** like locking both the front door of a house and the physical thermostat inside. Because wireless signals travel through the air and embedded devices run in the field, strong pairing, updates, and isolation matter together.`;
    case 'Vulnerability Management':
      return `Think of **${title}** like maintaining a fleet of commercial aircraft. You keep an exact list of every bolt and engine version, prioritize urgent safety recalls first, fix them on schedule, and inspect again before returning to service.`;
    case 'Governance, Risk & Compliance':
      return `Think of **${title}** like a building code and safety inspection log. It turns complex technical choices into clear shared rules, assigns real owners, and proves controls are actually working—not just written on paper.`;
    case 'AI, Privacy & Emerging Tech':
      return `Think of **${title}** like training a smart assistant inside a confidential law office. You never let the assistant read files a visitor is not cleared to see, and you double-check before it sends any email or changes a record.`;
    default:
      return `Think of **${title}** like a well-run airport security lane. Clear rules, visible boundaries, independent checks, and reliable cameras ensure legitimate traffic flows smoothly while risky behavior gets spotted early.`;
  }
}

function buildCompleteMarkdown(data: FullTopicPageData): string {
  const { topic } = data;
  const primaryTool = data.tools[0];
  const primaryCmd = data.commands[0];
  const diagram = getDomainDiagram(topic.domain, topic.title);
  const analogy = getBeginnerAnalogy(topic.domain, topic.title);

  const termsTable = data.terminology
    .slice(0, 8)
    .map((t) => `| **${t.term}** | ${t.explanation} |`)
    .join('\n');

  const componentRows = data.architectureComponents
    .map((c) => `| **${c.component}** | ${c.role} |`)
    .join('\n');

  const methodSteps = data.methodology
    .map((m, idx) => `${idx + 1}. **${m.step}:** ${m.detail}`)
    .join('\n');

  const typesList = data.typesAndClassifications
    .map((t) => `- **${t.name}:** ${t.detail}`)
    .join('\n');

  const scenariosList = data.realWorldScenarios
    .map((s) => `### ${s.title}\n\n${s.narrative}`)
    .join('\n\n');

  const mistakesList = data.commonMistakes.map((m) => `- ${m}`).join('\n');
  const detectionList = data.detectionMethods.map((d) => `- ${d}`).join('\n');
  const preventionList = data.preventionMitigation.map((p) => `- ${p}`).join('\n');
  const outputNotes = data.outputInterpretation.map((n) => `- ${n}`).join('\n');
  const useCases = data.industryUseCases
    .map((u) => `- **${u.sector}:** ${u.usage}`)
    .join('\n');

  const workedExampleBlock = primaryCmd
    ? `### Authorized Lab Example (${primaryTool?.name || 'Lab Tool'})

Purpose: ${primaryCmd.purpose}

${FENCE}bash
${primaryCmd.command}
${FENCE}

Key flags: \`${primaryCmd.flags}\``
    : `### Authorized Lab Example

Always test inside an isolated VM or container using approved local targets such as \`127.0.0.1\` or \`192.168.56.10\`.`;

  return `## What It Really Is

${data.definition}

${topic.readableText}

> **Mental Model:** ${analogy}

## Why It Matters in Real Systems

${data.whyImportant.map((w) => `- ${w}`).join('\n')}

## Architecture & Flow

${diagram}

| Component | Responsibility |
| --- | --- |
${componentRows}

## Types & Classifications

${typesList}

## How It Works Internally

${data.internalWorking.map((line, i) => `${i + 1}. ${line}`).join('\n')}

### Step-by-Step Practical Methodology

${methodSteps}

## Core Terminology

| Term | Plain Meaning |
| --- | --- |
${termsTable}

## Concrete Worked Example

${workedExampleBlock}

### Sample Output (Authorized Lab)

${FENCE}text
${data.sampleOutput}
${FENCE}

**How to read this output:**

${outputNotes}

## Attack Perspective vs. Defensive Controls

### How Weaknesses Happen (Authorized Testing View)

${data.attackTechniques.map((a) => `- ${a}`).join('\n')}

### How Defenders Detect It

${detectionList}

### Prevention & Hardening

${preventionList}

## Real-World Scenarios

${scenariosList}

## Industry Use Cases

${useCases}

## Common Mistakes to Avoid

${mistakesList}

## Quick Troubleshooting

${data.troubleshooting.map((t) => `- **${t.issue}:** ${t.fix}`).join('\n')}

## Where to Go Next

${data.advancedConcepts.map((c) => `- ${c}`).join('\n')}`;
}

function buildBeginnerMarkdown(data: FullTopicPageData): string {
  const { topic } = data;
  const analogy = getBeginnerAnalogy(topic.domain, topic.title);

  const termCards = topic.keyTerms
    .map(
      (term) =>
        `- **${term}** — An essential building block of ${topic.title} that helps teams describe how it behaves and how to keep it safe.`
    )
    .join('\n');

  const exercises = data.exercises.map((ex, i) => `${i + 1}. ${ex}`).join('\n');

  return `## The Simple Version

${topic.summary}

${analogy}

## Why Should Anyone Care?

In everyday terms, ${topic.title} sits inside **${topic.domain}** at the **${topic.level}** level. Whenever software, networks, or people share sensitive information, weak handling around this topic can expose accounts, disrupt services, or leak private records.

- **What goes wrong:** ${topic.attackView}
- **What keeps it safe:** ${topic.defenseView}

## Big-Picture Story

${topic.readableText}

${getDomainDiagram(topic.domain, topic.title)}

## Words You Will Hear (Zero-Jargon Glossary)

${termCards}
- **Authorized Scope** — Written permission defining the exact systems someone is allowed to test.
- **Least Privilege** — Giving every person and app only the minimum access needed for their job.

## Three Safe Habits to Remember

1. **Know what you own:** You cannot protect ${topic.title} unless your team tracks where it runs and who owns it.
2. **Verify, do not guess:** Check configurations, permissions, and updates with small, repeatable tests.
3. **Keep clear records:** Reliable logs turn confusing incidents into quick, calm investigations.

## Common Beginner Myths

- *Myth:* "If nobody knows the name or URL, it is safe."
  **Reality:** Attackers scan automatically—real security relies on authentication, validation, and encryption.
- *Myth:* "Security tools only belong to hackers."
  **Reality:** Defenders use the very same lab checks to spot drift and close gaps early.

## Try These 5-Minute Practice Prompts

${exercises}`;
}

function buildTechnicalMarkdown(data: FullTopicPageData): string {
  const { topic } = data;
  const primaryTool = data.tools[0];

  const paramTable = data.parameterRows.length
    ? `| Flag / Token | Tool | Purpose |
| --- | --- | --- |
${data.parameterRows.map((r) => `| \`${r.flag}\` | ${r.toolName} | ${r.meaning} |`).join('\n')}`
    : '_No CLI flags attached—review the Tools, Commands & Labs tab for full configuration steps._';

  const commandBlocks = data.commands
    .slice(0, 4)
    .map(
      (cmd) => `### ${cmd.toolName} — ${cmd.stage || 'Lab Check'}

${cmd.purpose}

${FENCE}bash
${cmd.command}
${FENCE}`
    )
    .join('\n\n');

  const installs = data.installInstructions
    .map(
      (ins) => `- **${ins.toolName}:** \`${ins.command}\`  \n  _${ins.note}_`
    )
    .join('\n');

  return `## Technical Specification & Scope

- **Topic:** ${topic.title}
- **Primary Domain:** ${topic.domain}
- **Cross-Domain Links:** ${topic.domains.join(', ')}
- **Track / Tier:** ${topic.track} · ${topic.level}
- **Primary Tooling:** ${data.tools.map((t) => t.name).join(', ')}

${data.definition}

## Reference Architecture

${getDomainDiagram(topic.domain, topic.title)}

| Plane / Layer | Engineering Role |
| --- | --- |
${data.architectureComponents.map((c) => `| **${c.component}** | ${c.role} |`).join('\n')}

## Execution Flow & Trust Boundaries

${data.internalWorking.map((line, i) => `${i + 1}. ${line}`).join('\n')}

### Operational Verification Pipeline

${data.methodology.map((m, i) => `${i + 1}. **${m.step}** — ${m.detail}`).join('\n')}

## Environment Setup & Commands (Authorized Labs Only)

${installs}

${commandBlocks}

## Parameter Reference

${paramTable}

## Representative Output & Telemetry Analysis

${FENCE}text
${data.sampleOutput}
${FENCE}

${data.outputInterpretation.map((n) => `- ${n}`).join('\n')}

## Detection Engineering & Hardening Signals

### Telemetry to Collect

${data.detectionMethods.map((d) => `- ${d}`).join('\n')}

### Hardening Controls

${data.preventionMitigation.map((p) => `- ${p}`).join('\n')}

### Troubleshooting Playbook

${data.troubleshooting.map((t) => `- **Symptom:** ${t.issue} → **Fix:** ${t.fix}`).join('\n')}

### Advanced Topics for Senior Engineers

${data.advancedConcepts.map((c) => `- ${c}`).join('\n')}

> Primary recommended lab utility for baseline checks: **${primaryTool?.name || 'Standard OS tooling'}**.`;
}

function buildExamMarkdown(data: FullTopicPageData): string {
  const { topic } = data;
  const primaryTool = data.tools[0];

  const qaBlocks = data.interviewQuestions
    .map(
      (qa, idx) =>
        `### Q${idx + 1} (${qa.level}): ${qa.question}\n\n${qa.answer}`
    )
    .join('\n\n');

  const checklist = data.practicalAssessment
    .map((item) => `- [ ] ${item}`)
    .join('\n');

  return `## 30-Second Elevator Answer

${topic.summary} Defenders reduce exposure by focusing on: ${topic.defenseView}

## 2-Minute Structured Interview Answer

1. **Definition:** ${topic.title} operates inside **${topic.domain}** (${topic.track} track, ${topic.level} level).
2. **Core Mechanics:** ${data.internalWorking[0]} ${data.internalWorking[1]}
3. **Key Risk:** ${topic.attackView}
4. **Defensive Priority:** ${topic.defenseView}
5. **Verification:** Validate controls safely in staging/labs using **${primaryTool?.name || 'approved tooling'}**, then verify alerts fire cleanly inside SIEM/EDR with UTC timestamps.

## Fast-Recall Contrast Matrix

| Dimension | Key Takeaway |
| --- | --- |
| **Attack / Failure Mode** | ${topic.attackView} |
| **Primary Defense** | ${topic.defenseView} |
| **Key Vocabulary** | ${topic.keyTerms.join(', ')} |
| **Go-To Lab Tool** | ${primaryTool?.name || 'Standard OS tools'} |
| **Domain Overlap** | ${topic.domains.join(', ')} |

## Practice Interview Questions

${qaBlocks}

## Exam Traps & Common Mistakes

${data.commonMistakes.map((m) => `- **Trap:** ${m}`).join('\n')}

## Hands-On Readiness Checklist

${checklist}

## Official Standards to Cite in Exams & Interviews

${data.references.map((r) => `- **${r.type}:** ${r.label} — ${r.url}`).join('\n')}`;
}

/**
 * 100% offline, zero-API explanation builder.
 * Returns curated hand-written essays when available for flagship topics,
 * and builds rich, topic-specific Markdown across all 4 reading modes directly in the browser.
 */
export function buildLocalExplanation(
  data: FullTopicPageData,
  mode: ExplanationMode
): string {
  if (mode === 'complete' && data.initialDeepExplanation) {
    return data.initialDeepExplanation;
  }

  switch (mode) {
    case 'beginner':
      return buildBeginnerMarkdown(data);
    case 'technical':
      return buildTechnicalMarkdown(data);
    case 'exam':
      return buildExamMarkdown(data);
    case 'complete':
    default:
      return buildCompleteMarkdown(data);
  }
}
