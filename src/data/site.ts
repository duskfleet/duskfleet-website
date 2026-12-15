const repo = 'https://github.com/duskfleet/duskfleet';
const docs = `${repo}/blob/main/docs`;

export const site = {
  name: 'Duskfleet',
  title: 'Duskfleet: A fleet of agents for your own machine · Claude Code, Copilot, Codex, Cursor',
  // Meta, OG and Twitter description: 155 characters or fewer.
  description:
    'Duskfleet runs Claude Code, Copilot, Codex and Cursor agents on your own projects, unattended or on a schedule, and records every tool call. MIT.',
  // Alt text of og.png (Figma OG/1200x630, 197:20): describes the image, not the page.
  ogImageAlt:
    'The duskfleet logo and the tagline "A fleet of agents for your own machine." in light text on a dark background, with github.com/duskfleet/duskfleet below.',
  // README tagline, used as the JSON-LD description of the home page.
  tagline: 'A fleet of agents for your own machine',
  repo,
  // Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty string = analytics off.
  gaId: 'G-ZHNFJM5TPB',
  links: {
    releases: `${repo}/releases`,
    license: `${repo}/blob/main/LICENSE`,
    roadmap: `${repo}#status-and-roadmap`,
    docs: `${repo}#documentation`,
    docsAgents: `${docs}/agents.md`,
    docsSchedules: `${docs}/schedules.md`,
    docsMcp: `${docs}/mcp-server.md`,
    docsHowItWorks: `${docs}/how-it-works.md`,
    // Trailing slash: GitHub Pages serves /privacy/index.html and 301s /privacy.
    privacy: '/privacy/',
  },
};

/*
 * GA4 custom events (issue #5). Elements carry data-track="<event>" plus one
 * data-track-<param> attribute per parameter; the listener in Base.astro sends
 * them only once GA has loaded after Accept, and drops any value that is not in
 * its own allow-list. Keep that list, these types and the Privacy page in sync.
 */
export type Track =
  | { event: 'click_install_cta'; location: 'hero' | 'nav' }
  | { event: 'click_github'; location: 'hero' | 'cta' | 'header' | 'footer'; target: 'repo' | 'releases' | 'license' | 'issues' }
  | {
      event: 'click_docs';
      location: 'nav' | 'cta' | 'footer';
      doc: 'readme' | 'agents' | 'schedules' | 'mcp' | 'how-it-works' | 'cli' | 'configuration' | 'dashboard' | 'troubleshooting';
    };

/** Turns a Track into the data-track attributes the Base.astro listener reads. */
export const trackAttrs = (t?: Track): Record<string, string> => {
  if (!t) return {};
  const { event, ...params } = t;
  const attrs: Record<string, string> = { 'data-track': event };
  for (const [k, v] of Object.entries(params)) attrs[`data-track-${k}`] = v;
  return attrs;
};

export type NavLink = { label: string; href: string; external?: boolean; track?: Track };

export const nav: NavLink[] = [
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Docs', href: site.links.docs, external: true, track: { event: 'click_docs', location: 'nav', doc: 'readme' } },
];

export type Status = 'running' | 'review' | 'completed' | 'failed';

export const statusLabel: Record<Status, string> = {
  running: 'running',
  review: 'needs review',
  completed: 'completed',
  failed: 'failed',
};

export const verdicts: { status: Status; title: string; sub: string; subTone?: 'amber'; cost: string }[] = [
  { status: 'completed', title: 'Add retry to the fetch helper', sub: 'test-fixer · app · 4 turns', cost: '$0.07' },
  { status: 'review', title: 'Nightly dependency bump', sub: 'Bash(git push) denied · exit 0', subTone: 'amber', cost: '$0.42' },
  { status: 'failed', title: 'Migrate the config loader to zod', sub: 'context exhausted after 38 turns', cost: '$1.90' },
];

export type Tick = 'ok' | 'review' | 'skipped' | 'next';

export const week: { day: string; tick: Tick }[] = [
  { day: 'Mon', tick: 'ok' },
  { day: 'Tue', tick: 'ok' },
  { day: 'Wed', tick: 'review' },
  { day: 'Thu', tick: 'ok' },
  { day: 'Fri', tick: 'skipped' },
  { day: 'Sat', tick: 'ok' },
  { day: 'Sun', tick: 'next' },
];

export const weekLegend: { tick: Tick; label: string }[] = [
  { tick: 'ok', label: 'ran clean' },
  { tick: 'review', label: 'needs review' },
  { tick: 'skipped', label: 'skipped, busy until the next tick' },
  { tick: 'next', label: 'next' },
];

export const costRows = [
  { model: 'haiku', runs: '212', avg: '$0.03', total: '$6.36' },
  { model: 'sonnet', runs: '58', avg: '$0.31', total: '$17.98' },
  { model: 'opus', runs: '4', avg: '$2.10', total: '$8.40' },
];

