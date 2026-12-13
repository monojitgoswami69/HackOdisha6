import React from 'react';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { SITE } from '@/data/site';

export interface DocPageSpec {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
  render: () => React.ReactNode;
}

export const DOC_PAGES: Record<string, DocPageSpec> = {
  'getting-started': {
    slug: 'getting-started',
    title: 'Getting started',
    metaTitle: 'Getting started | Relio Docs',
    description: 'Requirements, npm/npx and source install options, first commands, and the change-check loop.',
    prev: { href: '/docs', label: 'Overview' },
    next: { href: '/docs/installation', label: 'Installation' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Getting started</p>
        <h1>Getting started</h1>
        <p>
          Relio maps one Git repository at a time and stores the graph locally in <code>.relio/project.relio</code>. Structural analysis runs through Tree-sitter WASM first, while the bundled TypeScript Compiler API and optional Python AST/Pyright upgrades run when available.
        </p>

        <h2>Requirements</h2>
        <ul>
          <li><strong>Node.js &gt;= 22.13.0</strong>: required for built-in <code>node:sqlite</code> (<code>engines.node</code> in <code>package.json</code>).</li>
          <li><strong>Git on PATH</strong>: used for revision history, diffs, Git guards, and <code>HEAD</code> comparisons.</li>
          <li><strong>Python 3.8+ (optional)</strong>: enables Python AST, <code>symtable</code>, and bundled Pyright semantic upgrades. When absent, JS, TS, JSX, TSX, and Python still receive structural Tree-sitter analysis. Run <code>relio doctor</code> to inspect detected engines.</li>
        </ul>
        <p>
          macOS, Linux, and Windows can run the CLI. Hook installers refuse certain custom hook managers; see <Link href="/docs/architecture#guards">Git guards</Link>.
        </p>

        <h2>Shortest setup</h2>
        <p>Install the published CLI globally from npm or run it with <code>npx</code>:</p>
        <CodeBlock
          label="npm global install"
          code={`npm install -g ${SITE.packageName}\nrelio --help\nrelio doctor`}
        />
        <p style={{ marginTop: '0.9rem' }}>Or clone and link from GitHub (see <Link href="/docs/installation">Installation</Link> for details):</p>
        <CodeBlock
          label="source setup"
          code={`git clone ${SITE.githubUrl}.git\ncd relio\nnpm ci\nnpm --prefix explorer ci\nnpm run build:explorer\nnpm link`}
        />

        <h2>First commands</h2>
        <p>Inside the repository you want to map:</p>
        <CodeBlock
          label="first run"
          code={`relio init\nrelio status\nrelio doctor\nrelio serve --no-open`}
        />
        <ul>
          <li><code>relio init</code> creates <code>.relio/project.relio</code> and indexes the working tree, printing <code>Initialized Relio in &lt;path&gt;</code>. There is no <code>relio analyze</code> command.</li>
          <li><code>relio status</code> prints revision count, Git HEAD, node/edge counts, unresolved references, service names, freshness, guard status, chat provider state, and active engines.</li>
          <li><code>relio serve</code> serves the prebuilt Explorer on <code>127.0.0.1</code> using ephemeral port <code>0</code> by default until <code>Ctrl+C</code>.</li>
        </ul>

        <h2>Change-check loop</h2>
        <CodeBlock
          label="change checks"
          code={`relio check --explain\nrelio test\nrelio guard status`}
        />
        <p>
          <code>relio check</code> compares <code>HEAD</code> against <code>WORKTREE</code> unless you pass <code>--staged</code>, <code>--incoming</code>, <code>--pre-push</code>, or explicit <code>--base</code> / <code>--target</code>. Strict mode is opt-in and exits <code>1</code> only for CRITICAL or HIGH findings.
        </p>
      </>
    ),
  },

  installation: {
    slug: 'installation',
    title: 'Installation',
    metaTitle: 'Installation | Relio Docs',
    description: 'Install @monojitgoswami69/relio via npm/npx or build and link from GitHub source.',
    prev: { href: '/docs/getting-started', label: 'Getting started' },
    next: { href: '/docs/configuration', label: 'Configuration' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Installation</p>
        <h1>Installation</h1>
        <p>
          The published npm package is <code>{SITE.packageName}</code> (release <code>{SITE.packageVersion}</code>) with executable entry <code>bin/relio.js</code> exposing the <code>relio</code> command. You can install from npm or build from the GitHub source repository.
        </p>

        <div className="callout pink">
          <p>Do not download standalone binaries from unofficial sites. Install only via npm (<code>{SITE.packageName}</code>) or by cloning <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">{SITE.githubUrl}</a>.</p>
        </div>

        <h2>Install from npm or run with npx</h2>
        <CodeBlock
          label="npm / npx"
          code={`# Global install (exposes \`relio\` on PATH)\nnpm install -g ${SITE.packageName}\nrelio --help\n\n# Or run without global installation (outside the Relio repo)\nnpx ${SITE.packageName} --help`}
        />
        <p style={{ marginTop: '0.8rem' }}>
          The npm package includes prebuilt <code>explorer/dist</code> assets, Tree-sitter WASMs, TypeScript, and Pyright.
        </p>

        <h2>Clone and build from source</h2>
        <CodeBlock
          label="clone & link"
          code={`git clone ${SITE.githubUrl}.git\ncd relio\nnpm ci\nnpm --prefix explorer ci\nnpm run build:explorer\nnpm link`}
        />
        <ul>
          <li><code>npm ci</code> installs the root lockfile (Tree-sitter, TypeScript, Pyright).</li>
          <li><code>npm --prefix explorer ci</code> installs the Explorer Vite app lockfile.</li>
          <li><code>npm run build:explorer</code> outputs <code>explorer/dist</code>. Without it, <code>relio serve</code> still serves the HTTP API while the browser shows a build hint.</li>
          <li><code>npm link</code> links <code>relio</code> onto your PATH (<code>relio.cmd</code> / <code>relio.ps1</code> on Windows).</li>
        </ul>

        <h2>Run without linking</h2>
        <CodeBlock
          label="direct node invocation"
          code={`node bin/relio.js --help\nnode bin/relio.js init /path/to/repo`}
        />
        <p>
          When integration setup cannot find <code>relio</code> on <code>PATH</code>, it records the local Node executable plus <code>bin/relio.js</code>. Linking or installing globally keeps shared project MCP configs portable across machines.
        </p>

        <h2>Operating systems</h2>
        <ul>
          <li><strong>macOS and Linux:</strong> Standard shell hooks and symlinks work out of the box. Relio refuses to overwrite hooks with non-shell shebangs, Git-tracked hooks, or hook-manager files.</li>
          <li><strong>Windows:</strong> Requires Node.js &gt;= 22.13.0 and Git for Windows. npm creates <code>relio.cmd</code> and <code>relio.ps1</code> shims. If a repository’s hooks layout is incompatible with shell hooks, run <code>relio check --staged --strict</code> directly.</li>
        </ul>

        <h2>Confirm &amp; uninstall</h2>
        <CodeBlock
          label="verify or unlink"
          code={`relio --help\nrelio doctor\n\n# Remove global package or npm link\nnpm uninstall -g ${SITE.packageName}`}
        />
        <p>
          Uninstalling removes the CLI binary only. Delete <code>.relio/</code> directories in analyzed repositories yourself if you want graph snapshots removed, and run <code>relio guard uninstall</code> to remove Relio Git hooks cleanly.
        </p>
      </>
    ),
  },

  configuration: {
    slug: 'configuration',
    title: 'Configuration',
    metaTitle: 'Configuration | Relio Docs',
    description: 'Analysis modes, environment variables, local files, and loopback server configuration.',
    prev: { href: '/docs/installation', label: 'Installation' },
    next: { href: '/docs/commands', label: 'Commands' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Configuration</p>
        <h1>Configuration</h1>
        <p>
          Relio requires no mandatory config file. The SQLite graph, optional <code>.relioignore</code>, analysis mode flags, and optional AI endpoint variables cover local usage. Coding-agent configs are separate and written only via <code>relio integrations</code> or <code>relio skills</code>.
        </p>

        <h2>Directory positional rules</h2>
        <p>Most commands accept an optional directory and default to the current working directory. Exceptions in <code>src/cli.mjs</code>:</p>
        <ul>
          <li><code>relio history [limit] [directory]</code>: first positional must be a non-negative integer limit.</li>
          <li><code>relio guard &lt;install|status|uninstall&gt; [directory]</code>: directory follows the action.</li>
          <li><code>relio diff &lt;revA&gt; &lt;revB&gt; [directory]</code>: directory follows both Git revisions.</li>
          <li><code>relio integrations</code> and <code>relio skills</code>: directory follows the subcommand when provided.</li>
          <li><code>relio impact</code> and <code>relio ask</code> always operate on the current working directory.</li>
        </ul>

        <h2>Local files</h2>
        <ul>
          <li><code>.relio/project.relio</code>: unencrypted SQLite database with WAL mode.</li>
          <li><code>.relioignore</code>: optional ignore patterns read from the repository root during intake.</li>
          <li>Git hooks under the resolved hooks directory after <code>relio guard install</code>.</li>
          <li>Agent MCP and <code>SKILL.md</code> files only after explicit setup commands.</li>
        </ul>

        <h2 id="modes">Analysis modes</h2>
        <p>
          Precedence is <code>--analysis</code>, then <code>RELIO_ANALYSIS_MODE</code>, then <code>auto</code>. Accepted values: <code>auto</code>, <code>structural</code>, and <code>full</code>.
        </p>
        <div className="table-scroll">
          <table className="docs-table">
            <thead>
              <tr><th>Mode</th><th>Behavior</th></tr>
            </thead>
            <tbody>
              <tr><td><code>auto</code></td><td>Tree-sitter structural analysis plus TypeScript and Python semantic upgrades reported available by <code>relio doctor</code>.</td></tr>
              <tr><td><code>structural</code></td><td>Tree-sitter WASM only. Skips TypeScript program creation and Python/Pyright processes.</td></tr>
              <tr><td><code>full</code></td><td>Attempts all supplementary semantic engines and surfaces availability diagnostics cleanly without inventing results.</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          &ldquo;Semantic&rdquo; refers to compiler/AST passes, never background LLM enrichment. Commands accepting <code>--analysis</code>: <code>init</code>, <code>sync</code>, <code>watch</code>, <code>check</code>, and <code>serve</code>.
        </p>

        <h2>Environment variables</h2>
        <div className="table-scroll">
          <table className="docs-table">
            <thead>
              <tr><th>Variable</th><th>Effect</th></tr>
            </thead>
            <tbody>
              <tr><td><code>RELIO_ANALYSIS_MODE</code></td><td>Default analysis mode (<code>auto</code>, <code>structural</code>, or <code>full</code>); overridden by <code>--analysis</code>.</td></tr>
              <tr><td><code>RELIO_PYTHON_BIN</code></td><td>Explicit Python 3.8+ executable path; otherwise probes <code>python3</code> then <code>python</code>.</td></tr>
              <tr><td><code>RELIO_DISABLE_PYRIGHT</code></td><td>Set to <code>1</code> to skip bundled Pyright probing.</td></tr>
              <tr><td><code>RELIO_AI_URL</code></td><td>Optional OpenAI-compatible chat completions URL (validated via <code>URL.canParse</code>). Used only on explicit chat requests.</td></tr>
              <tr><td><code>RELIO_AI_MODEL</code></td><td>Model identifier sent with optional chat requests. Both URL and model must be set to leave local-search mode.</td></tr>
              <tr><td><code>RELIO_AI_KEY</code></td><td>Optional bearer token attached only to explicit chat requests.</td></tr>
              <tr><td><code>RELIO_AI_TIMEOUT_MS</code></td><td>Chat timeout in ms (clamped <code>100</code> to <code>60000</code>, default <code>12000</code>).</td></tr>
              <tr><td><code>RELIO_AI_REASONING_EFFORT</code></td><td>Optional string forwarded to compatible endpoints.</td></tr>
              <tr><td><code>RELIO_GUARD_RUNNING</code></td><td>Internal guard recursion marker set by generated Git hooks.</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="serve">Explorer loopback address</h2>
        <p>
          <code>relio serve</code> binds strictly to <code>127.0.0.1</code>. Use <code>--port N</code> (0 to 65535) or omit for ephemeral port <code>0</code>. Pass <code>--no-open</code> to skip opening a browser. There is no public-bind flag.
        </p>
      </>
    ),
  },

  commands: {
    slug: 'commands',
    title: 'Commands',
    metaTitle: 'Commands | Relio Docs',
    description: 'Complete CLI command reference verified against src/cli.mjs.',
    prev: { href: '/docs/configuration', label: 'Configuration' },
    next: { href: '/docs/architecture', label: 'Architecture' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Commands</p>
        <h1>Command reference</h1>
        <p>
          Verified against <code>node bin/relio.js --help</code> and <code>src/cli.mjs</code>. There is no <code>relio analyze</code> command; use <code>init</code> and <code>sync</code>. Invalid options print <code>relio: ...</code> and exit <code>1</code>, except <code>check</code>, which exits <code>2</code> on usage or analysis errors.
        </p>
        <p>
          Value flags: <code>--revision</code>, <code>--depth</code>, <code>--edges</code>, <code>--port</code>, <code>--analysis</code>, <code>--base</code>, <code>--target</code>, <code>--client</code>, and <code>--scope</code>.
        </p>

        {[
          {
            id: 'init',
            name: 'relio init',
            syn: 'relio init [directory] [--analysis auto|structural|full]',
            body: (
              <p>Creates <code>.relio/project.relio</code>, indexes the working tree, and prints <code>Initialized Relio in &lt;path&gt;</code>. Never modifies repository source files.</p>
            ),
          },
          {
            id: 'status',
            name: 'relio status',
            syn: 'relio status [directory]',
            body: (
              <p>Read-only summary. Exits <code>1</code> if uninitialized; otherwise prints saved revisions, 7-char Git HEAD, node/edge counts, unresolved count, service names, last sync timestamp, freshness, Git guard state, chat provider mode, active engines, and node type histogram.</p>
            ),
          },
          {
            id: 'doctor',
            name: 'relio doctor',
            syn: 'relio doctor [directory]',
            body: (
              <p>Read-only runtime probe reporting Tree-sitter WASM, bundled TypeScript Compiler API, Python 3.8+, Pyright availability, and AI chat config status.</p>
            ),
          },
          {
            id: 'sync',
            name: 'relio sync',
            syn: 'relio sync [directory] [--analysis auto|structural|full]',
            body: (
              <p>Rebuilds the working-tree graph in an initialized database and prints <code>Indexed N nodes and M edges in &lt;path&gt;</code>.</p>
            ),
          },
          {
            id: 'watch',
            name: 'relio watch',
            syn: 'relio watch [directory] [--analysis auto|structural|full]',
            body: (
              <p>Continuously watches the repository and updates the graph on change until <code>SIGINT</code> or <code>SIGTERM</code>.</p>
            ),
          },
          {
            id: 'history',
            name: 'relio history',
            syn: 'relio history [limit] [directory]',
            body: (
              <p>Records and prints full Git commit SHAs newest-first. Default limit is <code>20</code> (must be a non-negative integer; <code>0</code> allowed).</p>
            ),
          },
          {
            id: 'impact',
            name: 'relio impact',
            syn: 'relio impact <symbol> [--revision SHA] [--depth N] [--edges a,b] [--tests] [--scope all|production] [--json]',
            body: (
              <p>Traces reverse/forward impact paths from <code>&lt;symbol&gt;</code> in the current working directory’s saved graph (default revision <code>WORKTREE</code>). <code>--scope production</code> excludes test, fixture, mock, and script files.</p>
            ),
          },
          {
            id: 'check',
            name: 'relio check',
            syn: 'relio check [directory] [--staged] [--incoming] [--pre-push] [--explain] [--json] [--strict] [--base REV] [--target REV] [--analysis auto|structural|full]',
            body: (
              <ul>
                <li>Compares <code>HEAD -&gt; WORKTREE</code> by default, or <code>--staged</code> (<code>HEAD -&gt; INDEX</code>), <code>--incoming</code>, <code>--pre-push</code>, or explicit <code>--base</code> / <code>--target</code>.</li>
                <li><code>--explain</code> adds consumer locations and remediation steps; <code>--json</code> emits v1 JSON report.</li>
                <li><code>--strict</code> exits <code>1</code> when CRITICAL or HIGH breaking findings exist (advisory mode exits <code>0</code>).</li>
              </ul>
            ),
          },
          {
            id: 'guard',
            name: 'relio guard',
            syn: 'relio guard <install|status|uninstall> [directory] [--strict] [--pre-push] [--json]',
            body: (
              <p>Installs, inspects, or cleanly uninstalls pre-commit (and optional <code>--pre-push</code>) Git hook wrappers while composing with existing shell hooks. Refuses global <code>core.hooksPath</code>, tracked hooks, hook managers, and non-shell shebangs.</p>
            ),
          },
          {
            id: 'test',
            name: 'relio test',
            syn: 'relio test [directory] [--affected] [--staged] [--json] [--base REV] [--target REV]',
            body: (
              <p>Lists statically linked test files and runnable commands for the selected diff without executing tests. (<code>--affected</code> is accepted in synopsis; every <code>relio test</code> invocation reports affected tests.)</p>
            ),
          },
          {
            id: 'diff',
            name: 'relio diff',
            syn: 'relio diff <revA> <revB> [directory] [--explain] [--json]',
            body: (
              <p>Produces the change-intelligence report between two required Git revisions (no <code>--strict</code> exit behavior).</p>
            ),
          },
          {
            id: 'ask',
            name: 'relio ask',
            syn: 'relio ask "What did I just change and what could break?"',
            body: (
              <p>Answers one architecture or change question against the current working directory using deterministic local search (or configured <code>RELIO_AI_URL</code>).</p>
            ),
          },
          {
            id: 'chat',
            name: 'relio chat',
            syn: 'relio chat [directory]',
            body: (
              <p>Starts interactive terminal chat for an initialized repository with the same local-search default.</p>
            ),
          },
          {
            id: 'serve',
            name: 'relio serve',
            syn: 'relio serve [directory] [--port N] [--no-open] [--analysis auto|structural|full]',
            body: (
              <p>Starts the loopback-only HTTP + SSE Explorer server on <code>127.0.0.1</code> (default port <code>0</code>) until <code>SIGINT</code>/<code>SIGTERM</code>. Requires prior <code>relio init</code>.</p>
            ),
          },
          {
            id: 'mcp',
            name: 'relio mcp',
            syn: 'relio mcp [directory]',
            body: (
              <p>Starts the newline-delimited JSON-RPC 2.0 stdio MCP server for one repository. Works before <code>relio init</code> with zero automatic indexing on connect.</p>
            ),
          },
          {
            id: 'integrations',
            name: 'relio integrations',
            syn: 'relio integrations [list|setup|remove] [directory] [--client <name>] [--scope user|project|all] [--dry-run] [--yes] [--json]',
            body: (
              <p>Detects, previews, configures, or removes MCP entries for <code>codex</code>, <code>claude-code</code>, <code>opencode</code>, <code>cursor</code>, <code>antigravity</code>, and <code>copilot</code> with <code>.bak</code> backups and explicit confirmation (or <code>--yes</code>).</p>
            ),
          },
          {
            id: 'skills',
            name: 'relio skills',
            syn: 'relio skills [list|print|install|remove] [directory] [--client <name>] [--scope project|user|all] [--dry-run] [--yes] [--generic] [--json]',
            body: (
              <p>Lists, prints (including portable <code>--generic</code> Markdown), installs, or removes Relio-marked <code>SKILL.md</code> workflow files.</p>
            ),
          },
        ].map((cmd) => (
          <section key={cmd.id} id={cmd.id} className="cmd-card">
            <h2>{cmd.name}</h2>
            <pre className="cmd-synopsis"><code>{cmd.syn}</code></pre>
            {cmd.body}
          </section>
        ))}
      </>
    ),
  },

  architecture: {
    slug: 'architecture',
    title: 'Architecture',
    metaTitle: 'Architecture | Relio Docs',
    description: 'Indexing pipeline, schema node groups, edge direction, change intelligence, Git guards, and Explorer.',
    prev: { href: '/docs/commands', label: 'Commands' },
    next: { href: '/docs/mcp-integrations', label: 'MCP & integrations' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Architecture</p>
        <h1>Architecture and the graph</h1>
        <p>
          Relio turns a Git working tree into a versioned SQLite graph consumed by the CLI, the loopback Explorer, and the stdio MCP server. Semantic passes rely on compiler and AST engines, not language models.
        </p>

        <h2>Indexing pipeline</h2>
        <ol>
          <li><strong>Intake:</strong> Lists Git-eligible files, skips secrets and lockfiles, and applies <code>.relioignore</code>.</li>
          <li><strong>Application discovery:</strong> Groups manifests and entry points into root and nested services, workers, CLIs, and libraries.</li>
          <li><strong>Tree-sitter parse:</strong> Parses JS, TS, JSX, TSX, and Python into structural declarations and imports.</li>
          <li><strong>Semantic upgrades:</strong> In <code>auto</code>/<code>full</code>, runs bundled TypeScript Compiler API and available Python AST / symtable / Pyright resolution.</li>
          <li><strong>Domain detectors:</strong> Emits routes, middleware, HTTP calls, databases, Redis/Mongo/Qdrant storage, async queues, tests, and infra edges.</li>
          <li><strong>Validation &amp; storage:</strong> Persists snapshots atomically in <code>.relio/project.relio</code> while preserving unresolved references instead of guessing.</li>
          <li><strong>Incremental sync:</strong> <code>relio sync</code> and <code>relio watch</code> update snapshots and fingerprints.</li>
        </ol>

        <h2>Node groups (<code>src/schema.mjs</code>)</h2>
        <ul>
          <li><strong>Structure:</strong> repository, workspace, application, service, file, entry point, package.</li>
          <li><strong>Language:</strong> function, class, method, interface, type alias, enum, decorator, validation schema.</li>
          <li><strong>Frontend:</strong> component, page, layout, hook, provider, store, server action, API client.</li>
          <li><strong>Backend:</strong> route, endpoint, router, controller, middleware, proxy, guard, external API, webhook, GraphQL operation.</li>
          <li><strong>Data:</strong> database, table, collection, model, column, migration, cache, storage bucket.</li>
          <li><strong>Async &amp; infra:</strong> queue, job, worker, event, topic, env var name, container, deployment, CI pipeline.</li>
          <li><strong>Tests &amp; history:</strong> test suite, test case, fixture, mock, commit, change set.</li>
        </ul>

        <h2>Edge propagation</h2>
        <p>
          Dependency edges (<code>calls</code>, <code>imports</code>, <code>reads_from</code>, <code>fetches</code>, <code>requests</code>) propagate in reverse from target to consumer; action edges (<code>protects</code>, <code>intercepts</code>, <code>migrates</code>) propagate forward. Containment edges (<code>contains</code>, <code>belongs_to</code>) never explode blast radius across unrelated siblings.
        </p>

        <h2 id="guards">Git guards</h2>
        <p>
          <code>relio guard install</code> adds a shell wrapper running <code>RELIO_GUARD_RUNNING=1 relio check --staged</code> (with <code>--strict</code> when requested, plus optional <code>--pre-push</code>). Existing shell hooks are preserved and composed; uninstall restores the original hook.
        </p>

        <h2 id="explorer">Explorer UI</h2>
        <p>
          <code>relio serve</code> serves the prebuilt Vite + WebGL2 Explorer on <code>127.0.0.1</code> with symbol search, service filters, Live Change Radar over SSE, Time Machine revision scrubbing, and Ask Relio AI (local search by default).
        </p>
      </>
    ),
  },

  'mcp-integrations': {
    slug: 'mcp-integrations',
    title: 'MCP & integrations',
    metaTitle: 'MCP & integrations | Relio Docs',
    description: 'Stdio MCP tools, pre-init behavior, and safe client configuration setup.',
    prev: { href: '/docs/architecture', label: 'Architecture' },
    next: { href: '/docs/skills', label: 'Skills' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / MCP &amp; integrations</p>
        <h1>MCP and coding-agent integrations</h1>
        <ul>
          <li><code>relio mcp</code> runs the stdio JSON-RPC 2.0 server (never edits config files).</li>
          <li><code>relio integrations</code> detects installed clients and writes MCP configs only after preview and confirmation (or <code>--yes</code>).</li>
          <li><code>relio skills</code> manages <code>SKILL.md</code> guidance separately (see <Link href="/docs/skills">Skills</Link>).</li>
        </ul>

        <h2>Pre-init behavior</h2>
        <p>
          <code>relio mcp</code> starts safely in an empty or uninitialized directory without indexing or calling an LLM on connect. <code>get_relio_status</code>, <code>initialize_relio</code>, and <code>analyze_repository</code> manage setup explicitly while read-only query tools require an indexed snapshot. All tools are scoped strictly to the target repository and never execute arbitrary shell commands.
        </p>

        <h2>14 MCP tools (<code>2024-11-05</code>)</h2>
        <div className="table-scroll">
          <table className="docs-table">
            <thead>
              <tr><th>Tool</th><th>Arguments</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td><code>get_relio_status</code></td><td>none</td><td>Initialization, graph presence, and status without indexing.</td></tr>
              <tr><td><code>initialize_relio</code></td><td>none</td><td>Creates <code>.relio/project.relio</code> without analyzing.</td></tr>
              <tr><td><code>analyze_repository</code></td><td><code>mode</code>, <code>force</code></td><td>Runs local parsers and saves the working-tree snapshot.</td></tr>
              <tr><td><code>search_symbols</code></td><td><code>query</code>, optional <code>type</code>, <code>limit</code></td><td>Substring search over names, ids, paths, and routes (cap 25).</td></tr>
              <tr><td><code>get_node</code></td><td><code>id</code>, optional <code>revision</code></td><td>Returns node details and neighborhood counts.</td></tr>
              <tr><td><code>get_dependencies</code></td><td><code>id</code>, optional <code>label</code>, <code>limit</code></td><td>Outgoing edges.</td></tr>
              <tr><td><code>get_dependents</code></td><td><code>id</code>, optional <code>label</code>, <code>limit</code></td><td>Incoming consumers.</td></tr>
              <tr><td><code>get_blast_radius</code></td><td><code>symbol</code>, optional <code>depth</code>, <code>scope</code>, <code>tests</code></td><td>Downstream impact paths.</td></tr>
              <tr><td><code>get_worktree_changes</code></td><td>optional <code>staged</code>, <code>incoming</code>, <code>base</code>, <code>target</code></td><td>Change-intelligence report.</td></tr>
              <tr><td><code>get_breaking_changes</code></td><td>optional <code>staged</code>, <code>incoming</code>, <code>base</code>, <code>target</code></td><td>CRITICAL, HIGH, and MEDIUM findings.</td></tr>
              <tr><td><code>get_affected_tests</code></td><td>optional <code>staged</code></td><td>Statically linked test files and suggested commands.</td></tr>
              <tr><td><code>compare_revisions</code></td><td><code>from</code>, <code>to</code></td><td>Compare two saved or Git revisions.</td></tr>
              <tr><td><code>get_service_map</code></td><td>none</td><td>Applications, services, workers, and cross-service edges.</td></tr>
              <tr><td><code>trace_request</code></td><td><code>routeOrSymbol</code></td><td>Callers, route handlers, and downstream services or storage nodes.</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Supported MCP clients</h2>
        <div className="table-scroll">
          <table className="docs-table">
            <thead>
              <tr><th>Client</th><th>Format</th><th>User config</th><th>Project config</th></tr>
            </thead>
            <tbody>
              <tr><td><code>codex</code></td><td>TOML <code>[mcp_servers.relio]</code></td><td><code>$CODEX_HOME/config.toml</code> or <code>~/.codex/config.toml</code></td><td><code>.codex/config.toml</code></td></tr>
              <tr><td><code>claude-code</code></td><td>JSON <code>mcpServers</code></td><td><code>$CLAUDE_CONFIG_DIR/.claude.json</code> or <code>~/.claude.json</code></td><td><code>.mcp.json</code></td></tr>
              <tr><td><code>opencode</code></td><td>JSON/JSONC <code>mcp.relio</code></td><td><code>$XDG_CONFIG_HOME/opencode/opencode.json</code> or <code>~/.config/opencode/opencode.json</code></td><td><code>opencode.json</code> / <code>.jsonc</code></td></tr>
              <tr><td><code>cursor</code></td><td>JSON/JSONC <code>mcpServers</code></td><td><code>~/.cursor/mcp.json</code></td><td><code>.cursor/mcp.json</code></td></tr>
              <tr><td><code>antigravity</code></td><td>JSON <code>mcpServers</code></td><td><code>~/.gemini/config/mcp_config.json</code></td><td>Unsupported (use user scope)</td></tr>
              <tr><td><code>copilot</code></td><td>JSON <code>mcpServers</code> / <code>servers</code></td><td><code>$COPILOT_HOME/mcp-config.json</code> or <code>~/.copilot/mcp-config.json</code></td><td><code>.vscode/mcp.json</code></td></tr>
            </tbody>
          </table>
        </div>

        <CodeBlock
          label="integrations examples"
          code={`relio integrations list\nrelio integrations setup --client cursor --scope project --dry-run\nrelio integrations setup --client cursor --scope project\nrelio integrations remove --client cursor --scope all`}
        />
      </>
    ),
  },

  skills: {
    slug: 'skills',
    title: 'Skills',
    metaTitle: 'Skills | Relio Docs',
    description: 'Install, print, or remove Relio SKILL.md workflow files across supported coding agents.',
    prev: { href: '/docs/mcp-integrations', label: 'MCP & integrations' },
    next: { href: '/docs/privacy', label: 'Privacy & limits' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Skills</p>
        <h1>Skills</h1>
        <p>
          A skill is a Markdown instruction file (<code>SKILL.md</code>) teaching an agent when to call Relio’s MCP tools and how to interpret results. Skills do not start the MCP server themselves. Relio tags managed files with an HTML marker comment so <code>remove</code> never deletes hand-written skills.
        </p>

        <CodeBlock
          label="skills commands"
          code={`relio skills list\nrelio skills print\nrelio skills print --generic\nrelio skills install --client codex --scope project\nrelio skills remove --client codex --scope all`}
        />

        <h2>Skill paths per client</h2>
        <div className="table-scroll">
          <table className="docs-table">
            <thead>
              <tr><th>Client</th><th>Project path</th><th>User path</th></tr>
            </thead>
            <tbody>
              <tr><td><code>codex</code></td><td><code>.agents/skills/relio/SKILL.md</code></td><td><code>~/.agents/skills/relio/SKILL.md</code></td></tr>
              <tr><td><code>claude-code</code></td><td><code>.claude/skills/relio/SKILL.md</code></td><td><code>$CLAUDE_CONFIG_DIR/skills/relio/SKILL.md</code> or <code>~/.claude/skills/relio/SKILL.md</code></td></tr>
              <tr><td><code>opencode</code></td><td><code>.opencode/skills/relio/SKILL.md</code></td><td><code>$XDG_CONFIG_HOME/opencode/skills/relio/SKILL.md</code></td></tr>
              <tr><td><code>cursor</code></td><td><code>.cursor/skills/relio/SKILL.md</code></td><td><code>~/.cursor/skills/relio/SKILL.md</code></td></tr>
              <tr><td><code>antigravity</code></td><td><code>.agents/skills/relio/SKILL.md</code></td><td><code>~/.gemini/config/skills/relio/SKILL.md</code></td></tr>
              <tr><td><code>copilot</code></td><td><code>.github/skills/relio/SKILL.md</code></td><td><code>$COPILOT_HOME/skills/relio/SKILL.md</code> or <code>~/.copilot/skills/relio/SKILL.md</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Use <code>relio skills print --generic</code> when you want a portable snippet to paste directly into <code>AGENTS.md</code> or <code>CLAUDE.md</code>.
        </p>
      </>
    ),
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy & limits',
    metaTitle: 'Privacy & limits | Relio Docs',
    description: 'Local-first storage, secret intake exclusion, sanitization, opt-in chat, and static analysis boundaries.',
    prev: { href: '/docs/skills', label: 'Skills' },
    next: { href: '/docs/troubleshooting', label: 'Troubleshooting' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Privacy &amp; limits</p>
        <h1>Privacy and limitations</h1>
        <p>
          Core graph indexing, contract checking, Explorer serving, and deterministic search run locally on your machine. Optional remote AI chat and connected MCP clients follow the endpoints and client policies you choose.
        </p>

        <h2>What stays local</h2>
        <ul>
          <li>Tree-sitter, TypeScript Compiler API, Python AST/symtable, and Pyright passes.</li>
          <li>The unencrypted SQLite database at <code>.relio/project.relio</code> (ignored via <code>.relio/.gitignore</code>).</li>
          <li>Git guard execution and deterministic <code>relio ask</code> / <code>relio chat</code> local search.</li>
          <li>The Explorer server on <code>127.0.0.1</code> only.</li>
        </ul>

        <h2>Secret exclusion &amp; sanitization</h2>
        <p>
          Intake excludes <code>.env</code> and <code>.env*</code> files (scanning only <code>.env.example</code> / <code>.env.sample</code> / <code>.env.template</code> for uppercase variable names), private keys, certificates, keystores, and credential files like <code>.npmrc</code>. Sanitization strips URL userinfo, fragments, query parameter values, Bearer/Basic headers, and connection-string passwords across snapshots, HTTP APIs, and MCP outputs.
        </p>

        <h2>Optional remote chat &amp; MCP</h2>
        <ul>
          <li><strong>Remote chat:</strong> Activated only when you explicitly invoke <code>ask</code>, <code>chat</code>, or Explorer Ask AI with both <code>RELIO_AI_URL</code> and <code>RELIO_AI_MODEL</code> set. Failures fall back cleanly to local search.</li>
          <li><strong>MCP:</strong> Exposes structured JSON tool results for one repository to your connected client; does not execute arbitrary shell commands.</li>
        </ul>

        <h2>Static analysis boundaries</h2>
        <ul>
          <li>Unresolved dynamic calls, reflection, and runtime-constructed URLs stay listed in <code>unresolved</code> rather than guessed.</li>
          <li>Same-file Express/Next response helpers are traced up to depth 3; imported helpers, computed calls, and dynamic spreads remain marked dynamic.</li>
          <li><code>relio test</code> surfaces candidate test files without running your suite or claiming full behavioral coverage.</li>
          <li><code>relio check --strict</code> blocks CRITICAL and HIGH findings only. It complements rather than replaces tests and code review.</li>
        </ul>
      </>
    ),
  },

  troubleshooting: {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    metaTitle: 'Troubleshooting | Relio Docs',
    description: 'Resolve PATH issues, missing Git, stale snapshots, Python/Pyright probes, MCP reloads, and hook refusals.',
    prev: { href: '/docs/privacy', label: 'Privacy & limits' },
    next: { href: '/docs', label: 'Docs overview' },
    render: () => (
      <>
        <p className="crumbs"><Link href="/docs">Docs</Link> / Troubleshooting</p>
        <h1>Troubleshooting</h1>

        <h2><code>relio</code> command not found</h2>
        <p>
          Open a new shell after <code>npm install -g {SITE.packageName}</code> or <code>npm link</code>. Verify <code>npm prefix -g</code> and confirm <code>$(npm prefix -g)/bin</code> (macOS/Linux) or <code>npm prefix -g</code> (Windows) is on <code>PATH</code>. To run directly from a source clone without <code>PATH</code>, use <code>node bin/relio.js --help</code>.
        </p>

        <h2>Git is missing or not a repository</h2>
        <p>
          Confirm <code>git --version</code> succeeds in the same shell. History, diffs, guards, and HEAD comparisons require an initialized Git repository.
        </p>

        <h2>Not initialized or stale graph</h2>
        <CodeBlock label="refresh check" code={`relio status\nrelio sync\nrelio doctor`} />
        <p style={{ marginTop: '0.75rem' }}>
          <code>relio status</code> exits <code>1</code> until <code>relio init</code> runs. If freshness reports <code>pending changes detected</code>, run <code>relio sync</code>. If <code>relio serve</code> shows an Explorer build hint, run <code>npm run build:explorer</code> inside the Relio checkout.
        </p>

        <h2>Python or Pyright looks inactive</h2>
        <p>
          Run <code>relio doctor</code>. Structural Tree-sitter mode works without Python. To enable semantic Python upgrades, install Python 3.8+ as <code>python3</code> or set <code>RELIO_PYTHON_BIN</code>, ensure <code>RELIO_DISABLE_PYRIGHT</code> is unset, and run <code>relio sync --analysis auto</code>.
        </p>

        <h2>MCP client still uses an older config</h2>
        <p>
          Restart or reload your coding agent after running <code>relio integrations setup</code>. If setup refused an edit due to malformed JSON/TOML, fix the syntax error in that client file and preview again with <code>--dry-run</code>.
        </p>

        <h2>Guard refuses install or blocks a commit</h2>
        <CodeBlock label="inspect guard" code={`relio guard status\nrelio check --staged --explain\nrelio guard uninstall`} />
        <p style={{ marginTop: '0.75rem' }}>
          Refusal messages name the exact blocker (global <code>core.hooksPath</code>, tracked hook file, hook manager, or non-shell shebang); run <code>relio check --staged --strict</code> directly in those repositories.
        </p>
      </>
    ),
  },
};
