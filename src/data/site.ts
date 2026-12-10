const repo = 'https://github.com/duskfleet/duskfleet';
const docs = `${repo}/blob/main/docs`;

export const site = {
  name: 'Duskfleet',
  title: 'Duskfleet: A fleet of agents for your own machine · Claude Code, Copilot, Codex, Cursor',
  // Meta, OG and Twitter description: 155 characters or fewer.
  description:
    'Duskfleet runs Claude Code and other agent CLIs on your projects, unattended and on a schedule, and records every tool call and denial. Open source, MIT.',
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

// `id` is the faq_open event's `question` parameter: short, fixed, never the question text.
export const faq = [
  {
    id: 'api-key',
    q: 'Does it need an API key?',
    a: 'No. It spawns the agent CLI already logged in on your machine, whichever one the agent uses. Duskfleet never sees or stores credentials.',
  },
  {
    id: 'run-cost',
    q: 'What does a run cost?',
    a: "Whatever the CLI's provider charges for that session, nothing more. Claude Code runs are recorded with their cost in dollars and stop at a dollar budget per agent; Copilot, Codex and Cursor runs are recorded with their tokens, without a price.",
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
    id: 'other-clis',
    q: 'Does it work with Codex, Copilot or Cursor?',
    a: 'Yes. It runs four agent CLIs: Claude Code, GitHub Copilot CLI, Codex CLI and Cursor Agent CLI. Each agent picks one with harness: in its file; Claude Code is the default. One installed and logged in is enough.',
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
