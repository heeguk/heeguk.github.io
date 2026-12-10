// Project content. To add a project: append an entry to `projects` with an existing
// (or new) `category` id, optionally add SVGs under src/diagrams/, then run `npm run build`.
// Sidebar order follows `categories`, then the order of entries within each category.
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
    summary:
      'Migrated our backend from a single cluster to three clusters across multiple regions so that it could keep serving customers through data center failures.',
    company: 'NAVER Corporation',
    period: '2023 – 2024',
    technologies: ['Kubernetes', 'Redis', 'Kafka', 'Elasticsearch'],
    outcomes: [
      { value: '~100K', label: 'API RPS on one surviving cluster in failure tests' },
      { value: 'Zero', label: 'downtime during the migration' },
    ],
    problem: [
      'After a major data center outage in Korea, our team needed an architecture that could keep serving customers when a data center failed. ' +
        'All of our services ran in a single cluster, so there was nothing to fail over to.',
    ],
    design: [
      'For stateless applications, I designed a gradual migration from one cluster to two, and then to three. ' +
        'For stateful infrastructure (Redis, Kafka, and Elasticsearch), I designed a direct migration from one cluster to three, avoiding the risk of migrating data twice.',
      'I also measured throughput and replication lag, and ran failure tests with two of the three clusters down.',
    ],
    result: [
      'We completed the migration without downtime. In failure tests, a single surviving cluster handled about 100K API RPS with the other two clusters down. ' +
        'This verified API serving capacity, not full write availability for every stateful system.',
    ],
    figures: [
      {
        diagram: 'multi-region-migration.svg',
        label: 'Topology',
        caption:
          'Stateless applications scaled out incrementally from one cluster to three. Stateful infrastructure moved directly from one cluster to three, skipping the intermediate two-cluster state so data was migrated only once.',
      },
      {
        diagram: 'multi-region-failure-test.svg',
        label: 'Failure test',
        caption:
          'A failure test, not a production incident. It measured API serving capacity on the surviving cluster and replication lag separately; it does not claim full write availability for every stateful system.',
      },
    ],
  },
  {
    slug: 'kafka-resync',
    category: 'distributed',
    title: 'Kafka Resync Pipeline',
    summary:
      'Designed an event pipeline that handles large-scale product resyncs without delaying real-time product updates.',
    company: 'NAVER Corporation',
    period: '2025',
    technologies: ['Kafka', 'Apache NiFi', 'MongoDB', 'Java', 'Spring Boot'],
    outcomes: [
      { value: '10K/s', label: 'combined real-time and resync events processed' },
      { value: 'No added', label: 'real-time processing lag during resyncs' },
    ],
    problem: [
      'Our consumer applications apply product updates from Kafka to MongoDB. Large-scale resyncs could overwhelm these consumers and delay real-time updates. ' +
        'Our timestamp-based processing could also reject valid resync events, because a resync does not change a product’s original modification timestamp.',
    ],
    design: [
      'I proposed separate Kafka topics for real-time and resync events on the publishing side, so the resync publishing rate could be controlled independently. ' +
        'Apache NiFi merges both into a single topic partitioned by product ID, so events for each product are processed sequentially.',
      'In the consumer, I implemented separate processing logic for each event type, using modification and resync timestamps to apply valid resyncs without overwriting newer product updates.',
    ],
    result: [
      'Large-scale resyncs no longer competed with real-time updates: we processed 10K combined events per second with no increase in real-time processing lag.',
    ],
    figures: [
      {
        diagram: 'kafka-resync.svg',
        label: 'Event flow',
        caption:
          'One consumer application reads the merged topic. Because the topic is partitioned by product ID, events for a product are applied in order, by the logic that matches their type.',
      },
    ],
  },
  {
    slug: 'log-triage',
    category: 'productivity',
    title: 'AI-Powered Log Triage',
    summary:
      'Built an AI agent that automates daily production log analysis across more than ten services.',
    company: 'NAVER Corporation',
    period: '2026',
    technologies: ['Claude Code', 'GitHub Actions', 'Jira'],
    outcomes: [
      { value: '10+', label: 'services analyzed' },
      { value: 'Daily', label: 'automated analysis and report' },
      { value: 'Jira', label: 'tickets created automatically for critical findings' },
    ],
    problem: [
      'Our services produced more warning logs than the team could review manually. ' +
        'Important production issues were hard to spot among recurring warnings that were already known to be harmless.',
    ],
    design: [
      'I built a Claude Code agent that runs daily through GitHub Actions. It analyzes production logs using a version-controlled knowledge base, publishes a report, and automatically creates Jira tickets for critical findings.',
      'Engineers update the knowledge base through pull requests based on their previous decisions and feedback, so the triage criteria change only through team review.',
    ],
    result: [
      'The team could filter out recurring harmless warnings and focus on new issues that required attention.',
    ],
    figures: [
      {
        diagram: 'log-triage.svg',
        label: 'Daily workflow',
        caption:
          'The agent reads the knowledge base but never edits it. Engineers change it through reviewed pull requests.',
      },
    ],
  },
];

// Projects in sidebar order (category order first, then data order).
export function orderedProjects() {
  return categories.flatMap((c) => projects.filter((p) => p.category === c.id));
}
