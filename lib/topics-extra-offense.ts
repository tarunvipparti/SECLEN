import { SecurityTopic } from './types';

export const EXTRA_OFFENSE_TOPICS: SecurityTopic[] = [
  // ===================== PENETRATION TESTER (+3) =====================
  {
    id: 'active-recon-enumeration',
    roleId: 'penetration-tester',
    order: 4,
    title: 'Active Recon & Service Enumeration (Authorized Scope)',
    subtitle:
      'Map exposed hosts, open ports, and running service versions systematically—strictly inside signed rules of engagement.',
    difficulty: 'Foundational',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Active port scanning and banner grabbing require explicit written authorization covering exact IP ranges, time windows, and rate limits. Never scan external targets without permission.',
    keyTerms: [
      {
        term: 'Attack Surface',
        definition:
          'Total sum of exposed hosts, open network ports, web endpoints, APIs, and third-party services reachable from an attacker’s vantage point.',
      },
      {
        term: 'Banner Grabbing',
        definition:
          'Reading service greeting metadata (such as web server or SSH versions) to inventory deployed software accurately.',
      },
      {
        term: 'Rules of Engagement (RoE)',
        definition:
          'Signed authorization specifying permitted target ranges, prohibited actions, testing hours, and emergency stop contacts.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Counting every door and window before checking the locks',
        explanation:
          'Before inspecting whether locks hold up, a home inspector walks the perimeter noting every door, basement window, and garage keypad. Authorized reconnaissance does the same for networks: mapping what services are listening so teams don’t accidentally forget an old side door.',
        keyPoints: [
          'Written permission always comes before sending a single probe packet.',
          'You cannot defend systems you don’t even realize are exposed.',
          'Forgotten test servers and staging portals create the most frequent surprises.',
        ],
        analogyOrExample:
          'Drawing an accurate floorplan of every entrance ensures no forgotten basement window stays unlatched.',
        actionChecklist: [
          'Verify exact IP ranges and domains in the signed scope before starting.',
          'Catalog discovered services cleanly into an inventory sheet.',
          'Flag unexpected or undocumented ports to defenders right away.',
        ],
      },
      technical: {
        headline: 'Passive discovery, paced TCP/UDP sweeps, and TLS/HTTP fingerprinting',
        explanation:
          'Combine passive sources (Certificate Transparency logs, DNS records, cloud asset APIs) with paced active sweeps inside authorized scope. Distinguish open, closed, and filtered ports, fingerprint TLS SANs and HTTP headers, and keep rate limits gentle enough to protect fragile legacy infrastructure or printers.',
        keyPoints: [
          'Start passively before emitting active scan traffic.',
          'Remember UDP services (SNMP, DNS, NTP) are easy to overlook in TCP-only sweeps.',
          'Save reproducible scan outputs (XML/JSON) with timestamps for accurate diffing.',
        ],
        analogyOrExample:
          'Diffing this week’s authorized asset inventory against last week’s immediately highlights a newly exposed database port.',
        actionChecklist: [
          'Confirm excluded hosts (medical, OT, fragile devices) before scanning.',
          'Throttle scan rates responsibly to prevent accidental service timeouts.',
          'Match discovered software versions against verified vendor patch levels.',
        ],
      },
      redteam: {
        headline: 'Methodical scoping and high-value service prioritization',
        explanation:
          'Effective ethical hackers resist blasting loud full-speed scans blindly. Systematic enumeration surfaces forgot-to-decommission subdomains, exposed admin panels, and outdated APIs—producing a focused test plan that uncovers meaningful risk fast.',
        keyPoints: [
          'Prioritize custom web apps, authentication endpoints, and legacy dev subdomains.',
          'Cross-check virtual host names and TLS certificate SANs cleanly.',
          'Stop and notify the emergency contact immediately if real compromise indicators appear.',
        ],
        analogyOrExample:
          'Spotting an unlinked `staging-admin` subdomain via CT logs often yields higher-value findings than probing the hardened main homepage.',
        actionChecklist: [
          'Double-check scope ownership before touching every newly resolved IP.',
          'Document exact commands and timestamps cleanly in field notes.',
          'Prioritize non-disruptive verification steps throughout.',
        ],
      },
      blueteam: {
        headline: 'Continuous Attack Surface Management (ASM) and scan detection',
        explanation:
          'Defenders run the exact same inventory scans against their own perimeter continuously—catching accidental cloud exposures before outsiders do. Meanwhile, perimeter firewalls and IDS log external scan sweeps so analysts know what services draw attention.',
        keyPoints: [
          'Automated daily inventory diffs catch accidental public buckets or ports rapidly.',
          'Strip overly detailed version banners where practical (defense in depth, not primary defense).',
          'Tie every public IP directly to an accountable internal team owner.',
        ],
        analogyOrExample:
          'Walking your own fence line every morning catches a blown-open gate before strangers notice.',
        actionChecklist: [
          'Maintain a live catalog of all cloud public IPs, DNS records, and SaaS portals.',
          'Alert when a new port opens unexpectedly in production security groups.',
          'Decommission stale staging servers promptly once projects wrap up.',
        ],
      },
      executive: {
        headline: 'Closing blind spots caused by fast-moving cloud shadow IT',
        explanation:
          'In growing organizations, developers spin up prototypes and forgotten test servers constantly. Continuous external asset visibility turns unknown "shadow IT" surprises into a tidy, governed inventory aligned with security standards.',
        keyPoints: [
          'Unowned forgotten assets cause a disproportionate share of external breaches.',
          'External asset discovery is a quick win delivering immediate clarity.',
          'Assign clear ownership tags to every cloud project and domain.',
        ],
        analogyOrExample:
          'Knowing every spare office you still lease saves money and keeps keys accounted for.',
        actionChecklist: [
          'Require owner and purpose tags on every public cloud resource.',
          'Fund periodic authorized external attack-surface reviews.',
          'Track mean time to close unintended newly exposed ports.',
        ],
      },
    },
    scenes: [
      {
        id: 'rec-1',
        index: 0,
        title: 'Signed Scope Verification',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Confirm approved IP ranges, domains, and excluded fragile hosts.',
        nodeLabels: ['RoE Signed', 'Scope CIDRs', 'Exclusions', 'Time Window'],
        statusLabel: 'Authorized Scope',
        statusTone: 'nominal',
        narration:
          'Every ethical reconnaissance engagement begins strictly on paper—confirming written permission, approved IP ranges, and excluded sensitive systems.',
        perspectiveNotes: {
          beginner: 'Never inspect a building until the owner signs the inspection pass.',
          technical: 'Load exact CIDR allowlists and rate caps into scan configs.',
          redteam: 'Keep emergency stop contacts open throughout testing.',
          blueteam: 'Coordinate authorized tester source IPs for clean tracking.',
          executive: 'Clear rules protect legal boundaries and operational uptime.',
        },
      },
      {
        id: 'rec-2',
        index: 1,
        title: 'Passive Surface Inventory',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Collect public DNS records and Certificate Transparency entries.',
        nodeLabels: ['Public DNS', 'CT Logs', 'Subdomains', 'Asset Map'],
        statusLabel: 'Passive Mapping',
        statusTone: 'nominal',
        narration:
          'Start quietly with passive records like DNS and Certificate Transparency logs to build an initial list of live and forgotten subdomains.',
        perspectiveNotes: {
          beginner: 'Read the public building directory before knocking on doors.',
          technical: 'Correlate SAN entries with cloud IP ownership tags.',
          redteam: 'Unlinked staging domains frequently carry weaker controls.',
          blueteam: 'Monitor CT logs continuously for unexpected new issuances.',
          executive: 'Reveals shadow IT spun up without central security review.',
        },
      },
      {
        id: 'rec-3',
        index: 2,
        title: 'Paced Port Discovery',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Gentle active checks classify listening ports as open, closed, or filtered.',
        nodeLabels: ['Scanner', 'Rate Limit', 'Open Ports', 'Filtered'],
        statusLabel: 'Enumerating Ports',
        statusTone: 'warning',
        narration:
          'Using paced, respectful active checks, the assessor maps which TCP and UDP ports genuinely listen while watching for dropped or filtered responses.',
        perspectiveNotes: {
          beginner: 'Note which doors are unlocked, locked, or blocked by a gate.',
          technical: 'Differentiate RST (closed) from silent drop (filtered) states.',
          redteam: 'Rate limits prevent overwhelming older embedded systems.',
          blueteam: 'Observe whether firewall drop alerts detect active sweeps.',
          executive: 'Controlled testing gives accurate visibility with zero outage risk.',
        },
      },
      {
        id: 'rec-4',
        index: 3,
        title: 'Service Version & Risk Triage',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Identify software versions and flag unexpected public admin consoles.',
        nodeLabels: ['Banner Info', 'App Stack', 'Stale Service', 'Priority List'],
        statusLabel: 'Exposure Ranked',
        statusTone: 'critical',
        narration:
          'Identifying software versions and HTTP headers highlights forgotten dashboards, outdated services, and priority targets for deeper review.',
        perspectiveNotes: {
          beginner: 'Notice which old doors still carry worn-out latches.',
          technical: 'Validate version banners cautiously—backported patches can skew hits.',
          redteam: 'Rank findings by exposure and data sensitivity.',
          blueteam: 'Verify ownership and shut down unused public endpoints swiftly.',
          executive: 'Directs patching dollars straight to the sharpest exposures.',
        },
      },
      {
        id: 'rec-5',
        index: 4,
        title: 'Diff Monitoring Established',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Ongoing baseline diffs flag newly opened ports right away.',
        nodeLabels: ['Baseline', 'Weekly Diff', 'Alert Owner', 'Protected'],
        statusLabel: 'Surface Known',
        statusTone: 'protected',
        narration:
          'Closing unused ports and running recurring baseline diffs ensures new accidental exposures are caught rapidly instead of sitting hidden for months.',
        perspectiveNotes: {
          beginner: 'A routine perimeter walk keeps every gate accounted for.',
          technical: 'Automate diff alerts into Slack or Jira tied to resource tags.',
          redteam: 'Next assessment finds a clean, intentionally minimal surface.',
          blueteam: 'Shrunk surface sharply cuts incoming automated attack noise.',
          executive: 'Turns shadow IT risk into calm, auditable inventory.',
        },
      },
    ],
    codeComparison: {
      title: 'Asset Exposure: Unowned Public Ports vs. Minimal Documented Surface',
      language: 'text',
      vulnerableLabel: 'Sprawling Undocumented Exposure',
      vulnerableSnippet: `OPEN 22/tcp   (SSH exposed to 0.0.0.0/0 - owner unknown)
OPEN 5432/tcp (Postgres exposed on staging VM)
OPEN 8080/tcp (Old dev dashboard, no MFA)`,
      secureLabel: 'Clean Scoped Perimeter',
      secureSnippet: `OPEN 443/tcp  (Production HTTPS behind WAF/CDN - owner: web-ops)
CLOSED 22, 5432, 8080 (moved behind private subnet / identity proxy)
DIFF_ALERT: enabled (notifies on any new open port)`,
      explanation:
        'Removing direct internet access to admin panels and databases immediately cuts risk far more effectively than trying to hide version strings.',
    },
    quiz: [
      {
        question: 'What MUST happen before running any active port scan against a network?',
        options: [
          'Turning off all logging on the target',
          'Obtaining explicit written authorization (Rules of Engagement) defining permitted targets and limits',
          'Scanning at maximum unlimited speed to finish faster',
          'Using a friend’s Wi-Fi network',
        ],
        correctIndex: 1,
        rationale:
          'Active scanning without explicit permission violates law and policy; signed Rules of Engagement establish safe, authorized boundaries.',
      },
      {
        question: 'Why do security teams run recurring baseline diffs on their own external attack surface?',
        options: [
          'To slow down public DNS servers',
          'To spot newly opened ports or forgotten staging servers before attackers do',
          'To replace HTTPS certificates',
          'To delete audit logs weekly',
        ],
        correctIndex: 1,
        rationale:
          'Cloud deployments change daily; continuous diffing quickly flags accidental exposures or shadow IT.',
      },
    ],
  },
  {
    id: 'idor-bola-access-control',
    roleId: 'penetration-tester',
    order: 5,
    title: 'IDOR / BOLA & Broken Access Control',
    subtitle:
      'Stop users from reading or editing someone else’s records simply by swapping an ID in an API URL or payload.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 03s video · 5 lenses',
    diagramType: 'query-ast',
    ethicsNote:
      'Test authorization flaws strictly using two test accounts you own inside an authorized environment—never inspect real customers’ IDs or records.',
    keyTerms: [
      {
        term: 'IDOR / BOLA',
        definition:
          'Insecure Direct Object Reference / Broken Object Level Authorization—missing ownership checks allowing access to another user’s resource by changing an ID.',
      },
      {
        term: 'AuthN vs. AuthZ',
        definition:
          'Authentication verifies who you are; Authorization verifies whether you are permitted to touch this exact resource.',
      },
      {
        term: 'Multi-Tenant Scoping',
        definition:
          'Enforcing `tenant_id` or `owner_id` filtering on every database read, update, and delete server-side.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Checking your ticket number—not just proving you bought *a* ticket',
        explanation:
          'Imagine staying at a hotel where your room key unlocks room 204. If changing the number on a receipt request from `204` to `205` prints your neighbor’s bill, that’s Broken Object Level Authorization. Logging in only proves who you are; the server must still check whether that record actually belongs to you.',
        keyPoints: [
          'Hiding buttons in the UI never protects an API endpoint.',
          'Long random UUIDs help obscurity, yet true ownership checks stay mandatory.',
          'Every single read, edit, and delete endpoint must enforce ownership server-side.',
        ],
        analogyOrExample:
          'Switching a locker number on a claim slip shouldn’t hand over someone else’s backpack.',
        actionChecklist: [
          'Scope database queries by the authenticated session’s `user_id` or `tenant_id`.',
          'Never trust `ownerId` or `role` sent inside a client request body.',
          'Write automated tests confirming User A gets 403/404 on User B’s resources.',
        ],
      },
      technical: {
        headline: 'Centralized policy checks, tenant-scoped queries, and automated matrix tests',
        explanation:
          'BOLA ranks top among API vulnerabilities because frameworks automate authentication far better than business-logic ownership checks. Fix structurally: enforce object-level policy inside shared repository layers (`WHERE id = $1 AND tenant_id = $2`), derive actor identity solely from verified server sessions, and add CI integration tests exercising cross-tenant reads/writes.',
        keyPoints: [
          'Use random UUIDv4/ULIDs to slow enumeration, backed by mandatory DB scoping.',
          'Return `404` or `403` consistently without leaking whether foreign IDs exist.',
          'Audit export endpoints, webhooks, GraphQL resolvers, and bulk operations too.',
        ],
        analogyOrExample:
          'Adding `tenantId` inside the ORM’s base repository scope makes forgetting ownership checks nearly impossible.',
        actionChecklist: [
          'Enforce `WHERE id = $1 AND owner_id = $2` directly in data access helpers.',
          'Test every HTTP verb (`GET`, `PATCH`, `DELETE`) across two distinct accounts.',
          'Protect nested/related IDs inside payloads (e.g., referencing another tenant’s file ID).',
        ],
      },
      redteam: {
        headline: 'Validating horizontal and vertical authorization safely with two test users',
        explanation:
          'Ethical web testers create two authorized test accounts (User A and User B), record normal requests, and substitute IDs between those two owned accounts only. Testing horizontal (peer-to-peer) and vertical (user-to-admin) access uncovers high-severity leaks cleanly with zero customer exposure.',
        keyPoints: [
          'Never iterate across sequential production IDs belonging to real customers.',
          'Test secondary paths: PDF exports, password resets, image downloads, and batch edits.',
          'Provide exact middleware/query ownership fixes alongside each finding.',
        ],
        analogyOrExample:
          'Swapping Account B’s own test invoice ID inside Account A’s session proves the gap cleanly without seeing real data.',
        actionChecklist: [
          'Provision dedicated test accounts in separate tenants before testing.',
          'Inspect both URL parameters and JSON body fields holding object references.',
          'Verify fixes return consistent 403/404 across every endpoint method.',
        ],
      },
      blueteam: {
        headline: 'Detecting sequential ID scraping and unexpected cross-tenant probes',
        explanation:
          'Log structured authorization denials alongside actor ID and target resource ID. Alert immediately on rapid sequential `403`/`404` spikes across object endpoints—a hallmark of automated enumeration probing for missing ownership checks.',
        keyPoints: [
          'Rate-limit object lookup endpoints per authenticated user.',
          'Alert on sudden bursts of 403/404 responses on `/api/invoices/*` style routes.',
          'Audit exported data volumes per user session for anomalous spikes.',
        ],
        analogyOrExample:
          'A single logged-in account hitting 200 distinct invoice IDs returning 404 inside one minute signals active ID probing.',
        actionChecklist: [
          'Ensure CI blocks PRs adding routes without explicit authZ unit tests.',
          'Monitor structured `authz_denied` metrics across critical multi-tenant APIs.',
          'Apply strict pagination caps and per-user export rate limits.',
        ],
      },
      executive: {
        headline: 'Protecting customer privacy and multi-tenant trust guarantees',
        explanation:
          'In SaaS and customer portals, accidentally letting one customer view another’s invoices or records violates core privacy promises and regulatory contracts—even with zero malware involved. Systematic ownership testing inside engineering pipelines prevents embarrassing data leaks.',
        keyPoints: [
          'Broken access control repeatedly ranks #1 in modern web and API risk reports.',
          'Automated cross-tenant CI tests are inexpensive insurance for every release.',
          'Use random opaque IDs plus mandatory server checks across every product line.',
        ],
        analogyOrExample:
          'Private safety deposit boxes only stay trustworthy when every box checks both your key and your exact box number.',
        actionChecklist: [
          'Require automated multi-tenant isolation tests for all customer-data APIs.',
          'Include BOLA/IDOR checks explicitly inside annual penetration test scopes.',
          'Standardize shared authorization middleware across backend microservices.',
        ],
      },
    },
    scenes: [
      {
        id: 'idor-1',
        index: 0,
        title: 'User Requests Own Invoice',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Authenticated User A fetches `/api/invoices/104` legitimately.',
        nodeLabels: ['User A Auth', 'GET /104', 'API Route', 'Invoice 104'],
        statusLabel: 'Valid Request',
        statusTone: 'nominal',
        narration:
          'User A logs in normally and opens their own invoice using its ID in the web address or API request.',
        perspectiveNotes: {
          beginner: 'Opening your own locked mailbox with your verified key.',
          technical: 'Authentication succeeded—yet authorization hasn’t been proven yet.',
          redteam: 'Record baseline legitimate request between two owned test accounts.',
          blueteam: 'Log authenticated actor ID alongside accessed resource ID.',
          executive: 'Every SaaS portal relies on clean separation between customer accounts.',
        },
      },
      {
        id: 'idor-2',
        index: 1,
        title: 'ID Modified in Request',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Test swaps `104` to `105` belonging to separate Account B.',
        nodeLabels: ['User A Auth', 'GET /105', 'No Owner Check', 'DB Lookup'],
        statusLabel: 'ID Swapped',
        statusTone: 'warning',
        narration:
          'When the request changes the ID from 104 to 105, an API that checks only "is someone logged in?" forgets to verify who truly owns invoice 105.',
        perspectiveNotes: {
          beginner: 'Writing your neighbor’s box number on your pickup slip.',
          technical: 'Query runs `WHERE id = $1` without binding `tenant_id` or `owner_id`.',
          redteam: 'Always test exclusively between two accounts you own.',
          blueteam: 'Watch API logs for sequential ID access patterns per user.',
          executive: 'Frontend hiding never protects a missing backend check.',
        },
      },
      {
        id: 'idor-3',
        index: 2,
        title: 'Cross-Tenant Record Exposed',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Server returns Invoice 105 to User A without verifying ownership.',
        nodeLabels: ['Invoice 105', 'Foreign Tenant', 'Returned 200', 'Data Leak'],
        statusLabel: 'Leak Confirmed',
        statusTone: 'critical',
        narration:
          'Without server-side ownership scoping, the database happily hands back another customer’s private record—even over HTTPS with valid login.',
        perspectiveNotes: {
          beginner: 'The clerk hands over your neighbor’s mail simply because you asked nicely.',
          technical: 'Valid AuthN failed to enforce object-level AuthZ.',
          redteam: 'Capture minimal proof between test accounts and report right away.',
          blueteam: 'Flag unauthorized reads for urgent patch and retrospective audit.',
          executive: 'A single forgotten check triggers privacy breach obligations.',
        },
      },
      {
        id: 'idor-4',
        index: 3,
        title: 'Server Ownership Scoped',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Query enforces `WHERE id = $1 AND owner_id = $sessionUser`.',
        nodeLabels: ['Session Actor', 'Owner Check', 'Scoped SQL', '404 / 403'],
        statusLabel: 'Access Denied',
        statusTone: 'warning',
        narration:
          'Deriving the caller’s identity strictly from the verified session and scoping every database query stops cross-account swaps permanently.',
        perspectiveNotes: {
          beginner: 'Now the clerk checks both your ID and the name printed on the envelope.',
          technical: 'Enforce tenant/owner scoping inside shared repository helpers.',
          redteam: 'Verify GET, PATCH, DELETE, and export endpoints all enforce the check.',
          blueteam: 'Log consistent denied attempts to catch ongoing scraping probes.',
          executive: 'Safe repository defaults protect developers from accidental slips.',
        },
      },
      {
        id: 'idor-5',
        index: 4,
        title: 'Automated CI AuthZ Tests',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Cross-tenant tests run automatically on every pull request.',
        nodeLabels: ['UUID IDs', 'Repo Scoping', 'CI Tests', 'Protected'],
        statusLabel: 'Isolated',
        statusTone: 'protected',
        narration:
          'Adding opaque UUIDs and automated cross-tenant tests inside CI keeps every future feature safely isolated between customer accounts.',
        perspectiveNotes: {
          beginner: 'Routine lock checks guarantee neighbor mailboxes stay private.',
          technical: 'Pair UUIDs with mandatory database-level row/tenant scoping.',
          redteam: 'Re-tests confirm zero unauthorized horizontal or vertical access.',
          blueteam: 'Alerts stay sharp for unexpected enumeration spikes.',
          executive: 'Durable privacy assurance backing customer trust.',
        },
      },
    ],
    codeComparison: {
      title: 'API Authorization: Missing Owner Check vs. Scoped Query',
      language: 'ts',
      vulnerableLabel: 'Vulnerable (Trusts ID Without Ownership Check)',
      vulnerableSnippet: `// Unsafe: logged-in User A can read User B's invoice
const invoice = await db.invoices.findUnique({ where: { id: req.params.id } });
return Response.json(invoice);`,
      secureLabel: 'Secure (Session-Scoped Ownership Enforcement)',
      secureSnippet: `// Safe: scopes query directly to authenticated tenant/user
const invoice = await db.invoices.findFirst({
  where: { id: req.params.id, tenantId: session.tenantId },
});
if (!invoice) return Response.json({ error: 'Not found' }, { status: 404 });
return Response.json(invoice);`,
      explanation:
        'Combining the requested resource ID with the server-verified `session.tenantId` inside the query prevents cross-tenant leakage and hides foreign ID existence.',
    },
    quiz: [
      {
        question: 'Does replacing sequential numeric IDs (101, 102) with random UUIDs fix IDOR / BOLA by itself?',
        options: [
          'Yes, UUIDs completely replace authorization checks',
          'No; UUIDs only slow guessing and must always be paired with server-side ownership verification',
          'Yes, because UUIDs encrypt the database automatically',
          'No, UUIDs work only on GET requests',
        ],
        correctIndex: 1,
        rationale:
          'UUIDs can still leak through logs, emails, or referrals; enforcing server-side ownership checks is always mandatory.',
      },
      {
        question: 'Where should `owner_id` or `tenant_id` come from when authorizing an API query?',
        options: [
          'A hidden input field in the HTML form',
          'An editable JSON property sent by the browser',
          'The server-side verified authentication session or signed token',
          'A URL query string parameter',
        ],
        correctIndex: 2,
        rationale:
          'Client-supplied identity fields can be altered freely; authorization must derive the caller’s identity strictly from verified server state.',
      },
    ],
  },
  {
    id: 'csrf-samesite-cookies',
    roleId: 'penetration-tester',
    order: 6,
    title: 'CSRF & SameSite Cookie Protection',
    subtitle:
      'Prevent third-party sites from tricking logged-in browsers into submitting unintended actions on your users’ behalf.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Validate CSRF defenses strictly against approved test accounts and local proof-of-concept HTML pages—never target real users.',
    keyTerms: [
      {
        term: 'CSRF',
        definition:
          'Cross-Site Request Forgery—attack forcing a logged-in victim’s browser to send an unwanted authenticated request to another site.',
      },
      {
        term: 'SameSite Cookie',
        definition:
          'Cookie attribute (`Lax` or `Strict`) instructing browsers not to attach session cookies automatically on cross-site state-changing requests.',
      },
      {
        term: 'Anti-CSRF Token',
        definition:
          'Unpredictable per-session secret embedded in forms/headers that third-party websites cannot read due to the Same-Origin Policy.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stopping a deceptive website from forging your stamped signature',
        explanation:
          'When you stay signed in to your bank, your browser kindly attaches your login pass automatically whenever a request heads to the bank. If an unrelated bad site secretly submits a hidden form to your bank, the bank might obey it thinking *you* clicked transfer. SameSite cookies and secret form tokens stop that automatically.',
        keyPoints: [
          'CSRF exploits the browser’s habit of auto-sending cookies.',
          'Never trigger state-changing actions (like deleting data) via simple GET links.',
          'SameSite=Lax plus CSRF tokens deliver strong two-layer protection.',
        ],
        analogyOrExample:
          'Signing a blank form tucked under a magazine coupon tricks you into mailing an instruction you never meant to send.',
        actionChecklist: [
          'Set `SameSite=Lax` (or `Strict`) plus `Secure` and `HttpOnly` on session cookies.',
          'Require anti-CSRF tokens or custom JSON headers for state-changing routes.',
          'Keep GET requests strictly read-only—never mutate state on GET.',
        ],
      },
      technical: {
        headline: 'SameSite semantics, synchronizer tokens, and Origin/Referer validation',
        explanation:
          'Browsers attach cookies automatically to cross-origin form POSTs and image GETs unless restricted. Enforce defense in depth: set `SameSite=Lax` (blocks cross-site POSTs while preserving normal top-level link navigation) or `Strict` for sensitive consoles; validate unpredictable synchronizer CSRF tokens (`X-CSRF-Token`) tied to sessions; and verify `Origin`/`Sec-Fetch-Site` headers server-side.',
        keyPoints: [
          'Never rely solely on `Content-Type: application/json` without CORS/Origin checks.',
          'Avoid `SameSite=None` unless genuinely required for cross-site embedding with strict tokens.',
          'Modern `Sec-Fetch-Site` headers offer a crisp server-side cross-site signal.',
        ],
        analogyOrExample:
          'Verifying `Origin` matches your exact app domain blocks forged HTML form POSTs before hitting business logic.',
        actionChecklist: [
          'Audit auth cookies for missing `SameSite`, `Secure`, and `HttpOnly` flags.',
          'Use framework-native CSRF middleware on all cookie-authenticated mutations.',
          'Verify CORS policies never reflect arbitrary origins with `Access-Control-Allow-Credentials: true`.',
        ],
      },
      redteam: {
        headline: 'Auditing cookie-auth mutations and permissive CORS misconfigurations',
        explanation:
          'During authorized web reviews, ethical testers check whether state-changing actions accept cross-origin HTML form submissions lacking CSRF tokens, rely on weak predictable tokens, or perform mutations on GET links.',
        keyPoints: [
          'Apps using Authorization bearer headers (not cookies) are typically immune to classic CSRF.',
          'Check OAuth callback endpoints too—missing `state` enables login CSRF.',
          'Test solely using controlled test accounts and local HTML pages.',
        ],
        analogyOrExample:
          'A missing OAuth `state` parameter lets an attacker link a victim’s browser session to an unintended account.',
        actionChecklist: [
          'Confirm every cookie-authenticated POST/PUT/DELETE checks Origin or CSRF token.',
          'Check sensitive GET URLs for unintended side effects.',
          'Verify CORS allowlists strictly match exact trusted origins.',
        ],
      },
      blueteam: {
        headline: 'Safe cookie defaults at the edge and automated header auditing',
        explanation:
          'Apply safe cookie attributes uniformly at the API gateway or shared auth layer so individual teams never forget them. Run automated DAST header checks in staging ensuring `SameSite`, `Secure`, and `HttpOnly` stay intact across releases.',
        keyPoints: [
          'Centralized gateway cookie policies eliminate route-by-route drift.',
          'Alert on sudden spikes in invalid CSRF token or mismatched Origin denials.',
          'Pair CSRF protection with XSS defense—XSS can otherwise bypass tokens.',
        ],
        analogyOrExample:
          'Automated staging checks catch a removed `SameSite` flag long before customers hit production.',
        actionChecklist: [
          'Add automated tests asserting cookie flags on login responses.',
          'Log failed Origin/CSRF checks cleanly for monitoring.',
          'Require explicit security sign-off before enabling `SameSite=None`.',
        ],
      },
      executive: {
        headline: 'Protecting customers from quiet background account tampering',
        explanation:
          'CSRF lets deceptive ads or third-party tabs change email addresses, trigger orders, or alter settings while a customer simply browses the web. Modern browser defaults plus standard framework tokens eliminate this entire risk category reliably.',
        keyPoints: [
          'Standardized framework protections prevent bugs with negligible dev overhead.',
          'Critical for financial portals, healthcare tools, and admin dashboards.',
          'Pair with regular web assessments verifying zero unprotected state changes.',
        ],
        analogyOrExample:
          'Just like verifying a signature matches the exact bank slip, CSRF guards ensure customers truly intended the click.',
        actionChecklist: [
          'Mandate standard framework CSRF protection on all cookie-based apps.',
          'Review sensitive operations (transfers, email change) for step-up confirmation.',
          'Include automated security-header checks inside CI pipelines.',
        ],
      },
    },
    scenes: [
      {
        id: 'csrf-1',
        index: 0,
        title: 'User Logged Into Trusted App',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Browser stores the session cookie for `bank.example`.',
        nodeLabels: ['Browser', 'Session Cookie', 'Bank App', 'Active Login'],
        statusLabel: 'Signed In',
        statusTone: 'nominal',
        narration:
          'After signing in to a trusted website, the browser keeps a session cookie so the user stays logged in smoothly across pages.',
        perspectiveNotes: {
          beginner: 'Your browser holds your stamped entry pass while you browse.',
          technical: 'Cookies carry ambient authority attached automatically per target domain.',
          redteam: 'Identify every cookie-authenticated state-changing endpoint.',
          blueteam: 'Ensure session cookies carry Secure, HttpOnly, and SameSite flags.',
          executive: 'Seamless login convenience requires smart browser guardrails.',
        },
      },
      {
        id: 'csrf-2',
        index: 1,
        title: 'Cross-Site Hidden Form',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'A third-party page triggers an unintended POST toward `bank.example`.',
        nodeLabels: ['Other Tab', 'Hidden Form', 'Auto Cookie', 'POST Request'],
        statusLabel: 'Forged Trigger',
        statusTone: 'warning',
        narration:
          'When the user visits another tab, a deceptive hidden form submits a request to the bank—and older defaults automatically attach the session cookie.',
        perspectiveNotes: {
          beginner: 'A stranger quietly slips your stamped pass into an envelope you didn’t write.',
          technical: 'Browser attaches cookies unless SameSite restricts cross-site contexts.',
          redteam: 'Verify solely against owned test accounts inside local labs.',
          blueteam: 'Monitor unexpected cross-origin referer spikes on state changes.',
          executive: 'Customers never even realize the background request fired.',
        },
      },
      {
        id: 'csrf-3',
        index: 2,
        title: 'Server Accepts Unverified Action',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Missing token and Origin checks let the forged update succeed.',
        nodeLabels: ['No Token', 'No SameSite', 'Action Runs', 'Tampered'],
        statusLabel: 'CSRF Succeeded',
        statusTone: 'critical',
        narration:
          'If the server checks only the cookie without verifying a secret CSRF token or Origin header, the unwanted change runs as if the user clicked it.',
        perspectiveNotes: {
          beginner: 'Without checking where the letter came from, the bank obeys.',
          technical: 'Both missing SameSite and missing synchronizer token leave routes open.',
          redteam: 'Test secondary routes too, including logout and OAuth callbacks.',
          blueteam: 'Audit routes for unintended GET-based state mutations.',
          executive: 'Can modify emails, preferences, or financial instructions quietly.',
        },
      },
      {
        id: 'csrf-4',
        index: 3,
        title: 'SameSite & Token Verify',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'SameSite=Lax withholds cookies; CSRF token & Origin reject fakes.',
        nodeLabels: ['SameSite=Lax', 'Origin Check', 'CSRF Token', '403 Blocked'],
        statusLabel: 'Forgery Blocked',
        statusTone: 'warning',
        narration:
          'Setting SameSite=Lax stops browsers from attaching cookies on cross-site POSTs, while a unique anti-CSRF token and Origin check add a backup wall.',
        perspectiveNotes: {
          beginner: 'The browser keeps your pass in your pocket on unrelated sites.',
          technical: 'Third-party sites cannot read `X-CSRF-Token` due to Same-Origin Policy.',
          redteam: 'Retests confirm cross-origin submissions now fail cleanly.',
          blueteam: 'Alert on surges in rejected CSRF token attempts.',
          executive: 'Reliable double-layer safeguard built cleanly into modern frameworks.',
        },
      },
      {
        id: 'csrf-5',
        index: 4,
        title: 'Clean Protected Session',
        durationSec: 12,
        diagramStage: 4,
        visualCaption: 'Real user clicks carry cookie + valid Origin + fresh CSRF token.',
        nodeLabels: ['Same Origin', 'Valid Cookie', 'Valid Token', 'Protected'],
        statusLabel: 'Protected',
        statusTone: 'protected',
        narration:
          'Legitimate clicks inside your own app continue working effortlessly while background cross-site forgeries get shut down cold.',
        perspectiveNotes: {
          beginner: 'Your genuine clicks sail through; sneaky background forms get tossed.',
          technical: 'Verify `Sec-Fetch-Site` and cookie attributes on every release.',
          redteam: 'Keep XSS defenses solid so scripts can’t read tokens.',
          blueteam: 'Automate login cookie checks inside CI pipelines.',
          executive: 'Effortless customer safety across modern browsers.',
        },
      },
    ],
    codeComparison: {
      title: 'Session Cookie & Origin Guard: Vulnerable vs. Hardened',
      language: 'ts',
      vulnerableLabel: 'Weak Cookie Settings (CSRF Exposed)',
      vulnerableSnippet: `res.cookies.set('session', token, {
  httpOnly: false,
  secure: false,
  // Missing SameSite and Origin/CSRF validation
});`,
      secureLabel: 'Hardened SameSite + Origin Guard',
      secureSnippet: `res.cookies.set('session', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
});
// Plus verify Origin / Sec-Fetch-Site and X-CSRF-Token on mutations`,
      explanation:
        'Combining `SameSite=Lax`, `Secure`, `HttpOnly`, and server-side CSRF token or `Origin` verification blocks cross-site request forgery cleanly.',
    },
    quiz: [
      {
        question: 'How does `SameSite=Lax` defend against common CSRF attacks?',
        options: [
          'It encrypts the entire HTML body',
          'It stops browsers from automatically sending the cookie on cross-site POST form submissions',
          'It logs users out every 30 seconds',
          'It disables all outbound links completely',
        ],
        correctIndex: 1,
        rationale:
          'SameSite=Lax blocks ambient cookie attachment on cross-origin state-changing requests while preserving normal top-level link navigation.',
      },
      {
        question: 'Why should HTTP GET routes never perform state-changing operations like deleting accounts?',
        options: [
          'GET requests cannot send HTTPS',
          'GET links can be triggered trivially via images, prefetches, or cross-site navigation',
          'Databases reject GET queries',
          'GET hides the URL from browsers',
        ],
        correctIndex: 1,
        rationale:
          'GET is meant strictly for safe read-only lookups; mutating state on GET bypasses SameSite=Lax navigation exceptions and browser prefetch safety.',
      },
    ],
  },

  // ===================== CLOUD & APPSEC ARCHITECT (+3) =====================
  {
    id: 'container-breakout-prevention',
    roleId: 'cloud-appsec',
    order: 4,
    title: 'Container Security & Breakout Prevention',
    subtitle:
      'Keep containers genuinely isolated using non-root users, dropped Linux capabilities, read-only filesystems, and clean base images.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 02s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Test container isolation strictly inside dedicated sandbox clusters—never probe shared production Kubernetes nodes outside written authorization.',
    keyTerms: [
      {
        term: 'Namespaces & cgroups',
        definition:
          'Linux kernel features isolating what a container can see (PIDs, mounts, network) and how much CPU/RAM it can consume.',
      },
      {
        term: 'Privileged Container',
        definition:
          'Container granted nearly full host kernel access (`--privileged`), effectively eliminating isolation between container and host.',
      },
      {
        term: 'Distroless Image',
        definition:
          'Minimal container image containing only the app runtime with no shell, package manager, or unnecessary OS utilities.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Containers share the same kitchen floor—so keep walls strong',
        explanation:
          'Virtual machines act like separate apartments with separate plumbing. Containers are more like locked offices sharing the same building engine (the OS kernel). Running containers as non-root with stripped-down tools guarantees a glitch inside one office never spills into the building’s boiler room.',
        keyPoints: [
          'Containers share the host Linux kernel—they are lighter than VMs, not identical.',
          'Never run app containers as root or in `--privileged` mode.',
          'Minimal base images shrink bugs and remove handy attacker tools.',
        ],
        analogyOrExample:
          'A minimalist kiosk holding only a register leaves far less to misuse than a fully stocked workshop.',
        actionChecklist: [
          'Specify a non-root `USER` inside every production Dockerfile.',
          'Drop all unneeded Linux capabilities and block privilege escalation.',
          'Scan container images automatically before pushing to production registries.',
        ],
      },
      technical: {
        headline: 'Capabilities drop, seccomp profiles, read-only rootfs, and Pod Security Standards',
        explanation:
          'Harden containers along four layers: run as non-root UID, set `allowPrivilegeEscalation: false`, drop `ALL` Linux capabilities adding back only strictly required ones, and enforce `readOnlyRootFilesystem: true` with `tmpfs` scratch mounts. At the orchestrator level, enforce Kubernetes Restricted Pod Security Admission plus seccomp (`RuntimeDefault`) and block mounting `/var/run/docker.sock`.',
        keyPoints: [
          'Mounting the Docker socket inside a container grants immediate host root equivalence.',
          'Read-only root filesystems hinder dropping malicious binaries at runtime.',
          'Keep base image digests pinned and rebuilt automatically on CVE updates.',
        ],
        analogyOrExample:
          'Stripping `CAP_SYS_ADMIN`, `NET_RAW`, and shells inside a distroless image neutralizes most post-exploitation steps immediately.',
        actionChecklist: [
          'Enforce `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, and `drop: ["ALL"]`.',
          'Apply default seccomp/AppArmor profiles across all cluster workloads.',
          'Prohibit `hostPath`, `hostNetwork`, and socket mounts via admission policies.',
        ],
      },
      redteam: {
        headline: 'Auditing privileged flags, host mounts, and cluster RBAC safely',
        explanation:
          'Authorized container assessments inspect deployment manifests for `--privileged`, dangerous capabilities (`CAP_SYS_ADMIN`), exposed container runtime sockets, and overly permissive service-account tokens mounted inside pods.',
        keyPoints: [
          'Disable automounting Kubernetes service-account tokens for apps that don’t call the API.',
          'Check whether container network policies isolate app pods from metadata/control planes.',
          'Recommend concrete admission-controller rules to block risky configs cluster-wide.',
        ],
        analogyOrExample:
          'Spotting one pod with `hostPath: /` mounted in a manifest highlights an instant isolation bypass without running anything harmful.',
        actionChecklist: [
          'Review manifests and RBAC strictly within approved test clusters.',
          'Highlight both runtime flags and overly broad pod service-account roles.',
          'Verify hardened admission policies block re-deployment of risky pods.',
        ],
      },
      blueteam: {
        headline: 'Admission guardrails and runtime container anomaly alerts',
        explanation:
          'Stop misconfigured containers before launch using admission controllers (OPA/Kyverno/PSA), then monitor runtime syscall telemetry (e.g., Falco) for unexpected shells, package installs, or outbound connections originating inside immutable production containers.',
        keyPoints: [
          'A production distroless container spawning `/bin/sh` is a near-zero-noise alert.',
          'Rebuild stale base images automatically whenever upstream OS CVEs drop.',
          'Sign verified images and admit only signed digests into production.',
        ],
        analogyOrExample:
          'Because immutable containers never update themselves live, any runtime file write stands out immediately.',
        actionChecklist: [
          'Enforce Restricted Pod Security Standards in production namespaces.',
          'Alert on unexpected shell spawns or writes outside mounted temp volumes.',
          'Prune unused vulnerable tags regularly from container registries.',
        ],
      },
      executive: {
        headline: 'Scaling cloud microservices safely with standardized golden templates',
        explanation:
          'Containers let product teams ship quickly, yet sloppy defaults turn one compromised microservice into a shared-host incident. Standardizing hardened golden base images and automated guardrails lets developers ship fast without becoming kernel experts.',
        keyPoints: [
          'Golden hardened templates multiply security cleanly across dozens of teams.',
          'Smaller minimal images simultaneously deploy faster and save registry costs.',
          'Prevents cross-app contamination inside shared cloud clusters.',
        ],
        analogyOrExample:
          'Pre-inspected shipping containers let global trade move rapidly while keeping every cargo separate.',
        actionChecklist: [
          'Fund a centralized set of patched, non-root golden base images.',
          'Require automated image vulnerability scanning prior to release.',
          'Track percentage of production clusters enforcing Restricted admission policies.',
        ],
      },
    },
    scenes: [
      {
        id: 'cnt-1',
        index: 0,
        title: 'Shared Host Kernel Model',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Multiple isolated containers share the same underlying Linux kernel.',
        nodeLabels: ['App Pod A', 'App Pod B', 'Namespaces', 'Host Kernel'],
        statusLabel: 'Shared Kernel',
        statusTone: 'nominal',
        narration:
          'Unlike full virtual machines, containers share the host Linux kernel—relying on strict namespaces, cgroups, and permissions for isolation.',
        perspectiveNotes: {
          beginner: 'Locked offices inside one building share the same foundation.',
          technical: 'PID, Mount, User, and Net namespaces separate process views.',
          redteam: 'Kernel weaknesses matter when containers carry excess privileges.',
          blueteam: 'Keep host node OS kernels patched on a tight schedule.',
          executive: 'Lightweight speed paired with disciplined boundary rules.',
        },
      },
      {
        id: 'cnt-2',
        index: 1,
        title: 'Risky Privileged Misconfig',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Running as root with `--privileged` or socket mounts erases isolation.',
        nodeLabels: ['Root Pod', 'Privileged', 'Host Mount', 'Host Exposed'],
        statusLabel: 'Boundary Weak',
        statusTone: 'critical',
        narration:
          'Adding `--privileged`, running as root, or mounting the container engine socket hands an app virtually full control over the underlying host.',
        perspectiveNotes: {
          beginner: 'Handing an office tenant direct access to the main boiler room.',
          technical: 'Mounted `/var/run/docker.sock` or `CAP_SYS_ADMIN` enables breakout.',
          redteam: 'Flag dangerous manifest settings before they hit production.',
          blueteam: 'Block risky deployments outright using admission controllers.',
          executive: 'One sloppy config risks every neighboring app on the node.',
        },
      },
      {
        id: 'cnt-3',
        index: 2,
        title: 'Admission Gate Blocks Drift',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Policy engine rejects non-compliant manifests before scheduling.',
        nodeLabels: ['Deploy YAML', 'Policy Gate', 'Check Root', 'Denied'],
        statusLabel: 'Policy Enforced',
        statusTone: 'warning',
        narration:
          'Cluster admission policies catch risky deployments automatically—blocking root or privileged manifests before they ever start running.',
        perspectiveNotes: {
          beginner: 'An automated inspector checks the blueprint before opening day.',
          technical: 'Kubernetes Restricted PSA + Kyverno/OPA enforce guardrails.',
          redteam: 'Confirm policy exceptions are narrowly scoped and logged.',
          blueteam: 'Eliminates manual YAML chasing across dozens of teams.',
          executive: 'Scales consistent safety effortlessly with developer speed.',
        },
      },
      {
        id: 'cnt-4',
        index: 3,
        title: 'Minimal Non-Root Runtime',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Non-root UID, dropped capabilities, read-only rootfs, and seccomp active.',
        nodeLabels: ['Non-Root UID', 'Drop ALL Cap', 'Read-Only FS', 'Distroless'],
        statusLabel: 'Hardened Pod',
        statusTone: 'nominal',
        narration:
          'Hardened containers run as unprivileged users inside tiny distroless images with dropped capabilities, read-only filesystems, and seccomp filters.',
        perspectiveNotes: {
          beginner: 'Just the tools needed to do the job—nothing extra left around.',
          technical: 'No shell, no package manager, `allowPrivilegeEscalation: false`.',
          redteam: 'Minimizes both breakout avenues and post-entry utilities.',
          blueteam: 'Makes any unexpected shell or write stand out cleanly.',
          executive: 'Faster image pulls and sharply lower CVE noise.',
        },
      },
      {
        id: 'cnt-5',
        index: 4,
        title: 'Runtime Alerts & Patching',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Signed images rebuild regularly while runtime syscalls stay watched.',
        nodeLabels: ['Signed Image', 'Falco Watch', 'Network Policy', 'Protected'],
        statusLabel: 'Isolated',
        statusTone: 'protected',
        narration:
          'Pairing signed golden images with runtime anomaly monitoring and pod network policies keeps shared cloud clusters clean and resilient.',
        perspectiveNotes: {
          beginner: 'Strong walls plus quiet alarms keep every office separate.',
          technical: 'Disable unused SA token automounts and isolate east-west pod flows.',
          redteam: 'Subsequent audits confirm minimal blast radius per pod.',
          blueteam: 'Near-zero false positives on shell-spawn runtime rules.',
          executive: 'Confident scaling across multi-service cloud architectures.',
        },
      },
    ],
    codeComparison: {
      title: 'Kubernetes SecurityContext: Privileged vs. Hardened Restricted',
      language: 'yaml',
      vulnerableLabel: 'Insecure Default Pod Spec',
      vulnerableSnippet: `securityContext:
  privileged: true
  runAsUser: 0`,
      secureLabel: 'Hardened Restricted Pod Spec',
      secureSnippet: `automountServiceAccountToken: false
securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
  capabilities: { drop: ["ALL"] }
  seccompProfile: { type: RuntimeDefault }`,
      explanation:
        'Dropping all capabilities, disabling root and token automounts, and enforcing a read-only filesystem contains compromise strictly inside the pod.',
    },
    quiz: [
      {
        question: 'Why is mounting `/var/run/docker.sock` inside an untrusted container dangerous?',
        options: [
          'It slows down container clock sync',
          'It allows controlling the host Docker daemon directly, effectively granting host root access',
          'It disables TLS certificates on websites',
          'It removes all logs permanently',
        ],
        correctIndex: 1,
        rationale:
          'Any process accessing the Docker socket can launch a privileged container mounting the host filesystem.',
      },
      {
        question: 'What security benefit do distroless container images offer?',
        options: [
          'They permanently bypass network firewalls',
          'They strip shells, package managers, and unused utilities—reducing CVEs and post-entry tools',
          'They run everything automatically as root',
          'They eliminate the need for code reviews',
        ],
        correctIndex: 1,
        rationale:
          'Shipping only runtime dependencies shrinks both the vulnerability surface and the tools available inside a compromised container.',
      },
    ],
  },
  {
    id: 'secrets-management-rotation',
    roleId: 'cloud-appsec',
    order: 5,
    title: 'Secrets Management & Automated Key Rotation',
    subtitle:
      'Keep API keys, database credentials, and signing secrets out of Git repos using vaults, short-lived tokens, and secret scanning.',
    difficulty: 'Foundational',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'If you ever spot an accidentally exposed secret or key during authorized review, report it immediately for rotation—never test it against unauthorized third-party accounts.',
    keyTerms: [
      {
        term: 'Secret Sprawl',
        definition:
          'Sensitive credentials scattered uncontrollably across source code, chat threads, spreadsheets, CI logs, and laptops.',
      },
      {
        term: 'Dynamic Secrets',
        definition:
          'Short-lived credentials minted on demand by a vault that expire automatically after hours or minutes.',
      },
      {
        term: 'Pre-Commit Secret Scanning',
        definition:
          'Automated check blocking commits that contain key patterns before they ever reach a remote Git repository.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stop taping house keys under the welcome mat (or inside Git)',
        explanation:
          'Hardcoding a password or API key inside source code is like writing the safe combination on a public flyer. Once pushed—even if deleted five minutes later—history remembers it forever. Dedicated secrets managers hand apps temporary keys privately and swap them automatically.',
        keyPoints: [
          'Deleting a secret from a later Git commit does NOT erase it from history.',
          'Every exposed key must be rotated (replaced), not just deleted.',
          'Temporary short-lived credentials shrink damage from accidental leaks.',
        ],
        analogyOrExample:
          'Printing a door code inside a shared handbook means changing the lock—not just crossing out the page with a pen.',
        actionChecklist: [
          'Store secrets strictly inside environment variables injected from a vault.',
          'Turn on pre-commit and repository secret-scanning checks.',
          'Revoke and rotate any accidentally committed secret immediately.',
        ],
      },
      technical: {
        headline: 'Vault injection, OIDC federation, and automated key rotation loops',
        explanation:
          'Replace static long-lived secrets with workload identity federation (OIDC/IAM roles) wherever supported. For remaining static keys, centralize inside a KMS-backed secrets manager with strict RBAC, audit logging, and automated dual-key zero-downtime rotation. Enforce pre-commit hooks and server-side push protection.',
        keyPoints: [
          'Support overlapping active/next key versions so rotation never drops traffic.',
          'Never prefix private server secrets with `NEXT_PUBLIC_` or embed them in client bundles.',
          'Mask secret strings cleanly from exception handlers, CI logs, and APM traces.',
        ],
        analogyOrExample:
          'Short-lived CI OIDC tokens eliminate saving static cloud keys inside repository secrets entirely.',
        actionChecklist: [
          'Enable push protection blocking recognized cloud/API token formats.',
          'Audit frontend bundles to confirm zero server-side keys shipped to browsers.',
          'Automate scheduled rotation for database passwords and webhook secrets.',
        ],
      },
      redteam: {
        headline: 'Auditing source history, CI artifacts, and client bundles responsibly',
        explanation:
          'Secrets remain one of the fastest paths from low privilege to full cloud access. Authorized assessments review build configs, frontend JS bundles, container layers, and Git history for leftover credentials—reporting them immediately for rotation without abusing them.',
        keyPoints: [
          'Check container image layers too—deleting a key in a later Dockerfile step leaves it in earlier layers.',
          'Inspect public client JS bundles for mistakenly prefixed secret env vars.',
          'Stop immediately upon confirming key format; notify owners to rotate.',
        ],
        analogyOrExample:
          'Finding an old forgotten API key buried in a 2-year-old commit history shows why automated rotation beats manual memory.',
        actionChecklist: [
          'Report any exposed live credential via urgent out-of-band channels.',
          'Never store plaintext client secrets inside assessment report PDFs.',
          'Verify old keys are fully revoked—not merely removed from code.',
        ],
      },
      blueteam: {
        headline: 'Real-time leak alerts, vault audit trails, and instant revocation',
        explanation:
          'Every read against a centralized secrets manager generates an audit log linking exact workload, timestamp, and secret name. Alert immediately on secret scans flagging new commits or unusual read spikes from unexpected developer laptops.',
        keyPoints: [
          'Treat every public Git secret leak as compromised within seconds—automated bots scrape live.',
          'Run fast playbook revocation before hunting where else the key circulated.',
          'Restrict production secrets away from local developer environments.',
        ],
        analogyOrExample:
          'Centralized vault logs show instantly which services use a key so emergency rotation stays smooth.',
        actionChecklist: [
          'Maintain a documented map of every third-party API key owner.',
          'Monitor vault access anomalies for unexpected read bursts.',
          'Keep pre-commit + push protection mandatory across all repositories.',
        ],
      },
      executive: {
        headline: 'Ending preventable breaches caused by leaked developer keys',
        explanation:
          'Accidentally pasting an API key into a repository, ticket, or AI prompt happens to busy teams everywhere. Investing in push protection, keyless cloud federation, and automated rotation removes human perfection as a single point of failure.',
        keyPoints: [
          'Eliminating static keys drops credential-leak incident volume sharply.',
          'Centralized vaults provide instant offboarding when staff or vendors depart.',
          'Low-friction developer tooling boosts adoption naturally.',
        ],
        analogyOrExample:
          'Automatic hotel key expiration stops old keys from working without asking guests to remember to mail them back.',
        actionChecklist: [
          'Mandate keyless OIDC federation for new CI/CD pipelines.',
          'Track and drive down average age of long-lived static credentials.',
          'Require secret scanning across all code repositories organization-wide.',
        ],
      },
    },
    scenes: [
      {
        id: 'sec-1',
        index: 0,
        title: 'Hardcoded Secret Mistake',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Developer pastes a live API key directly into code or config.',
        nodeLabels: ['Code File', 'Hardcoded Key', 'Git Push', 'Bot Scraped'],
        statusLabel: 'Leak Risk',
        statusTone: 'critical',
        narration:
          'Hardcoding an API key inside source code exposes it to every clone, backup, and log forever—even if deleted in the very next commit.',
        perspectiveNotes: {
          beginner: 'Writing your safe code on a flyer stays readable even if you toss future copies.',
          technical: 'Git history and container layer caches retain removed files permanently.',
          redteam: 'Legacy commits and JS bundles remain top secret-leak sources.',
          blueteam: 'Automated bots probe newly exposed public tokens within seconds.',
          executive: 'One busy human mistake shouldn’t risk an entire cloud account.',
        },
      },
      {
        id: 'sec-2',
        index: 1,
        title: 'Push Protection Catches It',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Pre-commit and repository scanners block the secret pre-merge.',
        nodeLabels: ['Git Commit', 'Secret Scan', 'Pattern Match', 'Push Blocked'],
        statusLabel: 'Caught Early',
        statusTone: 'warning',
        narration:
          'Automated pre-commit hooks and push protection spot recognized key patterns immediately, halting the upload before it ever enters history.',
        perspectiveNotes: {
          beginner: 'A helpful spell-checker catches a private code before you hit send.',
          technical: 'Combine regex signature checks with entropy scoring in CI.',
          redteam: 'Test scanners periodically with harmless fake test-prefix strings.',
          blueteam: 'Notify owners promptly so leaked keys rotate even if blocked late.',
          executive: 'Prevents human mistakes cleanly without slowing normal work.',
        },
      },
      {
        id: 'sec-3',
        index: 2,
        title: 'Vault & Keyless Injection',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'App fetches secrets at runtime via workload identity with audit logs.',
        nodeLabels: ['Workload ID', 'Vault RBAC', 'Runtime Env', 'Audit Entry'],
        statusLabel: 'Injected Safe',
        statusTone: 'nominal',
        narration:
          'Applications authenticate via short-lived workload identity to a central vault, receiving secrets straight in memory without touching source code.',
        perspectiveNotes: {
          beginner: 'Apps ask the locked desk for today’s temporary key right when needed.',
          technical: 'Prefer OIDC federation to eliminate static bootstrap secrets.',
          redteam: 'Verify vault policies restrict secrets strictly per environment.',
          blueteam: 'Every secret fetch records caller, timestamp, and resource.',
          executive: 'Clean separation between dev, staging, and production secrets.',
        },
      },
      {
        id: 'sec-4',
        index: 3,
        title: 'Zero-Downtime Key Rotation',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'New key activates alongside old key, drains traffic, then retires old.',
        nodeLabels: ['Mint Key v2', 'Overlap Window', 'Clients Switch', 'Revoke v1'],
        statusLabel: 'Rotating Clean',
        statusTone: 'warning',
        narration:
          'Dual-key overlap windows let automated rotation replace credentials smoothly—revoking old keys with zero dropped customer requests.',
        perspectiveNotes: {
          beginner: 'Swap the lock smoothly after handing out new spare keys.',
          technical: 'Automated TTL expiration removes human calendar tracking.',
          redteam: 'Confirm retired key v1 truly returns 401 right after cutoff.',
          blueteam: 'Emergency rotation playbooks execute in minutes during leaks.',
          executive: 'Limits blast radius dramatically on any accidental exposure.',
        },
      },
      {
        id: 'sec-5',
        index: 4,
        title: 'Dynamic Short-Lived Future',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Short-lived credentials expire automatically keeping repos spotless.',
        nodeLabels: ['Clean Repo', 'Short TTL', 'Vault Audited', 'Protected'],
        statusLabel: 'Secrets Safe',
        statusTone: 'protected',
        narration:
          'With spotless repositories, push protection, and short-lived dynamic secrets, stolen static keys cease being an easy entry point.',
        perspectiveNotes: {
          beginner: 'Keys expire before anyone can misuse them.',
          technical: 'Keep server secrets strictly off client bundles and structured logs.',
          redteam: 'Subsequent code reviews find zero live secrets in history.',
          blueteam: 'Continuous vault audit telemetry spots odd reads fast.',
          executive: 'Durable protection scaling effortlessly across growing teams.',
        },
      },
    ],
    codeComparison: {
      title: 'Credential Handling: Hardcoded vs. Vault / Runtime Environment',
      language: 'ts',
      vulnerableLabel: 'Risky Hardcoded Key in Code',
      vulnerableSnippet: `// Unsafe: committed permanently in Git history
const apiKey = "sk-live-example-do-not-hardcode-12345";`,
      secureLabel: 'Safe Server-Only Runtime Injection',
      secureSnippet: `// Safe: injected at runtime from KMS/Vault, never exposed client-side
const apiKey = process.env.SERVICE_API_KEY;
if (!apiKey) throw new Error('Missing server credential configuration');`,
      explanation:
        'Loading server secrets exclusively from runtime vault injection keeps credentials out of source control and client bundles while enabling rapid rotation.',
    },
    quiz: [
      {
        question: 'If an API key is committed to Git and then deleted in the next commit, is it safe?',
        options: [
          'Yes, Git erases old commits automatically',
          'No; the key remains readable inside Git history and must be revoked and rotated immediately',
          'Yes, if you rename the file',
          'Only on weekends',
        ],
        correctIndex: 1,
        rationale:
          'Source control retains historical snapshots, so any pushed credential must be treated as exposed and rotated promptly.',
      },
      {
        question: 'What is the main advantage of dynamic short-lived credentials over static API keys?',
        options: [
          'They require no authentication at all',
          'They expire automatically after a brief window, shrinking exposure if leaked',
          'They are safe to embed in public JavaScript',
          'They bypass HTTPS encryption',
        ],
        correctIndex: 1,
        rationale:
          'Short TTLs drastically limit usable lifespan and remove manual tracking of aging permanent secrets.',
      },
    ],
  },
  {
    id: 'api-rate-limiting-abuse',
    roleId: 'cloud-appsec',
    order: 6,
    title: 'API Rate Limiting & Abuse Protection',
    subtitle:
      'Protect logins, search routes, and costly endpoints from brute force, scraping, and exhaustion using tiered sliding windows.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 01s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Test rate limits gently inside approved staging environments using explicit request ceilings so production availability is never harmed.',
    keyTerms: [
      {
        term: 'Token Bucket',
        definition:
          'Rate-limiting algorithm allowing short healthy bursts while capping sustained request rates steadily over time.',
      },
      {
        term: 'Credential Stuffing',
        definition:
          'Automated login attempts replaying leaked username/password pairs from unrelated breaches at high speed.',
      },
      {
        term: 'HTTP 429',
        definition:
          'Standard "Too Many Requests" response status paired with a `Retry-After` header signaling polite backoff.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A polite velvet rope keeping the line moving fairly for everyone',
        explanation:
          'If one person hits the elevator button 500 times a second, nobody rides smoothly. Rate limiting sets fair speed limits per user or address: real shoppers never notice it, while automated password-guessing bots or scrapers get politely paused with a "slow down" sign.',
        keyPoints: [
          'Login, signup, password-reset, and export routes need tighter limits than static pages.',
          'Return HTTP 429 with clear wait guidance so honest apps retry politely.',
          'Layer rate limits with MFA so slow distributed guessing still fails.',
        ],
        analogyOrExample:
          'ATM machines pause a card after several wrong PIN guesses—real owners remember or call support while bots stall.',
        actionChecklist: [
          'Put strict limits on auth, OTP/SMS, search, and AI/export endpoints.',
          'Key limits by both IP and authenticated account ID (not IP alone).',
          'Return clean `429 Too Many Requests` with `Retry-After` headers.',
        ],
      },
      technical: {
        headline: 'Distributed Redis sliding windows, IP+account keys, and body bounds',
        explanation:
          'Local in-memory counters fail behind horizontally scaled load balancers. Use shared atomic stores (Redis/edge gateway) implementing token-bucket or sliding-window counters keyed by composite attributes (`user_id`, `ip`, `route_tier`). Avoid trusting spoofable `X-Forwarded-For` headers unless stripped and rewritten by your trusted reverse proxy.',
        keyPoints: [
          'Enforce request body size limits and strict timeouts alongside rate caps.',
          'Guard SMS/email/OTP endpoints heavily to stop costly toll-fraud pumping.',
          'Use progressive backoff/CAPTCHA challenges instead of permanent self-DoS lockouts.',
        ],
        analogyOrExample:
          'Keying strictly by `X-Forwarded-For` lets clients spoof headers unless the edge proxy appends the real socket IP securely.',
        actionChecklist: [
          'Use distributed edge/Redis stores so limits hold uniformly across replicas.',
          'Parse client IP only from trusted proxy hops.',
          'Bound pagination limits (`limit <= 100`) and query complexity on APIs.',
        ],
      },
      redteam: {
        headline: 'Testing bypasses like header spoofing, case shifts, and race bursts',
        explanation:
          'Authorized assessments check whether rate limits can be bypassed via trailing slashes, spoofed forwarding headers, GraphQL query batching, or parallel requests racing non-atomic counters—all while staying gently under agreed load ceilings.',
        keyPoints: [
          'Check OTP verification routes carefully—even 4-digit codes fall fast without strict caps.',
          'Verify distributed consistency across multiple API replicas.',
          'Test password-reset email endpoints for flooding abuse.',
        ],
        analogyOrExample:
          'Checking whether 50 batched GraphQL aliases dodge a single HTTP request counter uncovers subtle cost-abuse gaps.',
        actionChecklist: [
          'Confirm exact max-request ceilings before sending burst checks.',
          'Inspect both HTTP route caps and payload/batch complexity limits.',
          'Report bypasses with atomic sliding-window or cost-based remedies.',
        ],
      },
      blueteam: {
        headline: 'Spotting stuffing campaigns, cost spikes, and healthy false-positive balance',
        explanation:
          'Monitor `429` rates grouped by route, ASN, and account. Sharp spikes on `/login` reveal credential-stuffing waves while spikes on shared office NAT IPs flag overly aggressive global IP thresholds that need account-based refinement.',
        keyPoints: [
          'Alert when `429` ratio spikes sharply on authentication or expensive compute endpoints.',
          'Whitelist verified partner integrations cleanly via API-key tiers.',
          'Avoid account-lockout policies that attackers can weaponize to lock real customers out.',
        ],
        analogyOrExample:
          'Combining per-IP throttling with per-account progressive delay protects customers on shared office Wi-Fi.',
        actionChecklist: [
          'Dashboard top `429` offenders daily across auth and export endpoints.',
          'Tie cloud billing budget alerts to high-cost API/LLM/SMS routes.',
          'Review edge WAF bot rules alongside application-tier limits.',
        ],
      },
      executive: {
        headline: 'Preventing surprise cloud bills, fraud losses, and account takeovers',
        explanation:
          'Unbounded APIs invite three painful outcomes: automated account takeovers, scraped proprietary catalogs, and runaway SMS/cloud bills overnight. Thoughtful rate limits protect both customer accounts and operating margins quietly.',
        keyPoints: [
          'SMS OTP pumping can burn thousands of dollars in hours without per-region caps.',
          'Smart throttling protects loyal shoppers during peak sales events.',
          'Pair budget alerts directly with technical rate limits on expensive APIs.',
        ],
        analogyOrExample:
          'Setting a fair daily spending cap on a company card catches runaway charges immediately.',
        actionChecklist: [
          'Confirm strict limits exist on SMS/OTP, login, and paid API routes.',
          'Require hard cloud/vendor budget alerts notifying on-call owners automatically.',
          'Align fair-use tiers transparently inside partner API agreements.',
        ],
      },
    },
    scenes: [
      {
        id: 'rl-1',
        index: 0,
        title: 'Healthy Traffic Baseline',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Normal customer browsing fits comfortably inside fair request tiers.',
        nodeLabels: ['Customer', 'API Gateway', 'Token Bucket', '200 OK'],
        statusLabel: 'Normal Rate',
        statusTone: 'nominal',
        narration:
          'Everyday users generate gentle, predictable bursts of requests that glide right through fair token-bucket limits without delay.',
        perspectiveNotes: {
          beginner: 'Real shoppers walk right through the doorway without waiting.',
          technical: 'Token bucket allows small healthy bursts while bounding sustained rate.',
          redteam: 'Establish normal latency and response headers first.',
          blueteam: 'Differentiate shared NAT offices from abusive bots carefully.',
          executive: 'Good limits stay completely invisible to loyal buyers.',
        },
      },
      {
        id: 'rl-2',
        index: 1,
        title: 'Automated Burst Arrives',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Bot sends rapid password guesses or scrapes sequential pages.',
        nodeLabels: ['Bot Burst', 'Edge Gateway', 'Quota Drained', 'High Cost'],
        statusLabel: 'Abuse Spike',
        statusTone: 'critical',
        narration:
          'Automated scripts hammer login, OTP, or costly search routes hundreds of times per second—driving account takeover risk and surprise bills.',
        perspectiveNotes: {
          beginner: 'One caller pressing the button nonstop crowds everyone else out.',
          technical: 'Without distributed limits, load-balanced replicas miss aggregate totals.',
          redteam: 'Probe safely within agreed ceilings for header-spoof or batch bypasses.',
          blueteam: 'Log spike origin, ASN, and targeted endpoint cleanly.',
          executive: 'Protects revenue margins from runaway SMS or compute billing.',
        },
      },
      {
        id: 'rl-3',
        index: 2,
        title: 'Atomic Counter Check',
        durationSec: 12,
        diagramStage: 2,
        visualCaption: 'Shared edge/Redis store tracks composite `ip + account + route` keys.',
        nodeLabels: ['Trusted IP', 'Account Key', 'Redis Window', 'Over Limit'],
        statusLabel: 'Limit Crossed',
        statusTone: 'warning',
        narration:
          'A shared sliding-window store counts requests consistently across all servers using trusted proxy IPs combined with authenticated account keys.',
        perspectiveNotes: {
          beginner: 'Every door checks the same shared tally sheet.',
          technical: 'Strip spoofed `X-Forwarded-For` values outside trusted proxy hops.',
          redteam: 'Verify parallel burst requests cannot slip past non-atomic checks.',
          blueteam: 'Tune auth tiers tighter than read-only static routes.',
          executive: 'Consistent controls across autoscaling cloud fleets.',
        },
      },
      {
        id: 'rl-4',
        index: 3,
        title: 'HTTP 429 & Polite Backoff',
        durationSec: 12,
        diagramStage: 3,
        visualCaption: 'Excess calls return 429 with `Retry-After` keeping origin healthy.',
        nodeLabels: ['Excess Call', 'HTTP 429', 'Retry-After', 'Origin Safe'],
        statusLabel: 'Throttled',
        statusTone: 'warning',
        narration:
          'Excess traffic gets turned away cheaply at the edge with HTTP 429 and a `Retry-After` header—saving database and compute capacity for real users.',
        perspectiveNotes: {
          beginner: 'A polite "Please wait 30 seconds" sign keeps the line calm.',
          technical: 'Avoid destructive permanent account locks attackers can abuse.',
          redteam: 'Confirm excessive OTP guesses hit firm ceilings cleanly.',
          blueteam: 'Watch 429 telemetry to detect credential-stuffing waves early.',
          executive: 'Preserves smooth checkout performance during peak surges.',
        },
      },
      {
        id: 'rl-5',
        index: 4,
        title: 'Layered Bot Resilience',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Tiered caps, MFA, pagination bounds, and billing alerts work together.',
        nodeLabels: ['Tiered Caps', 'MFA Layer', 'Cost Alerts', 'Protected'],
        statusLabel: 'Protected',
        statusTone: 'protected',
        narration:
          'Pairing tiered API limits with MFA, strict pagination bounds, and automatic cost alerts protects both customer logins and budgets.',
        perspectiveNotes: {
          beginner: 'Fair speed limits plus smart locks keep everyone safe.',
          technical: 'Apply cost-based weighting on heavy GraphQL or export queries.',
          redteam: 'Retests confirm clean enforcement across all route variants.',
          blueteam: 'Automated alerts notify on-call if unusual waves grow.',
          executive: 'Predictable platform costs and resilient user accounts.',
        },
      },
    ],
    codeComparison: {
      title: 'Rate-Limit Keying: Spoofable IP vs. Trusted Composite Window',
      language: 'ts',
      vulnerableLabel: 'Weak Per-Instance / Spoofable Limit',
      vulnerableSnippet: `// Unsafe: trusts raw header and stores counters only in local RAM
const clientIp = req.headers.get('x-forwarded-for') ?? 'unknown';
localMap.set(clientIp, (localMap.get(clientIp) ?? 0) + 1);`,
      secureLabel: 'Safe Distributed Composite Key',
      secureSnippet: `// Safe: atomic shared store using trusted proxy IP + account + route
const key = \`rl:login:\${trustedIp}:\${normalizedEmailHash}\`;
const allowed = await redisSlidingWindow.allow(key, { max: 5, windowSec: 60 });
if (!allowed) return new Response('Too many requests', {
  status: 429, headers: { 'Retry-After': '60' }
});`,
      explanation:
        'Using an atomic shared store with trusted proxy IP extraction prevents header spoofing and replica drift while keeping polite `429` feedback.',
    },
    quiz: [
      {
        question: 'Which HTTP status code properly indicates that a client has exceeded its rate limit?',
        options: ['200 OK', '302 Found', '429 Too Many Requests', '500 Internal Server Error'],
        correctIndex: 2,
        rationale:
          'HTTP 429 tells clients they are throttled and pairs cleanly with a `Retry-After` header indicating when to resume.',
      },
      {
        question: 'Why do in-memory per-server counters fail to enforce strict limits in scaled cloud apps?',
        options: [
          'HTTPS disables RAM counting',
          'Traffic spreads across multiple replicas, so each server tracks only a fraction of the real total',
          'Browsers reset RAM counters automatically',
          'Only SQL databases support rate limits',
        ],
        correctIndex: 1,
        rationale:
          'Distributed stores (like Redis or edge gateway counters) keep totals accurate uniformly across every running server replica.',
      },
    ],
  },
];