export const costTotal = { model: 'All models', runs: '274', avg: '', total: '$32.74' };

// Number of tools the DuskFleet MCP server registers: used by the Features copy and the stats row.
export const mcpToolCount = 19;

export const stats = [
  { value: '3', label: 'runtime dependencies' },
  { value: String(mcpToolCount), label: 'MCP tools' },
  { value: '0', label: 'accounts to create' },
  { value: 'MIT', label: 'license, public repo' },
];

/*
 * Agent CLIs (harnesses) a run can execute, in the order of the Works with row (Figma
 * Site/HarnessChip 4514:3076). `available` shows the name alone; `next release` and `soon`
 * add the state word and a dashed outline, so a planned CLI is one value changed here.
 */
export type HarnessState = 'available' | 'next release' | 'soon';

export const harnesses: { name: string; state: HarnessState }[] = [
  { name: 'Claude Code', state: 'available' },
  { name: 'GitHub Copilot CLI', state: 'available' },
  { name: 'Codex CLI', state: 'available' },
  { name: 'Cursor Agent CLI', state: 'available' },
];

// `id` is the faq_open event's `question` parameter: short, fixed, never the question text.
export const faq = [
  {
    id: 'api-key',
    q: 'Does it need an API key?',
    a: 'No. It spawns the agent CLI already logged in on your machine: Claude Code with your Claude login, Copilot CLI with your GitHub login, Codex CLI with your Codex login, Cursor Agent CLI with your Cursor login. Duskfleet stores no credentials.',
  },
  {
    id: 'run-cost',
    q: 'What does a run cost?',
    a: "Whatever the CLI's provider charges for that session, nothing more. Claude Code reports each run's cost in dollars, which Duskfleet records and caps per agent. Copilot, Codex and Cursor report tokens only: their runs are recorded without a price and count against a monthly budget at their cap.",
  },
  {
    id: 'other-clis',
    q: 'Does it work with Codex or other agent CLIs?',
    a: 'Yes, with four, chosen per agent: Claude Code (the default), GitHub Copilot CLI, Codex CLI and Cursor Agent CLI. One line in the agent file, harness:, picks the CLI, and every one gets the same guards, budgets, schedules and review.',
  },
  {
    id: 'harness-diff',
    q: 'What differs from one CLI to another?',
    a: 'Three things. Tool rules: Claude Code, Copilot and Cursor each take their own rule syntax, Codex has a sandbox mode instead, and a field the CLI cannot honour is refused, never guessed. Cost: only Claude Code reports dollars and stops at a dollar budget; the other three are recorded with tokens and no price, and count against a budget at their cap. Linked agents: only Claude Code and Copilot can run an agent your project already defines.',
  },
  {
    id: 'host-vs-harness',
    q: 'Is the chat I talk to the same as the agent CLI?',
    a: 'No. Your chat (Claude Code, Claude Desktop, Cowork) talks to Duskfleet over MCP: it creates agents, starts runs and reads the results. The agent CLI is what each run executes. One chat can drive agents on different CLIs.',
  },
  {
    id: 'sandbox',
    q: 'Can an agent break out of its project?',
    a: 'File tools and Bash paths are confined to the project directory plus the extra directories you allow. Anything outside is denied and written to the log.',
  },
  {
    id: 'overlap',
    q: 'What happens if two schedules fire on the same project?',
    a: 'One run per project and one per agent at a time. The second tick is deferred, not queued: one pending fire, retried until the project is free or its next occurrence comes.',
  },
  {
    id: 'data',
    q: 'Where is my data?',
    a: "In the repo's data folder: one SQLite database and one JSONL log per run. Delete the folder and it is gone.",
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How it works', href: '#how' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Docs',
    links: [
      { label: 'Agents', href: site.links.docsAgents, external: true, track: { event: 'click_docs', location: 'footer', doc: 'agents' } },
      { label: 'Schedules', href: site.links.docsSchedules, external: true, track: { event: 'click_docs', location: 'footer', doc: 'schedules' } },
      { label: 'MCP server', href: site.links.docsMcp, external: true, track: { event: 'click_docs', location: 'footer', doc: 'mcp' } },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: site.repo, external: true, track: { event: 'click_github', location: 'footer', target: 'repo' } },
      // The roadmap is a section of the repo README, so it counts as the repo target.
      { label: 'Roadmap', href: site.links.roadmap, external: true, track: { event: 'click_github', location: 'footer', target: 'repo' } },
      { label: 'License', href: site.links.license, external: true, track: { event: 'click_github', location: 'footer', target: 'license' } },
      { label: 'Privacy', href: site.links.privacy },
    ],
  },
];
