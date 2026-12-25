/*
 * `year` and optional `month` are archive labels. For public repositories they
 * reflect the repository creation date, not necessarily when engineering work
 * began or finished. Kasparro and CYPHER are 2025 as confirmed by the owner.
 *
 * `featured: true` controls homepage inclusion. Add new entries with featured
 * false by default, then explicitly curate the homepage.
 */
export const projects = [
  {
    slug: 'brisknet',
    title: 'BriskNet',
    year: 2026,
    month: 'Apr',
    repositoryCreatedAt: '2026-04-12',
    yearBasis: 'repository-created',
    summary: 'A user-space packet-processing experiment focused on UDP datapaths, batching, zero-copy buffers, and reducing syscall overhead.',
    technologies: ['Linux', 'Networking', 'C', 'Packet Processing'],
    repository: 'https://github.com/shuraih775/brisknet',
    featured: true,
    featuredOrder: 1,
  },
  {
    slug: 'memory-allocator',
    title: 'Memory Allocator',
    year: 2026,
    month: 'Apr',
    repositoryCreatedAt: '2026-04-15',
    yearBasis: 'repository-created',
    summary: 'A custom allocator exploring pool allocation, free lists, allocation latency, fragmentation, and cache locality.',
    technologies: ['C++', 'Memory Management', 'Benchmarking'],
    repository: 'https://github.com/shuraih775/pool-memalloc',
    featured: false,
  },
  {
    slug: 'lfqueue',
    title: 'LFQueue — Lock-Free Queue',
    year: 2026,
    month: 'Feb',
    repositoryCreatedAt: '2026-02-24',
    yearBasis: 'repository-created',
    summary: 'A bounded single-producer, single-consumer lock-free queue using atomic operations and acquire-release semantics.',
    technologies: ['C++', 'Atomics', 'Concurrency'],
    repository: 'https://github.com/shuraih775/LFQueue',
    featured: true,
    featuredOrder: 2,
  },
  {
    slug: 'kasparro',
    title: 'Kasparro',
    year: 2025,
    month: null,
    yearBasis: 'owner-confirmed',
    summary: 'A fault-tolerant data-ingestion service with idempotent processing and checkpoint-based recovery.',
    technologies: ['Python', 'PostgreSQL', 'Asynchronous Systems'],
    repository: 'https://github.com/shuraih775/kasparro-backend-Mohammed-Shuraih-Shaikh',
    featured: false,
  },
  {
    slug: 'cypher',
    title: 'CYPHER',
    year: 2025,
    month: null,
    yearBasis: 'owner-confirmed',
    summary: 'A distributed crawler and analysis project combining concurrent workers, Redis coordination, and language-model-assisted classification.',
    technologies: ['Go', 'Redis', 'NLP', 'Distributed Systems'],
    repository: null,
    featured: false,
  },
  {
    slug: 'studycollab',
    title: 'StudyCollab',
    year: 2025,
    month: 'Nov',
    repositoryCreatedAt: '2025-11-14',
    yearBasis: 'repository-created',
    summary: 'A real-time collaboration system built around WebSockets, persistent storage, and service observability.',
    technologies: ['Go', 'PostgreSQL', 'WebSockets', 'OpenTelemetry', 'Next.js'],
    repository: 'https://github.com/shuraih775/Study-Colab',
    featured: true,
    featuredOrder: 3,
  },
  {
    slug: 'reverie-facade',
    title: 'Reverie Facade',
    year: 2025,
    month: 'Aug',
    repositoryCreatedAt: '2025-08-22',
    yearBasis: 'repository-created',
    summary: 'An AI-assisted mobile application for tracking daydreaming patterns, planning, and reflecting on personal triggers.',
    technologies: ['React Native', 'Express', 'MongoDB'],
    repository: 'https://github.com/shuraih775/The-ReverieFacade-App',
    featured: false,
  },
  {
    slug: 'college-bookmart',
    title: 'College BookMart',
    year: 2024,
    month: 'Aug',
    repositoryCreatedAt: '2024-08-31',
    yearBasis: 'repository-created',
    summary: 'A bookstore operations application covering inventory, revenue tracking, and automated printing workflows.',
    technologies: ['MERN', 'QZ Tray', 'Razorpay API'],
    repository: 'https://github.com/shuraih775/College-Bookmart',
    featured: false,
  },
  {
    slug: 'fast-style-transfer',
    title: 'Fast Style Transfer',
    year: 2024,
    month: 'Mar',
    repositoryCreatedAt: '2024-03-19',
    yearBasis: 'repository-created',
    summary: 'An image-stylisation experiment using texture networks to explore fast neural style transfer.',
    technologies: ['Python', 'TensorFlow', 'Deep Learning'],
    repository: 'https://github.com/shuraih775/Fast-Style-Transfer',
    featured: false,
  },
  {
    slug: 'gym-website',
    title: 'Gym Website',
    year: 2024,
    month: 'Mar',
    repositoryCreatedAt: '2024-03-14',
    yearBasis: 'repository-created',
    summary: 'An early website project presenting gym services, membership options, and a straightforward browser experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repository: 'https://github.com/shuraih775/Gym-website',
    featured: false,
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => (a.featuredOrder || 999) - (b.featuredOrder || 999));

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectYears() {
  return [...new Set(projects.map((project) => project.year).filter(Boolean))]
    .sort((a, b) => b - a);
}
