// Project content. To add a project: append an entry to `projects` with an existing
// (or new) `category` id, optionally add SVGs under src/diagrams/, then run `npm run build`.
// Sidebar order follows `categories`, then the order of entries within each category.
//
// Case study fields:
//   summary    one sentence under the title
//   outcomes   key metrics, shown in the Outcome row below the narrative
//   challenge  one or two sentences: what the problem was and why it mattered
//   approach   2–4 personal contributions, each { title, text }
//   outcome    short narrative: what was achieved and why it mattered
//   figures    diagrams; caption is optional
// Strings may contain trusted inline HTML.

export const categories = [
  { id: 'reliability', title: 'Infrastructure & Reliability' },
  { id: 'distributed', title: 'Distributed Systems' },
  { id: 'productivity', title: 'Engineering Productivity' },
];

export const projects = [
  {
    slug: 'multi-region',
    category: 'reliability',
    title: 'Multi-Region Migration',
    summary: 'Migrated production backend systems to a multi-region, three-cluster architecture without downtime.',
    company: 'NAVER Corporation',
    period: '2023 – 2024',
    technologies: ['Kubernetes', 'Redis', 'Kafka', 'Elasticsearch'],
    outcomes: [
      { value: '~100K', label: 'API RPS on one surviving cluster in failure testing' },
      { value: 'Zero', label: 'downtime during the migration' },
    ],
    challenge:
      'A major data center outage in Korea highlighted the limitations of our existing architecture and the need for cross-region fault tolerance.',
    approach: [
      {
        title: 'Incremental application migration',
        text: 'Designed a gradual migration for stateless applications, from one cluster to two, then three.',
      },
      {
        title: 'Direct infrastructure migration',
        text: 'Designed a direct migration to the target topology for stateful infrastructure, avoiding repeated data migrations.',
      },
      {
        title: 'Performance and failure validation',
        text: 'Measured throughput and replication lag, and ran failure tests with two clusters unavailable.',
      },
    ],
    outcome:
      'Completed the migration without downtime. Failure testing confirmed that a single surviving cluster could sustain the team’s full production-scale API traffic.',
    figures: [
      { diagram: 'multi-region-migration.svg', label: 'Topology' },
      { diagram: 'multi-region-failure-test.svg', label: 'Failure test', caption: 'Test scenario, not a production incident.' },
    ],
  },
  {
    slug: 'kafka-resync',
    category: 'distributed',
    title: 'Kafka Resync Pipeline',
    summary: 'Designed a Kafka pipeline for large-scale product resynchronization without disrupting real-time updates.',
    company: 'NAVER Corporation',
    period: '2025',
    technologies: ['Kafka', 'Apache NiFi', 'MongoDB', 'Java', 'Spring Boot'],
    outcomes: [
      { value: '10K/s', label: 'combined real-time and resync events' },
      { value: 'No increase', label: 'in real-time processing lag during resyncs' },
    ],
    challenge:
      'Schema changes required bulk resynchronization of product data without disrupting real-time updates. ' +
      'Existing timestamp validation could also reject valid resync events because their original modification timestamps remained unchanged.',
    approach: [
      {
        title: 'Independent rate control',
        text: 'Introduced separate publishing topics for real-time and resync events, so the resync publishing rate could be controlled independently.',
      },
      {
        title: 'Per-product ordering',
        text: 'Merged both streams through Apache NiFi into a single Kafka topic partitioned by product ID, preserving sequential processing for each product.',
      },
      {
        title: 'Timestamp-based processing',
        text: 'Implemented separate processing logic using modification and resync timestamps, applying valid resyncs without overwriting newer product data.',
      },
    ],
    outcome:
      'Schema-driven resyncs could run alongside real-time traffic, sustaining 10K combined events per second without increasing real-time processing lag.',
    figures: [{ diagram: 'kafka-resync.svg', label: 'Event flow' }],
  },
  {
    slug: 'log-triage',
    category: 'productivity',
    title: 'AI-Powered Log Triage',
    summary: 'Built an AI agent that automates daily production log analysis across more than ten services.',
    company: 'NAVER Corporation',
    period: '2026',
    technologies: ['Claude Code', 'GitHub Actions', 'Jira'],
    outcomes: [
      { value: '10+', label: 'services analyzed' },
      { value: 'Daily', label: 'automated analysis and report' },
      { value: 'Jira', label: 'tickets created automatically for critical findings' },
    ],
    challenge:
      'High volumes of recurring warnings made it difficult to identify actionable production issues through manual log reviews.',
    approach: [
      {
        title: 'Scheduled agent execution',
        text: 'Automated daily log collection and analysis using Claude Code, custom skills, and GitHub Actions.',
      },
      {
        title: 'Persistent operational knowledge',
        text: 'Built a version-controlled knowledge base of the team’s previous triage decisions.',
      },
      {
        title: 'Human-reviewed feedback loop',
        text: 'Enabled engineers to refine triage criteria through pull requests, assisted by a dedicated Claude Code skill.',
      },
      {
        title: 'Automated escalation',
        text: 'Published daily reports and created Jira tickets for critical findings.',
      },
    ],
    outcome: 'Filtered recurring harmless warnings, allowing engineers to focus on new issues that required attention.',
    figures: [
      {
        diagram: 'log-triage.svg',
        label: 'Daily workflow',
        caption: 'Knowledge base updates require engineer-reviewed pull requests.',
      },
    ],
  },
];

// Projects in sidebar order (category order first, then data order).
export function orderedProjects() {
  return categories.flatMap((c) => projects.filter((p) => p.category === c.id));
}
