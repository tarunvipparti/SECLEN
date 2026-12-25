import { SecurityTopic } from './types';

export const OFFENSE_CLOUD_TOPICS: SecurityTopic[] = [
  // ===================== PENETRATION TESTER =====================
  {
    id: 'sql-injection-defense',
    roleId: 'penetration-tester',
    order: 1,
    title: 'SQL Injection & Parameterized Defense',
    subtitle:
      'See how untrusted input blurs the line between code and data inside database queries—and how parameterization permanently separates them.',
    difficulty: 'Foundational',
    durationLabel: '1 min 06s video · 5 lenses',
    diagramType: 'query-ast',
    ethicsNote:
      'Only test input handling against applications you own or hold written authorization to assess inside an approved scope. Never extract, modify, or delete real user records.',
    keyTerms: [
      {
        term: 'SQL Injection (SQLi)',
        definition:
          'Flaw occurring when untrusted user input is concatenated directly into a database command, altering the intended query logic.',
      },
      {
        term: 'Parameterized Query',
        definition:
          'Prepared statement that sends SQL structure and user data values separately so the database never executes input as commands.',
      },
      {
        term: 'Least-Privilege DB Role',
        definition:
          'Restricting an application’s database account to only the specific tables and actions it genuinely needs.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'When a blank form lets someone rewrite the instructions around it',
        explanation:
          'Imagine filling out a library request slip that reads: "Find books written by [your name]." If a visitor writes extra instructions inside the name box—and the librarian reads everything aloud as one command—the system accidentally obeys the visitor’s words instead of just searching for a name. Parameterized queries put user input inside a sealed envelope so it can only ever be treated as plain text.',
        keyPoints: [
          'Databases crash or leak secrets when they confuse user data with instructions.',
          'Cleaning quotes manually is fragile; separating data from code solves the root cause.',
          'Every modern language and ORM supports safe parameterized queries natively.',
        ],
        analogyOrExample:
          'Writing a note on a check memo line should never let you alter the dollar amount printed on the check itself.',
        actionChecklist: [
          'Never build SQL queries by gluing user strings together with `+` or template literals.',
          'Use prepared statements or trusted ORM query builders everywhere.',
          'Return generic error messages so database internals stay hidden.',
        ],
      },
      technical: {
        headline: 'AST boundary collapse vs. bound prepared statement compilation',
        explanation:
          'When user input is concatenated into SQL text prior to parsing, attacker-supplied quotes, comments, or operators alter the database engine’s Abstract Syntax Tree (AST). Prepared statements compile the query AST first with typed placeholders (`$1`, `?`), then bind raw user bytes strictly as scalar parameter values in a separate protocol step—making syntax escape impossible regardless of encoding.',
        keyPoints: [
          'String concatenation merges untrusted bytes into the parser’s grammar phase.',
          'Bound parameters keep the AST immutable across all input characters and charsets.',
          'Dynamic identifiers (table names, `ORDER BY` columns) still require strict allowlisting.',
        ],
        analogyOrExample:
          'Even if a bound value contains quotes or SQL keywords, the engine simply searches for a literal string matching those exact characters.',
        actionChecklist: [
          'Replace interpolated queries with bound parameters (`$1`, `?`) or ORM APIs.',
          'Enforce strict static allowlists for dynamic sort columns and directions.',
          'Grant web app DB accounts only minimal SELECT/INSERT/UPDATE permissions.',
        ],
      },
      redteam: {
        headline: 'Safely confirming parser flaws without touching real data',
        explanation:
          'During authorized web assessments, ethical testers probe inputs safely—checking whether syntax anomalies trigger distinct database error messages, altered counts, or controlled boolean differences—to prove input reaches the SQL parser unescaped. Once confirmed on a harmless test query, testing stops immediately and documents exact remediation.',
        keyPoints: [
          'Use non-destructive proof-of-concept checks; never dump sensitive customer tables.',
          'Watch indirect sinks too: search filters, sort parameters, HTTP headers, and background jobs.',
          'Verify whether an ORM raw escape hatch bypassed otherwise safe defaults.',
        ],
        analogyOrExample:
          'Confirming a benign logical condition change on a staging search box proves the flaw cleanly without altering a single row.',
        actionChecklist: [
          'Restrict testing strictly to approved staging or scoped endpoints.',
          'Avoid destructive keywords (`DROP`, `DELETE`, `UPDATE`) during validation.',
          'Include a exact parameterized patch example inside the assessment report.',
        ],
      },
      blueteam: {
        headline: 'Static analysis, WAF defense-in-depth, and database anomaly alerts',
        explanation:
          'Defenders treat WAF rules as a temporary seat belt while fixing root code via SAST/DAST and code review. On the database tier, suppress verbose stack traces from reaching browsers, alert on unexpected query shapes or sudden full-table reads, and lock down DB accounts so even a single flaw cannot reach unrelated schemas.',
        keyPoints: [
          'Block raw SQL concatenation patterns automatically inside CI code-scanning checks.',
          'WAF signatures help block automated noise but never replace parameterized code.',
          'Alert on sudden large SELECT exports or privileged metadata table queries.',
        ],
        analogyOrExample:
          'Catching a single unsafe `.raw()` query during pull-request review takes seconds compared to responding to a leaked customer database.',
        actionChecklist: [
          'Enable SAST rules flagging string-interpolated database calls in CI.',
          'Configure generic HTTP 500 responses instead of leaking raw SQL syntax errors.',
          'Audit application database accounts quarterly to revoke unnecessary admin rights.',
        ],
      },
      executive: {
        headline: 'Eliminating a classic, high-impact breach class systematically',
        explanation:
          'Despite being well understood for over two decades, SQL injection remains devastating because a single unreviewed query can expose an entire customer database. Rather than relying solely on perimeter filters, funding developer training, safe frameworks, and automated code scanning removes the flaw class at its source.',
        keyPoints: [
          'One parameterized coding standard removes most injection risk across an entire org.',
          'Potential impact includes mass data theft, regulatory fines, and breach disclosures.',
          'Automated code scanning verifies new features stay clean before launch.',
        ],
        analogyOrExample:
          'Installing safety wiring behind every wall is far more dependable than hoping a guard catches every spark outside.',
        actionChecklist: [
          'Mandate parameterized queries inside engineering coding standards.',
          'Prioritize remediation of injection findings on internet-facing customer apps.',
          'Track mean time to fix critical SAST/pen-test findings across teams.',
        ],
      },
    },
    scenes: [
      {
        id: 'sqli-1',
        index: 0,
        title: 'Normal User Search Input',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Application receives a search term intended as plain text data.',
        nodeLabels: ['User Input', 'App Route', 'SQL Parser', 'Users Table'],
        statusLabel: 'Nominal Query',
        statusTone: 'nominal',
        narration:
          'When a customer enters an ordinary username or search term, the app intends to pass that text strictly as a value for the database to look up.',
        perspectiveNotes: {
          beginner: 'You write a normal name on the library slip and get one matching card back.',
          technical: 'Expected input populates a single string literal leaf inside the AST.',
          redteam: 'Establish baseline response status, row count, and timing first.',
          blueteam: 'Normal queries stay small, fast, and scoped to expected fields.',
          executive: 'Simple lookup paths power nearly every customer portal and dashboard.',
        },
      },
      {
        id: 'sqli-2',
        index: 1,
        title: 'Unsafe String Concatenation',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Special characters escape the value slot and rewrite the SQL structure.',
        nodeLabels: ['Untrusted Input', 'String Concat', 'AST Altered', 'Data Leak Risk'],
        statusLabel: 'Code/Data Blur',
        statusTone: 'critical',
        narration:
          'If the code glues raw input directly into the SQL string, punctuation marks can break out of the value slot and alter the query’s logical structure.',
        perspectiveNotes: {
          beginner: 'Writing extra directions inside the blank name box tricks the librarian.',
          technical: 'Unescaped characters modify the parser AST prior to execution planning.',
          redteam: 'Non-destructive test markers confirm input reaches the parser unescaped.',
          blueteam: 'Watch WAF and app logs for syntax errors or abnormal query patterns.',
          executive: 'A single unreviewed concatenation can expose an entire customer table.',
        },
      },
      {
        id: 'sqli-3',
        index: 2,
        title: 'Missing Guardrails Amplify Impact',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Verbose error leaks and over-privileged DB roles widen the blast radius.',
        nodeLabels: ['DB Error', 'Over-Priv Role', 'Cross-Table', 'Exposed'],
        statusLabel: 'High Exposure',
        statusTone: 'critical',
        narration:
          'Verbose database error messages reveal internal structure, while an overly powerful database account lets one query read far beyond the intended table.',
        perspectiveNotes: {
          beginner: 'Giving every clerk the master safe key turns one mistake into a huge leak.',
          technical: 'Running web apps as superuser/admin roles enables wide schema access.',
          redteam: 'Document privilege scope cleanly without reading real customer records.',
          blueteam: 'Suppress raw SQL errors and alert on unexpected full-table read spikes.',
          executive: 'Least-privilege DB accounts limit damage even if a bug slips through.',
        },
      },
      {
        id: 'sqli-4',
        index: 3,
        title: 'Parameterized Query Fix',
        durationSec: 14,
        diagramStage: 3,
        visualCaption: 'SQL template compiles first; user bytes bind separately as pure data.',
        nodeLabels: ['SQL Template', 'AST Locked', 'Bound Param', 'Safe Lookup'],
        statusLabel: 'Input Isolated',
        statusTone: 'warning',
        narration:
          'Switching to a parameterized query compiles the SQL blueprint first, then drops user input into a locked placeholder where it can only be read as data.',
        perspectiveNotes: {
          beginner: 'User text goes inside a sealed envelope that can never be read as instructions.',
          technical: 'Bound parameters transmit separately over the wire protocol from AST parsing.',
          redteam: 'Retest confirms special characters now behave strictly as literal strings.',
          blueteam: 'Enforce safe ORM and prepared-statement rules via automated CI scanning.',
          executive: 'One standard engineering pattern permanently closes this flaw class.',
        },
      },
      {
        id: 'sqli-5',
        index: 4,
        title: 'Defense-in-Depth Verified',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Prepared queries, least-privilege DB role, and clean errors work together.',
        nodeLabels: ['Bound Query', 'Scoped Role', 'Masked Errors', 'Protected'],
        statusLabel: 'Remediated',
        statusTone: 'protected',
        narration:
          'Paired with a scoped database role and masked error handling, parameterized queries keep your database locked tight against injection attempts.',
        perspectiveNotes: {
          beginner: 'Sealed envelopes, limited keys, and calm privacy keep records safe.',
          technical: 'Allowlist dynamic sort identifiers too, since placeholders only bind values.',
          redteam: 'Re-validation confirms zero altered query behavior across edge cases.',
          blueteam: 'Keep automated regressions and query telemetry running continuously.',
          executive: 'Sustainable engineering hygiene prevents repeat breach headlines.',
        },
      },
    ],
    codeComparison: {
      title: 'Database Lookup: Unsafe String Interpolation vs. Parameterized Query',
      language: 'ts',
      vulnerableLabel: 'Vulnerable (Input Concatenated Into Command)',
      vulnerableSnippet: `// Unsafe: user input can alter SQL syntax
const query = "SELECT id, name FROM users WHERE email = '" + email + "'";
const rows = await db.query(query);`,
      secureLabel: 'Secure (Parameterized Prepared Statement)',
      secureSnippet: `// Safe: query structure and input value travel separately
const query = 'SELECT id, name FROM users WHERE email = $1';
const rows = await db.query(query, [email]);`,
      explanation:
        'Using `$1` binds `email` strictly as a data parameter after the database parses the query structure, eliminating syntax injection regardless of input characters.',
    },
    quiz: [
      {
        question: 'Why are parameterized queries more reliable than manually stripping quotes from input?',
        options: [
          'They compress database storage automatically',
          'They keep SQL structure and user data strictly separated so input is never parsed as code',
          'They remove the need for HTTPS encryption',
          'They block all incoming HTTP POST requests',
        ],
        correctIndex: 1,
        rationale:
          'Manual blocklists miss edge encodings and alternate syntax; prepared statements structurally prevent user values from modifying the query AST.',
      },
      {
        question: 'Which part of a SQL query usually still requires a strict static allowlist instead of a parameter placeholder?',
        options: [
          'A user’s email lookup value',
          'A numeric order ID',
          'Dynamic column or table identifiers (such as ORDER BY sort fields)',
          'A comment note string',
        ],
        correctIndex: 2,
        rationale:
          'SQL placeholders bind literal values, not schema identifiers; dynamic sort columns or directions must match an explicit server-side allowlist.',
      },
    ],
  },

  {
    id: 'xss-csp-defense',
    roleId: 'penetration-tester',
    order: 2,
    title: 'Cross-Site Scripting (XSS) & Content Security Policy',
    subtitle:
      'Prevent untrusted text from running as browser JavaScript using contextual output encoding and strict CSP rules.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'query-ast',
    ethicsNote:
      'Validate script-handling flaws strictly with harmless proof-of-concept markers (such as non-destructive console output) on authorized targets—never exfiltrate cookies or disrupt users.',
    keyTerms: [
      {
        term: 'Stored vs. Reflected XSS',
        definition:
          'Stored XSS saves malicious markup inside a database to hit future viewers; reflected XSS bounces it directly through a single request/response.',
      },
      {
        term: 'Context-Aware Encoding',
        definition:
          'Escaping characters specifically for the output sink—HTML body, attribute, URL, or JavaScript string—so browsers render plain text.',
      },
      {
        term: 'Content Security Policy (CSP)',
        definition:
          'HTTP response header telling browsers which script sources are permitted to execute, blocking injected inline scripts.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Stopping a bulletin-board note from hijacking the browser',
        explanation:
          'Web browsers can’t tell the difference between a developer’s script and a visitor’s script unless the website clearly separates them. If a comment box displays raw HTML tags, a harmful message can secretly run instructions inside every reader’s browser. Escaping output turns those tags into harmless visible text.',
        keyPoints: [
          'XSS targets the visitors reading a site—not the web server’s hard drive.',
          'Auto-escaping templates make text display literally instead of running as code.',
          'A Content Security Policy acts as a second safety net if escaping ever slips.',
        ],
        analogyOrExample:
          'Printing a sticky note that reads "Fire Drill" lets everyone read the words; letting it trigger the real building speaker would cause chaos.',
        actionChecklist: [
          'Rely on auto-escaping UI frameworks instead of injecting raw HTML strings.',
          'Sanitize genuinely required rich text with a battle-tested library like DOMPurify.',
          'Protect sensitive session cookies with `HttpOnly` so JavaScript cannot read them.',
        ],
      },
      technical: {
        headline: 'Output sink escaping, DOM-based flaws, and nonce-based CSP',
        explanation:
          'Modern frameworks like React escape text nodes by default, but XSS reappears through dangerous sinks (`dangerouslySetInnerHTML`, `innerHTML`, unvalidated `href="javascript:..."`, or raw template concatenation). Defense combines context-aware encoding, URL scheme validation (`https:`/`http:` only), `HttpOnly` cookies, and strict nonce-based CSP (`script-src \'nonce-...\' \'strict-dynamic\'`).',
        keyPoints: [
          'DOM-based XSS occurs purely client-side when reading `location.search` into unsafe sinks.',
          'URL sinks require protocol allowlisting—HTML escaping alone does not stop `javascript:` URLs.',
          'Deploy CSP in `Report-Only` mode first to avoid breaking legitimate bundles.',
        ],
        analogyOrExample:
          'Validating `new URL(input).protocol` against `https:` stops deceptive link injection that basic `<`/`>` escaping overlooks.',
        actionChecklist: [
          'Audit every raw HTML insertion sink and enforce DOMPurify sanitization.',
          'Restrict user-supplied links strictly to `http:` and `https:` schemes.',
          'Ship a strict nonce-based CSP alongside `HttpOnly` and `SameSite` session cookies.',
        ],
      },
      redteam: {
        headline: 'Finding overlooked rendering sinks and weak CSP bypasses',
        explanation:
          'Authorized web testers trace user-controlled input from forms, query strings, APIs, and PDF exporters straight into browser rendering sinks. Evaluators also inspect existing CSP headers for overly permissive wildcards or `unsafe-inline` directives that neutralize protection.',
        keyPoints: [
          'Look beyond comment forms: profile names, file metadata, and admin support views often store input.',
          'A CSP containing `unsafe-inline` without nonces provides minimal script protection.',
          'Validate fixes with harmless non-destructive markers inside scoped environments.',
        ],
        analogyOrExample:
          'An administrator dashboard that renders raw customer ticket names lets a low-privilege user affect a high-privilege browser session.',
        actionChecklist: [
          'Use only harmless marker checks (never steal cookies or alter real sessions).',
          'Check both main pages and exported/admin secondary views for unescaped sinks.',
          'Evaluate CSP strength alongside cookie flags (`HttpOnly`, `Secure`, `SameSite`).',
        ],
      },
      blueteam: {
        headline: 'CSP violation telemetry and automated sink linting in CI',
        explanation:
          'Combine preventative lint rules (flagging unsafe DOM sinks during code review) with real-time CSP violation reports (`report-to`). Sudden spikes in blocked inline scripts act as an early warning sensor showing either a broken deploy or an active probe against a customer-facing page.',
        keyPoints: [
          'Turn on `Content-Security-Policy-Report-Only` first to inventory valid script origins.',
          'Alert on sharp spikes in blocked script-src violations per route.',
          'Set `HttpOnly` cookies universally to contain session theft even if XSS occurs.',
        ],
        analogyOrExample:
          'CSP violation logs tell defenders the exact page URL and blocked source the moment an unexpected script attempts to execute.',
        actionChecklist: [
          'Block raw HTML sink usage in pull requests unless explicitly justified and sanitized.',
          'Route CSP violation JSON payloads into your SIEM dashboard.',
          'Verify `HttpOnly` and `Secure` flags on every authentication cookie in staging.',
        ],
      },
      executive: {
        headline: 'Protecting customer accounts and brand integrity on web platforms',
        explanation:
          'When a trusted website runs injected scripts inside visitor browsers, attackers can hijack customer sessions, alter checkout screens, or harvest payment details without ever breaking into the database. Consistent frontend frameworks and browser security headers prevent costly customer trust damage.',
        keyPoints: [
          'Client-side skimming and session takeover hit brand reputation immediately.',
          'Standardized modern UI frameworks prevent most XSS by default at low cost.',
          'CSP headers provide measurable defense-in-depth verified by external audits.',
        ],
        analogyOrExample:
          'Just like tamper-proof seals protect products on a store shelf, browser policies stop unauthorized scripts from modifying what customers see.',
        actionChecklist: [
          'Standardize on auto-escaping frontend frameworks across customer portals.',
          'Require security header baselines (CSP, HSTS, Secure cookies) before launch.',
          'Prioritize remediation of stored XSS affecting administrator consoles.',
        ],
      },
    },
    scenes: [
      {
        id: 'xss-1',
        index: 0,
        title: 'User Text Enters App',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'A visitor submits profile text or a comment containing markup.',
        nodeLabels: ['User Input', 'API Store', 'Database', 'Reader Page'],
        statusLabel: 'Data Submitted',
        statusTone: 'nominal',
        narration:
          'A user submits text into a comment box, ticket form, or profile field. Stored XSS happens when unsafe markup gets saved for every future visitor.',
        perspectiveNotes: {
          beginner: 'Someone pins a tricky note onto the shared community bulletin board.',
          technical: 'Identify input entry points and trace downstream rendering sinks.',
          redteam: 'Check lower-privilege inputs that later display inside admin dashboards.',
          blueteam: 'Validate expected character lengths and content types server-side.',
          executive: 'Even ordinary support forms can become customer-facing risk paths.',
        },
      },
      {
        id: 'xss-2',
        index: 1,
        title: 'Unescaped Sink Renders Code',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Raw HTML insertion tricks the browser into running untrusted text.',
        nodeLabels: ['Raw HTML Sink', 'DOM Parse', 'Script Runs', 'Browser Context'],
        statusLabel: 'Execution Triggered',
        statusTone: 'critical',
        narration:
          'When the page inserts that stored text as raw HTML instead of plain text, the victim’s browser interprets it as trusted site code and executes it.',
        perspectiveNotes: {
          beginner: 'The browser mistakes a visitor’s note for an order from the site owner.',
          technical: 'Unsafe sinks (`innerHTML`, raw templates) bypass framework auto-escaping.',
          redteam: 'Prove execution cleanly with a harmless non-destructive marker only.',
          blueteam: 'Flag unsafe DOM sinks automatically during CI lint and SAST scans.',
          executive: 'Attackers can alter what trusted customers see on your own domain.',
        },
      },
      {
        id: 'xss-3',
        index: 2,
        title: 'Missing Cookie & Policy Guards',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Without HttpOnly cookies or CSP, injected script gains broad reach.',
        nodeLabels: ['Active Script', 'Readable Cookie', 'No CSP', 'Session Risk'],
        statusLabel: 'Blast Radius High',
        statusTone: 'critical',
        narration:
          'Without HttpOnly cookies or a Content Security Policy, an injected script can read exposed session tokens or call authenticated APIs silently.',
        perspectiveNotes: {
          beginner: 'Leaving keys sitting on the desk makes a single slip far worse.',
          technical: 'Missing HttpOnly exposes cookies to `document.cookie` access.',
          redteam: 'Document whether CSP allows `unsafe-inline` or lacks nonces.',
          blueteam: 'Audit auth cookies universally for HttpOnly, Secure, and SameSite.',
          executive: 'Layered browser defaults drastically shrink potential fallout.',
        },
      },
      {
        id: 'xss-4',
        index: 3,
        title: 'Auto-Escaping & Sanitization',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Framework encodes text literals; rich HTML passes through strict sanitizer.',
        nodeLabels: ['Plain Text', 'Context Encode', 'Allowlist', 'Safe DOM'],
        statusLabel: 'Markup Neutralized',
        statusTone: 'warning',
        narration:
          'Auto-escaping converts special brackets into harmless visible characters. When rich formatting is truly needed, a strict allowlist sanitizer strips executable tags.',
        perspectiveNotes: {
          beginner: 'The note shows up literally as text—never as active instructions.',
          technical: 'Use safe text bindings and DOMPurify; allowlist `https:`/`http:` URL schemes.',
          redteam: 'Verify edge cases like `javascript:` URLs and SVG uploads are neutralized.',
          blueteam: 'Maintain centralized, approved sanitization helpers across repos.',
          executive: 'Modern safe-by-default frameworks prevent bugs automatically.',
        },
      },
      {
        id: 'xss-5',
        index: 4,
        title: 'Strict Nonce CSP Active',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Browser executes only scripts carrying the server’s fresh per-request nonce.',
        nodeLabels: ['Nonce Header', 'Trusted Script', 'Injected Blocked', 'Protected'],
        statusLabel: 'Protected',
        statusTone: 'protected',
        narration:
          'A strict nonce-based Content Security Policy gives browsers a second lock: only legitimate scripts carrying this page’s fresh nonce are allowed to run.',
        perspectiveNotes: {
          beginner: 'Only scripts carrying today’s verified stamp get permission to run.',
          technical: 'Combine `script-src \'nonce-...\' \'strict-dynamic\'` with `report-to` alerts.',
          redteam: 'Confirm unauthorized inline scripts fail immediately under the policy.',
          blueteam: 'Monitor CSP violation reports to catch probing or regressions fast.',
          executive: 'Customers browse securely with defense-in-depth verified continuously.',
        },
      },
    ],
    codeComparison: {
      title: 'DOM Rendering: Unsafe Raw HTML vs. Safe Escaped Text & CSP',
      language: 'tsx',
      vulnerableLabel: 'Vulnerable (Raw HTML Injection Sink)',
      vulnerableSnippet: `// Unsafe: executes embedded scripts or event handlers
<div dangerouslySetInnerHTML={{ __html: userComment }} />`,
      secureLabel: 'Secure (Auto-Escaped Text + Strict CSP Header)',
      secureSnippet: `// Safe: React escapes untrusted text as literal characters
<p className="whitespace-pre-wrap">{userComment}</p>

// Response header backup layer:
// Content-Security-Policy: default-src 'self'; script-src 'nonce-<random>'`,
      explanation:
        'Rendering untrusted strings inside standard JSX text nodes neutralizes HTML/script injection automatically, while a nonce-based CSP backs it up at the browser level.',
    },
    quiz: [
      {
        question: 'What protection does setting the HttpOnly flag on a session cookie provide?',
        options: [
          'It encrypts the entire webpage visually',
          'It prevents client-side JavaScript from reading the cookie via document.cookie',
          'It blocks all CSS stylesheets from loading',
          'It eliminates the need for server-side authentication',
        ],
        correctIndex: 1,
        rationale:
          'HttpOnly cookies are sent automatically by the browser on matching requests but remain invisible to client-side scripts, limiting XSS cookie theft.',
      },
      {
        question: 'Why does plain HTML escaping alone not stop a malicious href URL?',
        options: [
          'Browsers ignore href attributes completely',
          'A URL using the javascript: scheme needs explicit protocol allowlisting (e.g., https: or http:)',
          'HTML escaping only works on images',
          'Cookies automatically disable URL validation',
        ],
        correctIndex: 1,
        rationale:
          'Without validating the URL scheme, `href="javascript:..."` passes HTML tag escaping yet still triggers script execution on click.',
      },
    ],
  },

  {
    id: 'linux-privesc-sudo-suid',
    roleId: 'penetration-tester',
    order: 3,
    title: 'Privilege Escalation via Misconfigured Sudo & SUID',
    subtitle:
      'Learn how excessive local execution rights elevate ordinary accounts to root—and how least privilege closes those paths.',
    difficulty: 'Advanced',
    durationLabel: '1 min 06s video · 5 lenses',
    diagramType: 'defense-layers',
    ethicsNote:
      'Practice local privilege escalation concepts exclusively inside dedicated training VMs or systems covered by explicit written testing authorization.',
    keyTerms: [
      {
        term: 'Principle of Least Privilege',
        definition:
          'Granting users and processes only the narrowest permissions required to complete their legitimate job.',
      },
      {
        term: 'SUID Bit',
        definition:
          'Linux permission flag causing an executable file to run with the privileges of the file owner (often root) rather than the caller.',
      },
      {
        term: 'Sudoers Policy',
        definition:
          'Configuration file defining exactly which accounts may run specific privileged commands via `sudo`.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Handing a janitor a helper tool that accidentally unlocks the master safe',
        explanation:
          'Imagine allowing an intern to use an office copy machine that happens to run with the manager’s master badge—and also lets anyone open a back door inside the machine’s menu. In Linux, letting a normal user run broad helper programs as administrator (root) often creates unintended escape hatches to full control.',
        keyPoints: [
          'Small convenience shortcuts in admin rules create huge security leaps.',
          'Users should only get exact commands—never blanket wildcards.',
          'Regular permission audits remove forgotten legacy admin rules.',
        ],
        analogyOrExample:
          'Allowing someone to edit "any config file inside the system" with administrator rights lets them edit the very list of who the administrators are.',
        actionChecklist: [
          'Never grant broad `ALL` or wildcard `sudo` permissions for convenience.',
          'Audit custom SUID binaries across servers periodically.',
          'Require passwords and MFA for privileged administrative elevation.',
        ],
      },
      technical: {
        headline: 'Command-execution escapes, PATH hijacking, and unnecessary SUID bits',
        explanation:
          'When `sudoers` allows a standard user to run interactive tools (editors, pagers, interpreters, archivers) as root, built-in shell escapes or flag options execute arbitrary commands with EUID 0. Similarly, writable binaries or custom SUID executables referencing relative commands without absolute paths invite `PATH` hijacking and unintended privilege inheritance.',
        keyPoints: [
          'Review `/etc/sudoers` entries referencing wildcards (`*`) or interpreters.',
          'Strip SUID/SGID bits from unnecessary binaries; prefer narrow POSIX capabilities.',
          'Restrict writable scripts executed by cron jobs running under root.',
        ],
        analogyOrExample:
          'Granting `sudo` access to a service-specific wrapper with fixed arguments is far safer than allowing `sudo` on a general-purpose scripting runtime.',
        actionChecklist: [
          'Replace blanket `sudo` rules with tightly pinned absolute binary paths and flags.',
          'Use minimal Linux capabilities (e.g., `CAP_NET_BIND_SERVICE`) instead of full SUID root.',
          'Mount untrusted user/tmp partitions with `nosuid,nodev,noexec`.',
        ],
      },
      redteam: {
        headline: 'Enumerating local privilege boundaries ethically inside scoped labs',
        explanation:
          'During authorized post-exploitation validation, testers inspect effective permissions (`sudo -l`, file ownership, SUID bits, scheduled jobs) to quantify blast radius if a low-privilege service account is breached. Documenting the exact misconfigured rule gives engineers a precise, surgical hardening fix.',
        keyPoints: [
          'Check whether a compromised web app user can step up directly to host root.',
          'Inspect both explicit sudo rules and world-writable cron/systemd units.',
          'Prove elevation minimally inside approved targets and revert any temporary artifacts.',
        ],
        analogyOrExample:
          'Showing that a web service account owns a script invoked nightly by root immediately justifies separating ownership and removing write access.',
        actionChecklist: [
          'Document exact misconfigured paths and file ownership cleanly in reports.',
          'Never alter production system configs or leave persistence behind.',
          'Confirm remediation by verifying the narrowed rule blocks escape attempts.',
        ],
      },
      blueteam: {
        headline: 'Hardened baselines, auditd monitoring, and least-privilege drift detection',
        explanation:
          'Defenders lock down local elevation by enforcing infrastructure-as-code baselines for `sudoers`, monitoring unexpected changes to SUID bits via file-integrity tooling, and alerting when service accounts spawn interactive shells or run privileged commands outside maintenance windows.',
        keyPoints: [
          'Log all `sudo` invocations centrally with full command arguments and TTY metadata.',
          'Flag newly created SUID binaries immediately through file-integrity monitoring.',
          'Automate CIS benchmark checks to catch permission drift across server fleets.',
        ],
        analogyOrExample:
          'Alerting the moment a web-server account invokes `sudo` catches privilege escalation attempts even when automated scripts fail.',
        actionChecklist: [
          'Forward `/var/log/auth.log` and `auditd` execve events to the SIEM.',
          'Run automated weekly scans comparing actual SUID lists against golden images.',
          'Isolate public services inside unprivileged containers with `no-new-privileges`.',
        ],
      },
      executive: {
        headline: 'Containing single-account bugs before they become full host takeover',
        explanation:
          'If a flaw hits a web application, strong operating-system boundaries keep damage trapped inside one tiny corner of the server. Sloppy admin shortcuts turn small bugs into total control of the machine, risking every application and secret stored on it.',
        keyPoints: [
          'Least privilege drastically reduces the impact of ordinary software defects.',
          'Automated server templates prevent teams from accumulating risky one-off exceptions.',
          'Clean privilege auditing directly supports SOC 2 and ISO 27001 controls.',
        ],
        analogyOrExample:
          'Separating tenant apartment keys from the building manager’s master keyring limits every lost key to a single door.',
        actionChecklist: [
          'Require periodic access reviews for all permanent admin and root grants.',
          'Adopt ephemeral just-in-time elevation for production maintenance.',
          'Ensure hardened base container/VM images strip unnecessary privileged tools.',
        ],
      },
    },
    scenes: [
      {
        id: 'priv-1',
        index: 0,
        title: 'Low-Privilege Baseline',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Service or user runs confined inside standard unprivileged boundaries.',
        nodeLabels: ['App Account', 'OS Boundary', 'Root Zone', 'Audit Log'],
        statusLabel: 'Confined User',
        statusTone: 'nominal',
        narration:
          'A properly configured Linux server isolates everyday users and web apps inside low-privilege accounts unable to touch core system secrets.',
        perspectiveNotes: {
          beginner: 'Each tenant stays inside their own room with no access to the master office.',
          technical: 'Non-zero UID accounts lack CAP_* privileges and write rights to `/etc`.',
          redteam: 'Authorized tests start from realistic low-privilege footholds.',
          blueteam: 'Verify public-facing daemons never run directly as UID 0.',
          executive: 'Good containment keeps small bugs isolated and inexpensive.',
        },
      },
      {
        id: 'priv-2',
        index: 1,
        title: 'Overly Broad Rule Discovered',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Convenient sudo wildcard or unnecessary SUID bit bridges the boundary.',
        nodeLabels: ['Low-Priv User', 'Broad Sudo/SUID', 'Escape Path', 'Root Shell'],
        statusLabel: 'Rule Misconfigured',
        statusTone: 'warning',
        narration:
          'Trouble begins when a convenience shortcut—like a wildcard sudo rule or custom SUID binary—lets an ordinary account launch a powerful tool as root.',
        perspectiveNotes: {
          beginner: 'A handy shortcut accidentally hands out the manager’s master key.',
          technical: 'Wildcard sudoers, relative PATH lookups, or interactive tools run EUID 0.',
          redteam: 'Audit sudo rules, SUID flags, and root cron ownership systematically.',
          blueteam: 'Alert on any unexpected modification to `/etc/sudoers` or SUID files.',
          executive: 'One forgotten shortcut can undo thousands of dollars in perimeter tools.',
        },
      },
      {
        id: 'priv-3',
        index: 2,
        title: 'Privilege Boundary Crossed',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Account gains full host control, exposing keys and neighboring services.',
        nodeLabels: ['Elevated EUID 0', 'Host Secrets', 'Config Files', 'Full Control'],
        statusLabel: 'Host Compromised',
        statusTone: 'critical',
        narration:
          'Crossing into root breaks every local guardrail: an attacker can alter logs, read environment secrets, or plant durable persistence across the server.',
        perspectiveNotes: {
          beginner: 'With the master key, someone can enter every room and erase the visitor log.',
          technical: 'Root privilege bypasses discretionary file permissions and local logging.',
          redteam: 'Validate minimally inside scope and halt immediately once proven.',
          blueteam: 'Correlate unusual `sudo` execution with sudden shell spawns in SIEM.',
          executive: 'Full host takeover raises incident response cost and exposure sharply.',
        },
      },
      {
        id: 'priv-4',
        index: 3,
        title: 'Scoped Least-Privilege Fix',
        durationSec: 14,
        diagramStage: 3,
        visualCaption: 'Replace blanket rules with exact commands, capabilities, and `nosuid`.',
        nodeLabels: ['Remove SUID', 'Pin Args', 'Capabilities', 'Verify Block'],
        statusLabel: 'Boundary Restored',
        statusTone: 'warning',
        narration:
          'Engineers close the path by removing unnecessary SUID bits, pinning exact sudo commands and arguments, and mounting temp folders with `nosuid`.',
        perspectiveNotes: {
          beginner: 'Replace the master key with a single-purpose button that does just one safe task.',
          technical: 'Prefer minimal POSIX capabilities and container `no-new-privileges`.',
          redteam: 'Retest confirms escape techniques no longer reach root.',
          blueteam: 'Codify hardened permissions inside repeatable golden server images.',
          executive: 'Automated guardrails stop risky manual exceptions from creeping back.',
        },
      },
      {
        id: 'priv-5',
        index: 4,
        title: 'Continuous Drift Monitoring',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Centralized sudo logs and integrity checks preserve strict isolation.',
        nodeLabels: ['Auditd Logs', 'FIM Checks', 'SIEM Alerts', 'Protected'],
        statusLabel: 'Hardened',
        statusTone: 'protected',
        narration:
          'Forwarding privileged command logs to your SIEM and scanning for permission drift guarantees every server stays locked to least privilege long term.',
        perspectiveNotes: {
          beginner: 'Routine lock checks make sure nobody props open the back door later.',
          technical: 'Centralize `auth.log`, `auditd` execve records, and golden SUID diffs.',
          redteam: 'Subsequent assessments find clean, minimal local privilege surfaces.',
          blueteam: 'Receive immediate high-signal alerts on unauthorized escalation tries.',
          executive: 'Durable compliance hygiene verified continuously rather than once a year.',
        },
      },
    ],
    codeComparison: {
      title: 'Sudo Policy & Mount Options: Broad Wildcard vs. Scoped Control',
      language: 'text',
      vulnerableLabel: 'Overly Permissive Rule (Easy Escalation)',
      vulnerableSnippet: `# Allows running any editor/command as root without password
appuser ALL=(ALL) NOPASSWD: /usr/bin/vim, /usr/bin/find
# /tmp mounted without nosuid or noexec`,
      secureLabel: 'Scoped Least-Privilege Rule',
      secureSnippet: `# Allows only one fixed service restart with no arguments
appuser ALL=(root) /usr/bin/systemctl restart app-worker.service
# Container/runtime flag: --security-opt no-new-privileges:true
# Mount flag: /tmp defaults,nosuid,nodev,noexec`,
      explanation:
        'Removing general-purpose tools from `sudoers`, pinning exact arguments, and enforcing `no-new-privileges` keeps ordinary accounts strictly confined.',
    },
    quiz: [
      {
        question: 'What does mounting a writable directory with the `nosuid` option prevent?',
        options: [
          'Users saving plain text files in the directory',
          'Executables stored there from gaining elevated file-owner privileges when run',
          'The server from connecting to DNS',
          'Automated backups from reading logs',
        ],
        correctIndex: 1,
        rationale:
          'The `nosuid` mount option tells the kernel to ignore SUID/SGID permission bits on executables located inside that filesystem.',
      },
      {
        question: 'Which approach is safer than giving a service account a root SUID binary just to bind port 443?',
        options: [
          'Running the entire web application permanently as root',
          'Granting only the narrow CAP_NET_BIND_SERVICE capability (or terminating TLS at a proxy)',
          'Setting world-writable permissions on /etc/sudoers',
          'Disabling audit logging',
        ],
        correctIndex: 1,
        rationale:
          'Linux capabilities grant only the exact tiny privilege required without handing over full root control of the operating system.',
      },
    ],
  },

  // ===================== CLOUD & APPSEC ARCHITECT =====================
  {
    id: 'oauth-jwt-tampering',
    roleId: 'cloud-appsec',
    order: 1,
    title: 'OAuth 2.0 & JWT Token Tampering Prevention',
    subtitle:
      'Keep delegated sign-in flows and stateless JSON Web Tokens resilient against signature bypass, replay, and mis-scoped claims.',
    difficulty: 'Intermediate',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Test authentication flows solely against your own apps or explicitly authorized engagements. Never forge, reuse, or share real user access tokens.',
    keyTerms: [
      {
        term: 'JWT (JSON Web Token)',
        definition:
          'Signed compact token (`header.payload.signature`) carrying identity claims; readable by anyone unless encrypted, but tamper-evident via signature.',
      },
      {
        term: 'Algorithm Confusion',
        definition:
          'Bug where a server accepts an unexpected signing algorithm (like `none` or symmetric HS256 using a public RSA key) from the token header.',
      },
      {
        term: 'PKCE',
        definition:
          'Proof Key for Code Exchange—extension preventing intercepted OAuth authorization codes from being redeemed by another client.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'A concert wristband is readable by eye—its seal stops fakes',
        explanation:
          'A JWT is like a clear plastic concert wristband printed with your name and section. Anyone can glance at it and read the ink, so never print private secrets on it. What stops a fake wristband is the venue’s unforgeable hologram stamp—and servers must always check that exact stamp before letting anyone inside.',
        keyPoints: [
          'Signed JWTs are Base64-encoded, not secret—never store passwords inside them.',
          'Always verify the signature, issuer, audience, and expiration before trusting claims.',
          'Short lifespans limit damage if a token ever leaks.',
        ],
        analogyOrExample:
          'If a bouncer checks only the printed word "VIP" without checking the venue’s stamp, anyone with a marker could walk straight in.',
        actionChecklist: [
          'Never store passwords, API secrets, or sensitive personal data inside JWT payloads.',
          'Pin the exact expected signing algorithm on the server—ignore the header’s claim.',
          'Keep access tokens short-lived (minutes) and rotate refresh tokens cleanly.',
        ],
      },
      technical: {
        headline: 'Strict asymmetric verification, `aud`/`iss` pinning, and OAuth PKCE',
        explanation:
          'Validate JWTs strictly using a vetted library: explicitly pass `algorithms: [\'RS256\']` (or `EdDSA`), verify `iss` (issuer), `aud` (intended service), `exp`, and `nbf`, and reject `none` or unexpected key IDs. In OAuth 2.0 browser/mobile flows, enforce the Authorization Code flow with PKCE (`code_challenge` / `code_verifier`) and validate `state` against CSRF.',
        keyPoints: [
          'Never call `jwt.decode()` for authorization—it skips cryptographic signature checks.',
          'Always verify `aud` so a token issued for Service A cannot replay at Service B.',
          'Fetch JWKS keys only from pinned trusted issuer URLs, never arbitrary token `jku` headers.',
        ],
        analogyOrExample:
          'Rejecting mismatched `aud` claims prevents lateral token replay across microservices sharing a single identity provider.',
        actionChecklist: [
          'Enforce explicit `algorithms`, `issuer`, and `audience` verification options.',
          'Require PKCE (`S256`) and CSRF `state` checks on every OAuth authorization flow.',
          'Rotate signing keys cleanly via JWKS `kid` pinning and support revocation lists.',
        ],
      },
      redteam: {
        headline: 'Auditing verification shortcuts, missing `aud` checks, and OAuth redirects',
        explanation:
          'Authorized identity assessments check whether APIs blindly decode JWT claims, trust user-supplied `alg` or `jku` headers, accept expired tokens, or skip redirect URI exact-matching in OAuth flows. Demonstrating cross-service token replay highlights gaps that unit tests rarely catch.',
        keyPoints: [
          'Inspect OAuth `redirect_uri` validation for loose prefix or wildcard matching.',
          'Check whether changing a claim in a cloned test token still passes middleware.',
          'Verify logout genuinely invalidates refresh tokens server-side.',
        ],
        analogyOrExample:
          'Confirming a token minted for an internal analytics API is accepted by a billing endpoint proves a missing `aud` check immediately.',
        actionChecklist: [
          'Conduct all token modification checks solely using authorized test accounts.',
          'Test missing/expired/wrong-audience assertions against every API route.',
          'Provide clear middleware patches enforcing strict verification defaults.',
        ],
      },
      blueteam: {
        headline: 'Centralized auth middleware, token anomalies, and fast key rotation',
        explanation:
          'Avoid hand-rolling JWT checks inside individual endpoints. Centralize validation in one reviewed API gateway or shared middleware library, alert on spikes in signature validation errors or impossible-travel token use, and maintain runbooks to rotate signing keys instantly if exposed.',
        keyPoints: [
          'Spikes in invalid signature errors often signal active token tampering probes.',
          'Store refresh tokens safely in HttpOnly cookies or encrypted server-side sessions.',
          'Bind sensitive operations to step-up checks rather than long-lived bearer tokens.',
        ],
        analogyOrExample:
          'Centralizing ticket checks at the stadium turnstile prevents one side gate from forgetting to inspect wristbands.',
        actionChecklist: [
          'Audit repositories for `jwt.decode` calls used in authorization paths.',
          'Log failed JWT checks (reason code + client IP, never raw token values).',
          'Rehearse emergency JWKS key rotation before an actual compromise happens.',
        ],
      },
      executive: {
        headline: 'Safeguarding customer sign-in without slowing modern cloud apps',
        explanation:
          'Authentication tokens power every mobile app and partner API integration. Getting verification wrong risks silent account takeover at scale, while standardizing on managed identity providers and short-lived tokens keeps sign-in smooth, compliant, and easy to revoke.',
        keyPoints: [
          'Prefer battle-tested identity platforms over homegrown cryptography.',
          'Clear token lifespans satisfy enterprise customer single-sign-on requirements.',
          'Periodic independent review catches subtle cross-app replay flaws early.',
        ],
        analogyOrExample:
          'Short-lived hotel keycards keep guests safe automatically without forcing front-desk queues.',
        actionChecklist: [
          'Standardize on one vetted authentication library across engineering teams.',
          'Prohibit custom in-house token formats for new customer-facing apps.',
          'Require exact redirect URI registration for every third-party OAuth app.',
        ],
      },
    },
    scenes: [
      {
        id: 'jwt-1',
        index: 0,
        title: 'User Signs In via IdP',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Authorization Code + PKCE exchanges identity proof for a signed JWT.',
        nodeLabels: ['Browser', 'IdP Server', 'PKCE Check', 'Signed JWT'],
        statusLabel: 'Issuing Token',
        statusTone: 'nominal',
        narration:
          'After verifying identity using OAuth with PKCE, the identity provider issues a compact, cryptographically signed JWT carrying user role and audience claims.',
        perspectiveNotes: {
          beginner: 'The front desk checks your ID and prints a stamped wristband.',
          technical: 'PKCE binds the auth code exchange via SHA-256 `code_challenge` verification.',
          redteam: 'Verify `redirect_uri` uses exact matching and `state` protects against CSRF.',
          blueteam: 'Log issuance events cleanly without ever writing raw bearer tokens to logs.',
          executive: 'Standard OAuth keeps passwords off downstream applications.',
        },
      },
      {
        id: 'jwt-2',
        index: 1,
        title: 'Payload Is Readable, Not Secret',
        durationSec: 12,
        diagramStage: 1,
        visualCaption: 'Header and claims are Base64-encoded—anyone holding the token reads them.',
        nodeLabels: ['Header', 'Payload Claims', 'Base64URL', 'Signature'],
        statusLabel: 'Readable Claims',
        statusTone: 'nominal',
        narration:
          'Remember that a standard signed JWT is only encoded—not encrypted. Anyone holding it can read the claims, so keep sensitive secrets completely out.',
        perspectiveNotes: {
          beginner: 'Anyone can read text on a clear wristband; the stamp only stops edits.',
          technical: 'Three dot-separated Base64URL parts: header, payload, and signature.',
          redteam: 'Flag tokens leaking sensitive PII, internal flags, or secrets.',
          blueteam: 'Keep token lifetimes short so accidental leaks expire quickly.',
          executive: 'Minimizing data inside tokens limits privacy exposure everywhere.',
        },
      },
      {
        id: 'jwt-3',
        index: 2,
        title: 'Tampering & Bypass Risks',
        durationSec: 14,
        diagramStage: 2,
        visualCaption: 'Skipping signature verification or trusting header alg allows forged claims.',
        nodeLabels: ['Altered Claim', 'Weak Verify', 'Alg Confusion', 'Access Risk'],
        statusLabel: 'Tamper Attempt',
        statusTone: 'critical',
        narration:
          'If an API decodes claims without verifying the signature, accepts `alg: none`, or skips audience checks, a modified token can spoof elevated roles.',
        perspectiveNotes: {
          beginner: 'A bouncer who forgets to check the stamp waves fake wristbands right through.',
          technical: 'Trusting `jwt.decode()` or untrusted `jku`/`alg` headers breaks security.',
          redteam: 'Test strictly with authorized accounts for missing `aud`, `exp`, or alg pinning.',
          blueteam: 'Alert on bursts of failed token signature checks across gateways.',
          executive: 'Verification bugs bypass every login screen directly.',
        },
      },
      {
        id: 'jwt-4',
        index: 3,
        title: 'Strict Server Verification',
        durationSec: 13,
        diagramStage: 3,
        visualCaption: 'Server pins expected algorithm, trusted issuer, audience, and expiry.',
        nodeLabels: ['Pin RS256', 'Check ISS', 'Check AUD', 'Check EXP'],
        statusLabel: 'Verifying Stamp',
        statusTone: 'warning',
        narration:
          'Proper middleware pins the expected algorithm, verifies the signature against a trusted key set, and confirms issuer, audience, and expiry all match.',
        perspectiveNotes: {
          beginner: 'Check the exact venue stamp, today’s date, and the right room before entry.',
          technical: 'Use vetted `jwtVerify` with explicit `algorithms`, `issuer`, and `audience`.',
          redteam: 'Retest confirms modified, expired, or wrong-service tokens fail with 401.',
          blueteam: 'Centralize validation in shared middleware so no route forgets checks.',
          executive: 'Repeatable library defaults prevent costly human mistakes.',
        },
      },
      {
        id: 'jwt-5',
        index: 4,
        title: 'Short Life & Clean Revocation',
        durationSec: 14,
        diagramStage: 4,
        visualCaption: 'Short-lived access tokens rotate cleanly and support instant sign-out.',
        nodeLabels: ['Short Token', 'Rotate Refresh', 'Clean Logout', 'Protected'],
        statusLabel: 'Session Secure',
        statusTone: 'protected',
        narration:
          'Pairing strict verification with short access-token lifetimes and revocable refresh tokens keeps every cloud API session safe and controllable.',
        perspectiveNotes: {
          beginner: 'Wristbands expire automatically at midnight and can be canceled anytime.',
          technical: 'Rotate refresh tokens with reuse detection and store them HttpOnly.',
          redteam: 'Confirm revoked refresh tokens cannot mint fresh access tokens.',
          blueteam: 'Keep automated key rotation ready in case a signing key ever leaks.',
          executive: 'Balanced security and smooth user sign-in across every device.',
        },
      },
    ],
    codeComparison: {
      title: 'JWT Validation: Unverified Decode vs. Strict Algorithm & Claim Pinning',
      language: 'ts',
      vulnerableLabel: 'Vulnerable (Skips Signature & Audience Checks)',
      vulnerableSnippet: `// Unsafe: trusts unverified claims and ignores expiry/audience
const payload = jwt.decode(authHeaderToken);
if (payload?.role === 'admin') return allowAdminAccess();`,
      secureLabel: 'Secure (Pinned Algorithm, Issuer & Audience)',
      secureSnippet: `// Safe: verifies cryptographic signature and required claims
const payload = jwt.verify(authHeaderToken, trustedPublicKey, {
  algorithms: ['RS256'],
  issuer: 'https://auth.example.com',
  audience: 'https://api.example.com',
});
return requireRole(payload, 'admin');`,
      explanation:
        'Using `decode()` reads attacker-editable text directly. Calling `verify()` with pinned `algorithms`, `issuer`, and `audience` guarantees authenticity and prevents cross-service replay.',
    },
    quiz: [
      {
        question: 'Why should sensitive secrets like passwords never be placed inside a standard signed JWT payload?',
        options: [
          'JWTs are limited to 12 characters total',
          'Standard signed JWT payloads are only Base64-encoded and readable by anyone holding the token',
          'Signing deletes the payload automatically',
          'Browsers refuse to transmit JSON tokens over HTTPS',
        ],
        correctIndex: 1,
        rationale:
          'A JWS (signed JWT) provides integrity and authenticity, not confidentiality; anyone with the token can Base64-decode its claims instantly.',
      },
      {
        question: 'What attack does validating the JWT `aud` (audience) claim prevent?',
        options: [
          'Cross-service token replay where a token minted for one API is reused against another API',
          'Slow Wi-Fi connections',
          'SQL syntax errors in search fields',
          'Forgotten user passwords',
        ],
        correctIndex: 0,
        rationale:
          'Verifying `aud` confirms the identity provider explicitly intended the token for your specific service.',
      },
    ],
  },

  {
    id: 'ssrf-cloud-imdsv2',
    roleId: 'cloud-appsec',
    order: 2,
    title: 'SSRF in Cloud Metadata Services (IMDSv2)',
    subtitle:
      'Stop server-side URL fetchers from reaching internal cloud metadata endpoints and exposing temporary instance credentials.',
    difficulty: 'Advanced',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'packet-flow',
    ethicsNote:
      'Never probe internal IP ranges or cloud metadata endpoints on systems without explicit written scope. Validate SSRF protections strictly in isolated test environments.',
    keyTerms: [
      {
        term: 'SSRF',
        definition:
          'Server-Side Request Forgery—flaw where an app fetches a user-supplied URL from the server, allowing access to private internal destinations.',
      },
      {
        term: 'Instance Metadata Service',
        definition:
          'Link-local HTTP endpoint (`169.254.169.254`) on cloud VMs providing config data and temporary IAM role credentials.',
      },
      {
        term: 'IMDSv2',
        definition:
          'Hardened metadata protocol requiring a session token created via PUT plus a short hop limit to defeat simple GET-based SSRF.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'Asking a helper inside a locked building to read a private bulletin board',
        explanation:
          'Suppose a website lets you paste an image link so it can create a preview thumbnail. Because the server fetches the link from *inside* the private cloud network, a sneaky URL pointing to an internal address tricks the helper into fetching private house notes meant only for the server itself. Strict destination lists and IMDSv2 close that loophole.',
        keyPoints: [
          'Servers sit inside trusted private networks outsiders cannot reach directly.',
          'Any URL-preview, webhook, or PDF-converter feature needs strict destination rules.',
          'Requiring a special session handshake (IMDSv2) stops simple fetch tricks.',
        ],
        analogyOrExample:
          'Telling a receptionist "please go fetch the paper sitting on the manager’s desk and fax it to me" bypasses the locked hallway door.',
        actionChecklist: [
          'Enforce IMDSv2-only across all cloud virtual machines.',
          'Validate user-supplied URLs against an explicit allowlist of public hosts.',
          'Block server-side fetchers from reaching loopback and private IP ranges.',
        ],
      },
      technical: {
        headline: 'Egress filtering, DNS rebinding guards, and session-oriented IMDSv2',
        explanation:
          'Simple string checks on user URLs fail against redirects, decimal/hex IP encodings, IPv6-mapped addresses, or DNS rebinding. Mitigate SSRF structurally: isolate URL fetchers inside dedicated egress proxies, resolve DNS once and reject RFC 1918 / loopback / link-local (`169.254.0.0/16`) IPs before connecting, disable unexpected redirects, and require IMDSv2 (`HttpTokens=required`, hop limit `1`).',
        keyPoints: [
          'IMDSv2 demands a `PUT` request with custom header `X-aws-ec2-metadata-token-ttl-seconds` first.',
          'Setting `HttpPutResponseHopLimit=1` prevents containerized workloads from forwarding tokens across NAT hops.',
          'Check resolved IP addresses immediately at socket connect time to defeat DNS rebinding.',
        ],
        analogyOrExample:
          'Even if an attacker supplies a domain name that resolves to `169.254.169.254` on the second lookup, connect-time IP checks drop it instantly.',
        actionChecklist: [
          'Enforce `HttpTokens: required` (IMDSv2) via cloud organization policies.',
          'Route outbound user-controlled fetches through a hardened, sandboxed egress proxy.',
          'Disable automatic HTTP redirects or re-validate every redirect destination IP.',
        ],
      },
      redteam: {
        headline: 'Validating fetch boundaries safely inside isolated cloud labs',
        explanation:
          'Authorized cloud assessments review webhook testers, avatar fetchers, PDF generators, and import tools for unintended internal reachability. Testers confirm whether IMDSv1 remains enabled, whether redirects bypass host filters, and whether overly broad instance IAM roles amplify impact.',
        keyPoints: [
          'Check secondary fetchers like headless browser PDF renders and XML/SVG parsers.',
          'Confirm both direct metadata checks and redirect chains are blocked.',
          'Demonstrate exposure safely without reading or retaining real cloud credentials.',
        ],
        analogyOrExample:
          'Spotting an allowed internal endpoint on a staging preview fetcher lets engineers mandate IMDSv2 fleet-wide before production launch.',
        actionChecklist: [
          'Only probe approved lab domains or controlled echo servers inside scope.',
          'Verify cloud policy denies IMDSv1 across newly launched VM templates.',
          'Recommend narrowing instance IAM roles regardless of SSRF status.',
        ],
      },
      blueteam: {
        headline: 'Metadata policy guardrails, egress monitoring, and credential anomalies',
        explanation:
          'Blue teams combine preventative cloud guardrails (enforcing IMDSv2 via org SCPs/policies) with sharp detection. CloudTrail and VPC flow logs flag instance role credentials suddenly being called from unexpected external IP addresses outside the cloud region—an immediate high-confidence theft indicator.',
        keyPoints: [
          'Alert when temporary EC2/GCE/VM role credentials appear from external IPs.',
          'Track remaining IMDSv1 call counts and drive them steadily to zero.',
          'Segment outbound fetcher microservices inside low-trust egress subnets.',
        ],
        analogyOrExample:
          'When an internal server’s temporary badge suddenly makes API calls from an unfamiliar home ISP, defenders revoke it immediately.',
        actionChecklist: [
          'Enable cloud alerts for anomalous external use of instance role credentials.',
          'Enforce IMDSv2 organization-wide on all new and rebuilt compute instances.',
          'Apply strict outbound security groups to PDF/webhook/image-proxy workers.',
        ],
      },
      executive: {
        headline: 'Hardening cloud defaults against one of the most expensive web bugs',
        explanation:
          'SSRF combined with legacy cloud metadata defaults has caused several historic multi-million-dollar cloud data breaches. Flipping a single modern cloud standard—requiring IMDSv2—plus applying least-privilege cloud permissions removes massive risk at near-zero engineering cost.',
        keyPoints: [
          'Organization-wide cloud policies fix whole fleets uniformly rather than chasing every app.',
          'Least-privilege workload roles shrink exposure even when a web bug occurs.',
          'Include cloud metadata hardening checks inside launch readiness reviews.',
        ],
        analogyOrExample:
          'Requiring modern chip cards across every building door closes old swipe-card loopholes across the entire campus at once.',
        actionChecklist: [
          'Mandate IMDSv2-only across all production cloud accounts.',
          'Track remaining legacy instances needing configuration updates.',
          'Audit IAM permissions assigned to public-facing compute workloads.',
        ],
      },
    },
    scenes: [
      {
        id: 'ssrf-1',
        index: 0,
        title: 'User Supplies Remote URL',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Preview or webhook feature accepts a URL and asks the server to fetch it.',
        nodeLabels: ['User URL', 'App Server', 'Public Web', 'Preview'],
        statusLabel: 'Fetch Request',
        statusTone: 'nominal',
        narration:
          'Features like avatar previews, PDF importers, or webhook checks routinely ask a backend server to download content from a user-supplied URL.',
        perspectiveNotes: {
          beginner: 'You hand the receptionist a web address and ask them to fetch a picture.',
          technical: 'Outbound HTTP clients inherit the server’s trusted private network context.',
          redteam: 'Inventory every feature accepting URLs, redirects, or remote XML/SVG.',
          blueteam: 'Run user-initiated fetchers inside isolated low-trust worker pools.',
          executive: 'Helpful convenience features sometimes quietly open internal pathways.',
        },
      },
      {
        id: 'ssrf-2',
        index: 1,
        title: 'Internal Metadata Targeted',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Crafted URL redirects the server toward link-local 169.254.169.254.',
        nodeLabels: ['Crafted URL', 'App Server', '169.254.169.254', 'IAM Creds'],
        statusLabel: 'Internal Redirect',
        statusTone: 'critical',
        narration:
          'Without guardrails, a crafted URL points inside the private network—targeting the cloud metadata endpoint to read temporary server role credentials.',
        perspectiveNotes: {
          beginner: 'A sneaky note directs the helper straight to the private manager desk.',
          technical: 'Legacy IMDSv1 answers simple unauthenticated GET calls with role JSON.',
          redteam: 'Validate safely in isolated labs without retaining real credentials.',
          blueteam: 'Alert immediately if instance credentials appear from outside the cloud.',
          executive: 'One unguarded fetcher can expose broad cloud storage permissions.',
        },
      },
      {
        id: 'ssrf-3',
        index: 2,
        title: 'Weak String Filter Bypassed',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'HTTP redirects or alternate DNS lookups sneak past simple text checks.',
        nodeLabels: ['Text Filter', '302 Redirect', 'DNS Rebind', 'Filter Bypass'],
        statusLabel: 'Filter Evaded',
        statusTone: 'critical',
        narration:
          'Simple string checks looking for blocked IPs break easily against redirects, alternate IP formats, or DNS records that flip right before connecting.',
        perspectiveNotes: {
          beginner: 'Banning one street name doesn’t stop someone using a nickname or detour.',
          technical: 'Validate the resolved socket IP at connect time and check redirect hops.',
          redteam: 'Test redirect handling, IPv6-mapped IPv4, and DNS resolution consistency.',
          blueteam: 'Enforce network-level egress blocking regardless of app code checks.',
          executive: 'Structural cloud controls beat fragile string filters every time.',
        },
      },
      {
        id: 'ssrf-4',
        index: 3,
        title: 'IMDSv2 Handshake Blocks GET',
        durationSec: 14,
        diagramStage: 3,
        visualCaption: 'Requiring a PUT token header and hop limit 1 halts simple SSRF requests.',
        nodeLabels: ['Simple GET', 'IMDSv2 Gate', 'No Token', '401 Denied'],
        statusLabel: 'IMDSv2 Blocked',
        statusTone: 'warning',
        narration:
          'IMDSv2 shuts down simple GET-based SSRF by demanding a session token requested via PUT with a custom header, plus a hop limit of one.',
        perspectiveNotes: {
          beginner: 'The bulletin board now requires a fresh in-person pass simple errands lack.',
          technical: 'PUT + custom header + `HttpPutResponseHopLimit=1` stops cross-hop forwarding.',
          redteam: 'Verify IMDSv1 fallback is completely disabled across VM launch templates.',
          blueteam: 'Track IMDSv1 metric counts down to zero across all cloud accounts.',
          executive: 'One org-wide cloud policy hardens thousands of servers consistently.',
        },
      },
      {
        id: 'ssrf-5',
        index: 4,
        title: 'Egress Proxy & Scoped Roles',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Dedicated egress allowlist proxy plus minimal IAM closes the gap fully.',
        nodeLabels: ['Egress Proxy', 'IP Check', 'IMDSv2 Only', 'Protected'],
        statusLabel: 'Defense Complete',
        statusTone: 'protected',
        narration:
          'Combining an allowlisted egress proxy, connect-time IP checks, IMDSv2-only instances, and minimal IAM permissions keeps cloud workloads resilient.',
        perspectiveNotes: {
          beginner: 'Only approved outside addresses are reachable, and internal doors stay locked.',
          technical: 'Block RFC 1918, loopback, and link-local ranges directly at proxy layer.',
          redteam: 'Retests confirm internal metadata and private subnets are unreachable.',
          blueteam: 'Keep external-use IAM credential alerts active continuously.',
          executive: 'Measurable cloud hygiene protecting sensitive customer data stores.',
        },
      },
    ],
    codeComparison: {
      title: 'URL Fetcher Safety: Blind Fetch vs. Allowlist & Private-IP Blocking',
      language: 'ts',
      vulnerableLabel: 'Vulnerable (Fetches Any User URL Directly)',
      vulnerableSnippet: `// Unsafe: accepts arbitrary internal or metadata targets
export async function fetchPreview(url: string) {
  return await fetch(url);
}`,
      secureLabel: 'Secure (Allowlist Scheme + Reject Private IPs + No Redirects)',
      secureSnippet: `// Safe: parse, restrict to HTTPS, block private/link-local IPs
const parsed = new URL(url);
if (parsed.protocol !== 'https:') throw new Error('Only HTTPS allowed');
const ip = await resolveAndAssertPublicIp(parsed.hostname);
return await fetch(parsed.toString(), { redirect: 'error' });
// Plus enforce IMDSv2 (HttpTokens=required, HopLimit=1) in cloud policy`,
      explanation:
        'Blocking non-HTTPS schemes, rejecting private/link-local IPs after DNS resolution, disabling blind redirects, and mandating IMDSv2 stops SSRF at both app and cloud layers.',
    },
    quiz: [
      {
        question: 'How does IMDSv2 stop simple GET-based SSRF attacks against cloud metadata?',
        options: [
          'By deleting all IAM roles permanently',
          'By requiring a session token minted via a PUT request with a custom header before returning metadata',
          'By routing metadata through public internet DNS',
          'By slowing down all HTTP responses by 10 seconds',
        ],
        correctIndex: 1,
        rationale:
          'Standard SSRF fetchers usually issue simple GET requests; IMDSv2 rejects unauthenticated GETs lacking the PUT-issued session token.',
      },
      {
        question: 'Why do simple hostname string filters often fail to stop SSRF?',
        options: [
          'HTTPS encrypts the hostname away from the server',
          'Attackers can bypass text checks using HTTP redirects, alternate IP formats, or DNS rebinding',
          'Databases automatically disable string matching',
          'Only JavaScript files can trigger SSRF',
        ],
        correctIndex: 1,
        rationale:
          'Checking the raw string misses what IP address the socket actually connects to after redirects or DNS resolution.',
      },
    ],
  },

  {
    id: 'iam-least-privilege-chaining',
    roleId: 'cloud-appsec',
    order: 3,
    title: 'IAM Least-Privilege & Role Chaining Risks',
    subtitle:
      'Prevent small cloud permissions from combining into full administrative takeover via explicit policies and permission boundaries.',
    difficulty: 'Advanced',
    durationLabel: '1 min 05s video · 5 lenses',
    diagramType: 'auth-graph',
    ethicsNote:
      'Analyze IAM graphs and role assumptions exclusively within authorized cloud accounts. Never assume cross-account roles or modify live policies without change approval.',
    keyTerms: [
      {
        term: 'IAM Role Chaining',
        definition:
          'Using one identity’s permission to assume another role—potentially escalating access across services or cloud accounts.',
      },
      {
        term: 'Permission Boundary',
        definition:
          'Guardrail policy defining the maximum effective permissions an identity or newly created role can ever possess.',
      },
      {
        term: 'Over-Privileged Wildcard',
        definition:
          'Granting `Action: "*"` or `Resource: "*"` instead of specifying exact allowed operations and target resources.',
      },
    ],
    perspectives: {
      beginner: {
        headline: 'When two harmless permissions accidentally add up to the master key',
        explanation:
          'Sometimes a single employee badge seems safe on its own. But if Badge A lets you print a new badge—and nobody limited what the new badge can open—you just bypassed every lock in the building. Cloud IAM security checks not only what a role can do directly, but what other powers it can unlock or pass along.',
        keyPoints: [
          'Indirect permissions (creating roles, editing policies) often equal full admin.',
          'Granting "allow all" temporarily almost always stays forever.',
          'Unused permissions should be trimmed automatically based on real activity.',
        ],
        analogyOrExample:
          'Giving someone permission to change the guest list is effectively the same as giving them the keys to the party.',
        actionChecklist: [
          'Avoid wildcard `*` permissions on production services and CI pipelines.',
          'Review who can create roles, pass roles, or attach policies.',
          'Use separate accounts for development, staging, and production workloads.',
        ],
      },
      technical: {
        headline: 'Evaluating indirect escalation via `PassRole`, policy mutation, and SCPs',
        explanation:
          'Effective cloud privilege is the intersection of identity policies, resource policies, permission boundaries, and organization-level Service Control Policies (SCPs). Risky combinations like `iam:PassRole` + compute launch, or `iam:PutRolePolicy` on broad ARNs, let non-admin principals silently chain into full account administrators without ever holding `AdministratorAccess` directly.',
        keyPoints: [
          'Attach permission boundaries to all roles managed by automated pipelines or developers.',
          'Scope `iam:PassRole` strictly with explicit target ARN lists and service conditions.',
          'Use CloudTrail access-analyzer telemetry to right-size unused permissions every quarter.',
        ],
        analogyOrExample:
          'A developer allowed to attach any managed policy to any role holds de-facto admin power even without seeing `Admin` in their own policy name.',
        actionChecklist: [
          'Restrict `iam:PassRole` with `Resource` ARNs and `Condition` keys.',
          'Block privilege-boundary removal inside organization-level SCPs.',
          'Replace long-lived static IAM access keys with short-lived OIDC/SSO federation.',
        ],
      },
      redteam: {
        headline: 'Graphing unintended trust edges inside authorized cloud reviews',
        explanation:
          'Cloud penetration testers map who can assume what across accounts, CI pipelines, and compute instances. Often the highest-risk finding is a multi-hop chain—such as a read-only dev role editing a shared build script running under a privileged production deployer role.',
        keyPoints: [
          'Analyze cross-account trust policies for missing `ExternalId` or overly broad principals.',
          'Look for low-tier CI roles able to invoke high-tier deployment pipelines.',
          'Map escalation paths visually with read-only enumeration before suggesting minimal fixes.',
        ],
        analogyOrExample:
          'Demonstrating how a staging role can overwrite a production Lambda artifact reveals a critical multi-hop chain without executing harmful actions.',
        actionChecklist: [
          'Audit cross-account role trusts using read-only approved credentials.',
          'Highlight both direct wildcards and indirect `PassRole` / build-script chains.',
          'Propose concrete scoped JSON policies and boundary attachments.',
        ],
      },
      blueteam: {
        headline: 'Continuous access analysis and IAM-mutation alerting',
        explanation:
          'Detecting role chaining relies on crisp CloudTrail monitoring and automated analyzers. Alert instantly whenever a non-admin modifies IAM policies, weakens cross-account trust statements, or removes a permission boundary—and prune dormant permissions automatically using real 90-day usage reports.',
        keyPoints: [
          'Alert on rare high-impact API calls: `PutRolePolicy`, `UpdateAssumeRolePolicy`, `CreateAccessKey`.',
          'Enforce MFA and short session durations on privileged human break-glass roles.',
          'Track newly created external cross-account trusts continuously.',
        ],
        analogyOrExample:
          'Alerting on a single unexpected `UpdateAssumeRolePolicy` event stops backdoor trust creation long before any cross-account login occurs.',
        actionChecklist: [
          'Enable IAM Access Analyzer continuously across all organization accounts.',
          'Route policy-mutation CloudTrail events directly to high-priority triage.',
          'Eliminate static long-lived API keys wherever federated roles work.',
        ],
      },
      executive: {
        headline: 'Controlling blast radius across sprawling multi-account cloud footprints',
        explanation:
          'As engineering teams move quickly in the cloud, permissions silently pile up like unlocked spare keys. Establishing guardrails at the organization root—account separation, zero static keys, and automated right-sizing—keeps speed high while guaranteeing one team’s bug cannot compromise the whole company.',
        keyPoints: [
          'Separate production data from sandbox accounts structurally, not just by naming.',
          'Short-lived federated SSO sign-in ends the nightmare of leaked static keys.',
          'Guardrails let developers move fast safely inside well-marked lanes.',
        ],
        analogyOrExample:
          'Safety rails along a mountain highway let drivers travel briskly without risking a catastrophic drop.',
        actionChecklist: [
          'Mandate separate AWS/GCP/Azure accounts or projects for dev vs. production.',
          'Measure reduction in permanent admin assignments and static keys quarterly.',
          'Fund automated least-privilege policy recommendations in developer workflows.',
        ],
      },
    },
    scenes: [
      {
        id: 'iam-1',
        index: 0,
        title: 'Workload Starts Scoped',
        durationSec: 12,
        diagramStage: 0,
        visualCaption: 'Service begins with an apparently harmless non-admin role.',
        nodeLabels: ['CI / App Role', 'IAM Policy', 'Bucket Read', 'Dev Account'],
        statusLabel: 'Limited Role',
        statusTone: 'nominal',
        narration:
          'At first glance, a developer or CI role looks completely safe because it doesn’t carry the AdministratorAccess label directly.',
        perspectiveNotes: {
          beginner: 'On paper, this badge only mentions everyday office helper duties.',
          technical: 'Direct policy grants appear narrow, yet indirect actions hide risk.',
          redteam: 'Never judge effective privilege solely by the role’s friendly name.',
          blueteam: 'Inventory all identities including automation and cross-account roles.',
          executive: 'Sprawling cloud accounts accumulate hidden privileges over time.',
        },
      },
      {
        id: 'iam-2',
        index: 1,
        title: 'Hidden Indirect Permission',
        durationSec: 13,
        diagramStage: 1,
        visualCaption: 'Wildcard PassRole or policy-edit permission creates a bridge.',
        nodeLabels: ['App Role', 'PassRole *', 'Target Role', 'Trust Edge'],
        statusLabel: 'Chain Link Found',
        statusTone: 'warning',
        narration:
          'A single wildcard permission—like allowing `PassRole` on any resource or modifying policy statements—creates an unexpected bridge to stronger roles.',
        perspectiveNotes: {
          beginner: 'Having permission to hand out master badges quietly equals having one.',
          technical: '`iam:PassRole` + compute launch or `PutRolePolicy` enables indirect elevation.',
          redteam: 'Map multi-hop trust edges read-only to prove escalation cleanly.',
          blueteam: 'Alert on any policy mutation or broadened assume-role trust.',
          executive: 'Convenience wildcards turn minor bugs into enterprise risks.',
        },
      },
      {
        id: 'iam-3',
        index: 2,
        title: 'Role Chaining Escalation',
        durationSec: 13,
        diagramStage: 2,
        visualCaption: 'Identity assumes a privileged role across the boundary, reaching prod data.',
        nodeLabels: ['Dev Role', 'AssumeRole', 'Prod Admin', 'Core Data'],
        statusLabel: 'Escalation Chain',
        statusTone: 'critical',
        narration:
          'By chaining assumptions across two or more trust edges, a low-tier identity effectively inherits full administrative control over production assets.',
        perspectiveNotes: {
          beginner: 'Two small unlocked side doors let a visitor walk right into the vault.',
          technical: 'Chain crosses service or account boundaries lacking explicit conditions.',
          redteam: 'Stop immediately upon proving the unintended path—never alter live data.',
          blueteam: 'Correlate CloudTrail `AssumeRole` hops from unexpected principals.',
          executive: 'Account separation stops dev experiments from touching customer records.',
        },
      },
      {
        id: 'iam-4',
        index: 3,
        title: 'Boundaries & Scoped ARNs',
        durationSec: 14,
        diagramStage: 3,
        visualCaption: 'Permission boundaries cap maximum power; wildcards become explicit ARNs.',
        nodeLabels: ['SCP Guardrail', 'Boundary Cap', 'Exact ARN', 'Pass Blocked'],
        statusLabel: 'Chain Severed',
        statusTone: 'warning',
        narration:
          'Attaching permission boundaries caps maximum effective rights, while replacing wildcards with exact resource ARNs and org SCPs cuts every escalation link.',
        perspectiveNotes: {
          beginner: 'Now even printing a new badge can never grant more power than approved.',
          technical: 'Effective privilege equals the strict intersection of policy, boundary, and SCP.',
          redteam: 'Confirm unauthorized assume/pass calls now return explicit deny.',
          blueteam: 'Protect boundary attachments so non-admins cannot detach them.',
          executive: 'Safety guardrails keep fast-moving engineering teams safely inside lanes.',
        },
      },
      {
        id: 'iam-5',
        index: 4,
        title: 'Federated Short-Lived Access',
        durationSec: 13,
        diagramStage: 4,
        visualCaption: 'Continuous access analyzer trims unused rights alongside short-lived OIDC.',
        nodeLabels: ['OIDC SSO', 'Access Analyzer', 'Right-Sized', 'Protected'],
        statusLabel: 'Least Privilege',
        statusTone: 'protected',
        narration:
          'Replacing static keys with short-lived federated sessions and trimming unused actions every quarter keeps cloud permissions lean and auditable.',
        perspectiveNotes: {
          beginner: 'Only active, needed permissions remain—and keys expire automatically.',
          technical: 'Prune dormant rights using 90-day CloudTrail access-analyzer reports.',
          redteam: 'Follow-up reviews confirm minimal blast radius across accounts.',
          blueteam: 'Receive clean alerts whenever dormant privileged roles wake up.',
          executive: 'Durable least privilege reduces breach scope and audit friction.',
        },
      },
    ],
    codeComparison: {
      title: 'IAM Policy: Wildcard PassRole vs. Scoped Permission With Condition',
      language: 'json',
      vulnerableLabel: 'Risky Wildcard Role-Passing Policy',
      vulnerableSnippet: `{
  "Effect": "Allow",
  "Action": ["iam:PassRole", "iam:PutRolePolicy"],
  "Resource": "*"
}`,
      secureLabel: 'Least-Privilege Scoped Policy',
      secureSnippet: `{
  "Effect": "Allow",
  "Action": "iam:PassRole",
  "Resource": "arn:aws:iam::123456789012:role/worker-runtime",
  "Condition": {
    "StringEquals": { "iam:PassedToService": "ecs-tasks.amazonaws.com" }
  }
}`,
      explanation:
        'Removing `PutRolePolicy` and constraining `PassRole` to a single target ARN and service prevents a workload from silently assigning itself administrative roles.',
    },
    quiz: [
      {
        question: 'What is the purpose of an IAM permission boundary?',
        options: [
          'To grant permanent administrator access during weekends',
          'To cap the maximum effective permissions an identity can ever hold, even if broader policies are attached',
          'To encrypt files stored inside object buckets',
          'To replace HTTPS certificates on load balancers',
        ],
        correctIndex: 1,
        rationale:
          'Effective permissions are the intersection of identity policies and boundaries, stopping delegated role creation from escalating beyond a safe ceiling.',
      },
      {
        question: 'Why is granting `iam:PassRole` on `"Resource": "*"` dangerous?',
        options: [
          'It slows down DNS resolution globally',
          'It can allow a user to pass a much more privileged role (such as admin) to a service they control',
          'It permanently deletes audit logs',
          'It disables multi-factor authentication on phones',
        ],
        correctIndex: 1,
        rationale:
          'Passing an overly privileged role to a compute job lets the caller inherit that stronger role’s permissions indirectly.',
      },
    ],
  },
];
