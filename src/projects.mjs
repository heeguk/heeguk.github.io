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
//   period     optional; omitted from the page when unknown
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
    slug: 'redis-migration',
    category: 'reliability',
    title: 'Redis Cluster Migration',
    summary:
      'Migrated production Redis clusters without downtime using production workload replay, dual writes, and a runtime traffic switch.',
    company: 'NAVER Corporation',
    period: '2026',
    technologies: ['Redis', 'Java', 'Spring Boot', 'Load Testing'],
    outcomes: [
      { value: '200K ops/s', label: 'Redis workload replayed for capacity validation' },
      { value: 'Zero', label: 'downtime during the migration' },
    ],
    challenge:
      'Replacing production Redis infrastructure required validating its capacity under real workloads while maintaining service availability. ' +
      'Conventional load testing could not generate the required traffic volume, and the migration needed an immediate rollback mechanism.',
    approach: [
      {
        title: 'Production workload replay',
        text: 'Built batch-based replay tools that reproduced production Redis traffic at approximately 200K operations per second, beyond what the existing Locust-based load testing could generate.',
      },
      {
        title: 'Dual writes',
        text: 'Implemented dual writes to keep the old and new Redis clusters updated throughout the migration.',
      },
      {
        title: 'Runtime read switch',
        text: 'Implemented a runtime switch with old-only, dual-read, and new-only modes, enabling a controlled read cutover and immediate rollback without redeploying applications.',
      },
      {
        title: 'Rollback and capacity revalidation',
        text: 'When the new clusters could not handle the production read workload during the first cutover, read traffic was switched back to the old clusters immediately. The cutover was completed after hardware upgrades and renewed capacity validation.',
      },
    ],
    outcome:
      'Completed the Redis migration without service downtime. The runtime switch enabled an immediate rollback when the new infrastructure hit capacity limits, so the migration could be completed safely after hardware upgrades.',
    figures: [{ diagram: 'redis-migration.svg', label: 'Migration mechanism' }],
  },
  {
    slug: 'kafka-resync',
    category: 'distributed',
    title: 'Kafka Resync Pipeline',
    summary: 'Designed a Kafka pipeline for large-scale product resynchronization without disrupting real-time updates.',
    company: 'NAVER Corporation',
    period: '2026',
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
    slug: 'ai-code-review',
    category: 'productivity',
    title: 'AI-Powered Code Review',
    summary: 'Built an automated AI code reviewer that applies team-specific engineering guidelines to pull requests.',
    company: 'NAVER Corporation',
    period: 'Dec 2024 – Mar 2025',
    technologies: ['GitHub Actions', 'LLM APIs'],
    outcomes: [
      { value: '~40%', label: 'fewer human-authored review comments per PR' },
      { value: '21 → 13', label: 'average human-authored review comments per PR' },
    ],
    challenge:
      'A four-engineer team maintaining many production services faced a growing code review bottleneck. ' +
      'Many team-specific engineering guidelines relied on human judgment and were difficult to enforce through conventional static checks.',
    approach: [
      {
        title: 'Context-aware review',
        text: 'Built a review pipeline that sends pull request diffs, relevant repository context, and team-specific engineering guidelines to an LLM.',
      },
      {
        title: 'CI-integrated automation',
        text: 'Integrated the reviewer into GitHub Actions, automatically posting findings as pull request comments within the team’s existing review workflow.',
      },
      {
        title: 'Guideline-based review',
        text: 'Extended automated review beyond static checks by applying written engineering guidelines to flag potential bugs, mistakes, and guideline violations.',
      },
    ],
    outcome:
      'Human-authored review comments per pull request decreased by about 40% after the tool was introduced, so engineers had fewer comments to write. Other teams subsequently adopted the same approach.',
    figures: [{ diagram: 'ai-code-review.svg', label: 'Review workflow' }],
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

// Projects previewed on Home, in this order.
export const homeProjects = ['multi-region', 'kafka-resync', 'ai-code-review'];

// Projects in sidebar order (category order first, then data order).
export function orderedProjects() {
  return categories.flatMap((c) => projects.filter((p) => p.category === c.id));
}
