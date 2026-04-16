import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'workflow-command-center',
    title: 'Workflow Command Center',
    type: 'Full-Stack SaaS',
    summary: 'A delivery operations platform that replaced fragmented tracking with one clearer execution workspace.',
    role: 'Product engineering, frontend architecture, reporting UX',
    problem:
      'Teams were managing updates across spreadsheets, chat, and disconnected dashboards.',
    solution:
      'Built a central workspace with structured tracking, automated updates, and clearer reporting.',
    result:
      'Made delivery progress easier to manage and easier for stakeholders to review.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind'],
    highlight: 'Shows the ability to turn messy operations into a usable product flow.',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'creator-analytics-hub',
    title: 'Creator Analytics Hub',
    type: 'Web App',
    summary: 'A content insights dashboard that makes campaign performance easier to read and act on.',
    role: 'Frontend implementation, dashboard UX, data visualization',
    problem:
      'Performance data lived across multiple platforms, making comparison slow and noisy.',
    solution:
      'Designed a focused workspace that grouped content by campaign and surfaced useful patterns faster.',
    result:
      'Turned scattered analytics into a cleaner decision tool for creative iteration.',
    stack: ['React', 'Vite', 'Firebase', 'Framer Motion', 'Charting'],
    highlight: "Shows the overlap between technical implementation and Lemi's creator mindset.",
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'service-api-platform',
    title: 'Service API Platform',
    type: 'Backend API',
    summary: 'A modular API foundation built for cleaner contracts and easier long-term maintenance.',
    role: 'Backend engineering, API design, service structuring',
    problem:
      'Endpoint behavior and validation patterns were inconsistent across the codebase.',
    solution:
      'Introduced reusable patterns for validation, error handling, and endpoint structure.',
    result:
      'Created a backend foundation that was easier to extend and maintain.',
    stack: ['Node.js', 'Express', 'REST API', 'PostgreSQL', 'Postman'],
    highlight: 'Demonstrates backend thinking and maintainable service design.',
    liveUrl: '#',
    repoUrl: '#',
  },
]
