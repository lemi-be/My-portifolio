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

export type SkillGroup = {
  title: string
  items: string[]
}

export type HeroStat = {
  label: string
  value: string
}
