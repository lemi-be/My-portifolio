import { ArrowRight, Code2, Globe, Mail, Play, Sparkles, Video } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from './components/Badge'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { Navbar } from './components/Navbar'
import { Reveal } from './components/Reveal'
import { SectionHeader } from './components/SectionHeader'
import { contactMethods, heroStats, projects, skillGroups, socialPosts } from './data/content'

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Navbar />

      <main>
        <section aria-labelledby="hero-title" className="site-shell section-space grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <Badge tone="accent">Developer-first portfolio</Badge>
              <h1 id="hero-title" className="max-w-3xl font-heading text-5xl font-semibold leading-[0.96] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
                Building scalable software solutions. Directing cinematic content.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-secondary)] sm:text-xl">
                Lemi Bekele crafts robust digital products with a clean engineering mindset and a creator&apos;s eye for
                visual rhythm, clarity, and detail.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="#projects">
                View Software Projects
                <ArrowRight size={18} />
              </Button>
              <Button href="#content" variant="secondary">
                My Socials
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((item) => (
                <Card key={item.label} className="space-y-2 !rounded-[20px]">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">{item.label}</p>
                  <p className="text-sm leading-6 text-[var(--color-secondary)]">{item.value}</p>
                </Card>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <motion.div
              className="portrait-frame relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_46%),radial-gradient(circle_at_bottom_right,rgba(212,163,115,0.24),transparent_32%)]" />
              <div className="absolute inset-x-6 top-6 rounded-full border border-white/45 bg-white/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)] backdrop-blur">
                Lami Ofi
              </div>
              <div className="relative flex min-h-[420px] flex-col justify-end p-6 sm:min-h-[520px] lg:p-8">
                <div className="hero-orbit hero-orbit-one" />
                <div className="hero-orbit hero-orbit-two" />
                <div className="hero-portrait-glow" />
                <div className="relative space-y-4 rounded-[24px] border border-white/55 bg-white/62 p-6 shadow-[0_18px_50px_rgba(23,23,23,0.10)] backdrop-blur-md">
                  <div className="flex items-center gap-3 text-sm text-[var(--color-secondary)]">
                    <Sparkles size={18} className="text-[var(--color-accent)]" />
                    Software engineer with a cinematic visual instinct
                  </div>
                  <p className="text-2xl font-semibold tracking-tight text-[var(--color-text)]">
                    Engineering robust experiences with clarity, precision, and taste.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge>React</Badge>
                    <Badge>Node.js</Badge>
                    <Badge>PostgreSQL</Badge>
                    <Badge>Visual Storytelling</Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </section>

        <section id="about" aria-labelledby="about-title" className="site-shell section-space border-t border-black/5">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <Reveal>
              <SectionHeader
                eyebrow="About"
                title="Engineering first, with a creator's eye sharpening the finish."
                description="The portfolio positions Lemi Bekele primarily as a software engineer while using cinematic work to reinforce taste, storytelling, and attention to detail."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <Card className="space-y-6">
                <p className="text-lg leading-8 text-[var(--color-secondary)]">
                  I build scalable web products with a strong focus on maintainable architecture, practical user
                  experience, and reliable delivery. My work is grounded in solving real problems through clear systems,
                  clean interfaces, and thoughtful implementation choices.
                </p>
                <p className="text-lg leading-8 text-[var(--color-secondary)]">
                  Alongside engineering, I create cinematic short-form content. That creative practice sharpens how I
                  think about pacing, hierarchy, visual composition, and audience attention, which feeds directly back
                  into building stronger digital experiences.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="inner-panel">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Primary value</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-secondary)]">Robust backends and polished frontends designed for real-world use.</p>
                  </div>
                  <div className="inner-panel">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Creative lift</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-secondary)]">A stronger eye for aesthetics, flow, and engaging presentation.</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="site-shell section-space border-t border-black/5">
          <Reveal>
              <SectionHeader
                eyebrow="Engineering Workspace"
                title="Selected projects framed around the actual problem, solution, and result."
                description="This section is where Lemi's capability should be proved, not implied. Each card is structured like a short case study so recruiters and clients can quickly understand what was built and why it matters."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <Card className="project-card h-full">
                  <div className="project-media">
                    <div className="project-grid" />
                    <div className="project-highlight" />
                    <div className="project-window">
                      <div className="project-window-bar">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="grid gap-3 md:grid-cols-[0.85fr_1.15fr]">
                        <div className="rounded-[18px] bg-[var(--color-background)]/95 p-4">
                          <div className="mb-3 h-2.5 w-20 rounded-full bg-[var(--color-border-strong)]" />
                          <div className="space-y-2">
                            <div className="h-2.5 rounded-full bg-[var(--color-border)]" />
                            <div className="h-2.5 w-5/6 rounded-full bg-[var(--color-border)]" />
                            <div className="h-2.5 w-3/4 rounded-full bg-[var(--color-border)]" />
                          </div>
                        </div>
                        <div className="rounded-[18px] bg-[linear-gradient(180deg,#eff6ff,#ffffff)] p-4">
                          <div className="grid gap-2 sm:grid-cols-3">
                            <div className="h-16 rounded-2xl bg-white" />
                            <div className="h-16 rounded-2xl bg-white" />
                            <div className="h-16 rounded-2xl bg-white" />
                          </div>
                          <div className="mt-3 h-28 rounded-[18px] bg-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Badge tone="accent">{project.type}</Badge>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Case study</span>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-[var(--color-secondary)]">{project.summary}</p>
                  <div className="proof-grid">
                    <div className="proof-item">
                      <span className="proof-label">Role</span>
                      <p className="proof-copy">{project.role}</p>
                    </div>
                    <div className="proof-item">
                      <span className="proof-label">Problem</span>
                      <p className="proof-copy">{project.problem}</p>
                    </div>
                    <div className="proof-item">
                      <span className="proof-label">Solution</span>
                      <p className="proof-copy">{project.solution}</p>
                    </div>
                    <div className="proof-item">
                      <span className="proof-label">Result</span>
                      <p className="proof-copy">{project.result}</p>
                    </div>
                  </div>
                  <div className="project-outcome">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">Why this project matters</span>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-secondary)]">{project.highlight}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button href={project.liveUrl}>Live Demo</Button>
                    <Button href={project.repoUrl} variant="secondary">
                      <Code2 size={18} />
                      GitHub Repo
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="content" aria-labelledby="content-title" className="site-shell section-space border-t border-black/5">
          <Reveal>
            <SectionHeader
              eyebrow="Cinematic Content"
              title="Short-form visual work that supports the brand without slowing down the site."
              description="This section should reinforce taste, storytelling, and audience understanding. It works best when it shows real posts, real platform context, and enough signal to prove creative range."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {socialPosts.map((post, index) => (
              <Reveal key={post.title} delay={index * 0.08}>
                <a href={post.link} className="social-card group">
                  <div className="social-media-frame">
                    <div className="social-overlay" />
                    <div className="social-play">
                      <Play size={18} fill="currentColor" />
                    </div>
                    <div className="social-platform">{post.platform}</div>
                    <div className="social-gradient" />
                    <div className="social-copy">
                      <p className="text-sm font-semibold text-white">{post.title}</p>
                      <p className="mt-2 text-xs leading-5 text-white/78">{post.format}</p>
                      <p className="mt-2 text-xs leading-5 text-white/78">{post.creativeFocus}</p>
                      <div className="social-stat">{post.metric}</div>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-title" className="site-shell section-space border-t border-black/5">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <Reveal>
              <SectionHeader
                eyebrow="Technical Skills"
                title="A balanced stack across frontend, backend, delivery tooling, and content craft."
                description="The grouping keeps the site recruiter-friendly while still showing range across implementation and creative execution."
              />

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#" className="social-link">
                  <Video size={18} />
                  Instagram
                </a>
                <a href="#" className="social-link">
                  <Play size={18} />
                  YouTube
                </a>
                <a href="#" className="social-link">
                  <Globe size={18} />
                  GitHub
                </a>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {skillGroups.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.08}>
                  <Card className="h-full">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">{group.title}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Badge key={item}>{item}</Badge>
                      ))}
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="site-shell section-space border-t border-black/5">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
            <Reveal>
              <Card className="contact-card">
                <Badge tone="accent">Available for opportunities</Badge>
                <h2 id="contact-title" className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
                  Let&apos;s build something clear, fast, and memorable.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-secondary)]">
                  This portfolio is built to open conversations around product engineering, full-stack development, and
                  thoughtful digital presentation. If you&apos;re hiring, collaborating, or building something ambitious,
                  let&apos;s connect.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="mailto:hello@lamiofi.dev">
                    <Mail size={18} />
                    Email Lami Ofi
                  </Button>
                  <Button href="#projects" variant="secondary">
                    Review Projects
                  </Button>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-4">
                {contactMethods.map((item) => (
                  <Card key={item.label} className="contact-method-card">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">{item.label}</span>
                    <a href={item.href} className="mt-3 block text-lg font-semibold tracking-tight text-[var(--color-text)]">
                      {item.value}
                    </a>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5">
        <div className="site-shell footer-shell">
          <div>
            <p className="font-heading text-xl font-semibold tracking-tight">Lami Ofi</p>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--color-secondary)]">
              Software engineer and cinematic content creator building performance-minded digital experiences with a clean visual standard.
            </p>
          </div>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#content">Content</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
