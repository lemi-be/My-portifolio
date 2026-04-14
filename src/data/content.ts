export type Project = {
  title: string
  type: string
  description: string
  impact: string
  stack: string[]
  outcome: string
  liveUrl: string
  repoUrl: string
}

export type SocialPost = {
  title: string
  platform: string
  label: string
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
    title: 'Workflow Command Center',
    type: 'Full-Stack SaaS',
    description:
      'Built a dashboard for teams to manage delivery operations, automate status updates, and centralize reporting in one place.',
    impact:
      'Reduced manual coordination overhead and gave stakeholders a cleaner decision-making view through real-time reporting.',
    outcome: 'Operations dashboard with automation hooks and decision-ready reporting.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Creator Analytics Hub',
    type: 'Web App',
    description:
      'Designed a content performance workspace that organizes campaigns, tracks engagement signals, and highlights what creative formats are working.',
    impact:
      'Made it easier to connect creative output with audience behavior, blending product thinking with visual storytelling.',
    outcome: 'Analytics workspace designed for fast iteration on campaigns and creative formats.',
    stack: ['React', 'Vite', 'Firebase', 'Framer Motion', 'Charting'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Service API Platform',
    type: 'Backend API',
    description:
      'Developed a modular API layer focused on reliability, clean contracts, and maintainable service boundaries for business workflows.',
    impact:
      'Improved delivery speed for new features by creating a predictable backend foundation with reusable endpoint patterns.',
    outcome: 'Stable API base with cleaner contracts and faster feature delivery.',
    stack: ['Node.js', 'Express', 'REST API', 'PostgreSQL', 'Postman'],
    liveUrl: '#',
    repoUrl: '#',
  },
]

export const socialPosts: SocialPost[] = [
  {
    title: 'Night Drive Visual Story',
    platform: 'Instagram Reel',
    label: 'Visual pacing + mood direction',
    metric: '124K views',
    link: '#',
  },
  {
    title: 'Portrait Sequence Cut',
    platform: 'TikTok',
    label: 'Short-form edit with cinematic transitions',
    metric: '43K likes',
    link: '#',
  },
  {
    title: 'Behind The Build',
    platform: 'YouTube Short',
    label: 'Tech storytelling with creator energy',
    metric: '18K views',
    link: '#',
  },
  {
    title: 'Lifestyle Product Reel',
    platform: 'Instagram Reel',
    label: 'Brand framing and motion detail',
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
  { label: 'Focus', value: 'Developer credibility first' },
  { label: 'Build Style', value: 'Clean systems + visual precision' },
  { label: 'Output', value: 'Products, APIs, and cinematic content' },
]

export const contactMethods: ContactMethod[] = [
  { label: 'Email', value: 'hello@lamiofi.dev', href: 'mailto:hello@lamiofi.dev' },
  { label: 'GitHub', value: 'github.com/lamiofi', href: '#' },
  { label: 'Instagram', value: '@lamiofi', href: '#' },
]
