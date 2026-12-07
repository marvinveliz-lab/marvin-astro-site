// All site content lives here so it is easy to edit without touching layout code.

export const site = {
  name: 'Marvin Veliz',
  role: 'WordPress Developer',
  title: 'Marvin Veliz — WordPress Developer',
  description:
    'WordPress Developer on the Care team at Seahawk Media. Hacked site recovery, security, performance and day-to-day maintenance for agency and hosting partners. Remote from Venezuela.',
  locale: 'en_US',
};

// TODO: replace these placeholders with your real details.
export const contact = {
  email: 'your.email@example.com',
  linkedin: 'https://www.linkedin.com/in/your-handle/',
  github: 'https://github.com/your-handle',
};

export const services = [
  {
    icon: 'shield-alert',
    title: 'Hacked site recovery',
    body: 'Malware cleanup the thorough way: fresh WordPress core, verified wp-content, backdoor hunting and file integrity checks over SSH and WP-CLI.',
    tags: ['Malware', 'Backdoors', 'WP-CLI'],
  },
  {
    icon: 'lock',
    title: 'Security & vulnerabilities',
    body: 'Patchstack-verified vulnerability reviews, 2FA and user account audits, and plugin hardening so the same hole is not used twice.',
    tags: ['Patchstack', '2FA', 'Hardening'],
  },
  {
    icon: 'gauge',
    title: 'Performance optimization',
    body: 'WP Rocket and caching setup, database cleanup and targeted fixes that move PageSpeed scores and real load times.',
    tags: ['WP Rocket', 'Caching', 'PageSpeed'],
  },
  {
    icon: 'refresh',
    title: 'Updates & maintenance',
    body: 'Weekly plugin, theme and core update rotations, staging-first QA and PHP upgrades without surprises in production.',
    tags: ['Updates', 'Staging', 'PHP'],
  },
  {
    icon: 'truck',
    title: 'Onboarding & migrations',
    body: 'Host-to-host migrations, backups and restores with UpdraftPlus and BlogVault, and monitoring setup in WP Maintain.',
    tags: ['Migrations', 'Backups', 'Monitoring'],
  },
  {
    icon: 'wrench',
    title: 'Forms, content & fixes',
    body: 'Gravity Forms and WPForms, Elementor and Gutenberg page work, WooCommerce tweaks and CheckView form testing.',
    tags: ['Forms', 'Elementor', 'WooCommerce'],
  },
] as const;

export const processSteps = [
  { title: 'Diagnose', body: 'Read-only investigation first: logs, file diffs, plugin state. No changes until the cause is confirmed.' },
  { title: 'Back up', body: 'A fresh, restorable backup before anything is touched.' },
  { title: 'Fix on staging', body: 'The change is applied and tested away from live traffic whenever possible.' },
  { title: 'Verify', body: 'Checked on the live site: functionality, forms, performance and security signals.' },
  { title: 'Document', body: 'A clear write-up in the task thread: what happened, what changed, what to watch.' },
] as const;

export const aiUses = [
  { title: 'Task triage', body: 'Turning long client requests into clear, ordered action items before I start.' },
  { title: 'Malware investigations', body: 'Analyzing SSH output, file listings and server logs to spot suspicious patterns faster.' },
  { title: 'Client-ready reports', body: 'Drafting precise technical reports that non-technical clients can actually follow.' },
  { title: 'Building things', body: 'Like this site, built with Claude Code and Astro in under an hour.' },
] as const;

export const caseStudies = [
  {
    label: 'Nonprofit · Malware',
    title: 'Hacked nonprofit site restored',
    problem: 'A nonprofit’s WordPress site was hacked and needed to be trusted again, fast.',
    work: ['Rebuilt on a clean WordPress core', 'Removed hidden backdoors', 'Hardened logins and admin access'],
    result: 'Back online the same day.',
  },
  {
    label: 'Healthcare · Shared hosting',
    title: 'Two clinic sites on one compromised hosting account',
    problem: 'Two clinic sites lived on the same hosting account, and the account itself was compromised.',
    work: ['Cleaned both sites', 'Cleaned the shared hosting account', 'Locked down access and credentials'],
    result: 'Both sites clean, with access tightened to prevent reinfection.',
  },
  {
    label: 'eCommerce · Performance',
    title: 'Slow WooCommerce store',
    problem: 'A WooCommerce store was loading slowly and frustrating shoppers.',
    work: ['Profiled server response and plugin load', 'Pinpointed the real bottlenecks', 'Applied targeted fixes, verified on staging'],
    result: 'Improved load times for shoppers.',
  },
] as const;

export const toolkit = [
  'WordPress', 'WP-CLI', 'SSH', 'cPanel', 'Cloudways', 'WP Engine', 'WP Maintain', 'Patchstack',
  'CheckView', 'WP Rocket', 'Gravity Forms', 'Elementor', 'WooCommerce', 'Yoast SEO', 'Cloudflare',
  'Slack', 'Claude Code', 'Astro',
] as const;
