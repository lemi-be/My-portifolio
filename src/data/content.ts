export type Project = {
  slug: string
  title: string
  type: string
  summary: string
  role: string
  problem: string
  solution: string
  result: string
  stack: string[]
  highlight: string
  liveUrl: string
  repoUrl: string
}

export type SocialPost = {
  slug: string
  title: string
  platform: string
  format: string
  creativeFocus: string
  metric: string
  link: string
}

export type ContactMethod = {
  label: string
  value: string
  href: string
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Content', href: '#content' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const projects: Project[] = [
  {
    slug: 'workflow-command-center',
    title: 'Workflow Command Center',
    type: 'Full-Stack SaaS',
    summary: 'A delivery operations platform designed to reduce manual follow-up and give teams one clean place to track execution.',
    role: 'Product engineering, frontend architecture, API integration, reporting UX',
    problem:
      'Operations teams were juggling updates across spreadsheets, chat threads, and fragmented dashboards, which made status reporting slow and error-prone.',
    solution:
      'Built a central workspace with structured job tracking, automated status flows, and a reporting layer that surfaced bottlenecks earlier.',
    result:
      'Created a more reliable operating rhythm for teams and a clearer decision-making view for stakeholders reviewing delivery progress.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind'],
    highlight: 'Proves Lemi can design a practical product flow and translate messy business operations into a cleaner system.',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'creator-analytics-hub',
    title: 'Creator Analytics Hub',
    type: 'Web App',
    summary: 'A content insights dashboard connecting campaign output to audience behavior in a way creators can actually act on.',
    role: 'Frontend implementation, dashboard UX, data visualization, interaction design',
    problem:
      'Creative performance data was scattered across platform dashboards, making it hard to compare formats, campaigns, and audience response quickly.',
    solution:
      'Designed a focused analytics workspace that groups content by campaign, highlights engagement patterns, and makes high-performing creative easier to identify.',
    result:
      'Turned noisy analytics into a readable decision tool that reflects both product thinking and an understanding of content strategy.',
    stack: ['React', 'Vite', 'Firebase', 'Framer Motion', 'Charting'],
    highlight: 'Shows the overlap between technical implementation and Lemi’s creator perspective on engagement and presentation.',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'service-api-platform',
    title: 'Service API Platform',
    type: 'Backend API',
    summary: 'A modular API foundation built for maintainability, consistent contracts, and faster expansion of core services.',
    role: 'Backend engineering, API design, service structuring, developer workflow',
    problem:
      'Service logic was difficult to scale because endpoint behavior, validation, and data flow patterns were inconsistent across the codebase.',
    solution:
      'Introduced a cleaner API structure with reusable patterns for validation, error handling, and endpoint organization to reduce implementation drift.',
    result:
      'Gave the product team a more predictable backend foundation that made future feature work easier to ship and maintain.',
    stack: ['Node.js', 'Express', 'REST API', 'PostgreSQL', 'Postman'],
    highlight: 'Demonstrates backend thinking, cleaner contracts, and the ability to shape maintainable service architecture.',
    liveUrl: '#',
    repoUrl: '#',
  },
]

export const socialPosts: SocialPost[] = [
  {
    slug: 'night-drive-visual-story',
    title: 'Night Drive Visual Story',
    platform: 'Instagram Reel',
    format: 'Cinematic Reel',
    creativeFocus: 'Visual pacing, color mood, and movement timing',
    metric: '124K views',
    link: '#',
  },
  {
    slug: 'portrait-sequence-cut',
    title: 'Portrait Sequence Cut',
    platform: 'TikTok',
    format: 'Short-form portrait edit',
    creativeFocus: 'Subject framing, transitions, and emotional rhythm',
    metric: '43K likes',
    link: '#',
  },
  {
    slug: 'behind-the-build',
    title: 'Behind The Build',
    platform: 'YouTube Short',
    format: 'Builder story short',
    creativeFocus: 'Tech storytelling with creator-led pacing',
    metric: '18K views',
    link: '#',
  },
  {
    slug: 'lifestyle-product-reel',
    title: 'Lifestyle Product Reel',
    platform: 'Instagram Reel',
    format: 'Product lifestyle reel',
    creativeFocus: 'Brand framing, motion detail, and product atmosphere',
    metric: '67K plays',
    link: '#',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'Vite'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'RESTful APIs', 'Firebase'],
  },
  {
    title: 'Tools / DevOps',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'CI workflows'],
  },
  {
    title: 'Content Creation',
    items: ['Cinematography', 'Premiere Pro', 'CapCut', 'Social Strategy'],
  },
]

export const heroStats = [
  { label: 'Focus', value: 'Software engineering first, with proof-driven project framing' },
  { label: 'Build Style', value: 'Clear systems, polished interfaces, and practical execution' },
  { label: 'Output', value: 'Full-stack products, APIs, dashboards, and cinematic brand content' },
]

export const contactMethods: ContactMethod[] = [
  { label: 'Email', value: 'hello@lamiofi.dev', href: 'mailto:hello@lamiofi.dev' },
  { label: 'GitHub', value: 'github.com/lamiofi', href: '#' },
  { label: 'Instagram', value: '@lamiofi', href: '#' },
]
