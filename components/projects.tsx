'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ExternalLink, Layers, Cpu, CheckCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { GithubIcon } from '@/components/brand-icons'
import { projects, profile, type Project } from '@/lib/site-data'
import { withBasePath } from '@/lib/base-path'

function useImageCycle(length: number, intervalMs = 3500) {
  const [state, setState] = useState({ active: 0, prev: 0 })

  useEffect(() => {
    if (length < 2) return
    const id = setInterval(() => {
      setState((s) => ({ active: (s.active + 1) % length, prev: s.active }))
    }, intervalMs)
    return () => clearInterval(id)
  }, [length, intervalMs])

  return state
}

function ScreenContent({
  project,
  gallery,
  activeIndex,
  prevIndex = 0,
}: {
  project: Project
  gallery: string[]
  activeIndex: number
  prevIndex?: number
}) {
  if (gallery.length === 0) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0d1117]">
        <GithubIcon className="h-14 w-14 text-slate-100" />
        <span className="font-mono text-[11px] text-slate-400">
          {project.browserUrl ?? 'View source on GitHub'}
        </span>
      </div>
    )
  }

  return (
    <>
      {gallery.map((src, i) => (
        <Image
          key={src}
          src={withBasePath(src)}
          alt={`${project.title} screenshot ${i + 1}`}
          fill
          sizes="(min-width: 1024px) 640px, 90vw"
          className={`object-cover object-top transition-opacity duration-700 ease-in-out ${
            i === activeIndex
              ? 'z-[2] opacity-100'
              : i === prevIndex
                ? 'z-[1] opacity-100'
                : 'z-0 opacity-0'
          }`}
        />
      ))}
      {gallery.length > 1 && (
        <div className="pointer-events-none absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/40 px-2 py-1 backdrop-blur-sm">
          {gallery.map((src, i) => (
            <span
              key={src}
              className={`h-1.5 rounded-full shadow-sm transition-all duration-500 ${
                i === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </>
  )
}

function Laptop3DMockup({
  project,
  gallery,
  activeIndex,
  prevIndex,
}: {
  project: Project
  gallery: string[]
  activeIndex: number
  prevIndex: number
}) {
  return (
    <div className="w-full">
      <div className="group relative mx-auto max-w-[720px] transition-transform duration-500 ease-out hover:-translate-y-1">
        {/* Lid: thin silver shell + black bezel */}
        <div className="rounded-t-[16px] bg-gradient-to-b from-slate-300 to-slate-400 p-[2px] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.55)] dark:from-slate-500 dark:to-slate-600">
          <div className="relative rounded-t-[14px] bg-[#0a0a0c] p-[9px] pt-[14px]">
            {/* Camera */}
            <span className="absolute left-1/2 top-[5px] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-slate-700 ring-1 ring-slate-600/60" />

            {/* Display */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] bg-white">
              {/* Slim browser chrome */}
              <div className="absolute inset-x-0 top-0 z-10 flex h-6 items-center gap-2 border-b border-slate-200 bg-slate-100 px-2.5">
                <div className="flex items-center gap-1">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#ff5f57]" />
                  <span className="h-[7px] w-[7px] rounded-full bg-[#febc2e]" />
                  <span className="h-[7px] w-[7px] rounded-full bg-[#28c840]" />
                </div>
                <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-[2px] text-center font-sans text-[9px] font-medium text-slate-500 ring-1 ring-slate-200">
                  {project.browserUrl ?? 'cloud.aws.amazon.com/console'}
                </span>
                <span className="w-[31px]" aria-hidden />
              </div>

              <div className="absolute inset-0 top-6">
                <ScreenContent
                  project={project}
                  gallery={gallery}
                  activeIndex={activeIndex}
                  prevIndex={prevIndex}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Base: hinge lip with thumb notch */}
        <div className="relative mx-auto h-[12px] w-[108%] -translate-x-[4%] rounded-b-[14px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-[0_14px_24px_-10px_rgba(15,23,42,0.5)] dark:from-slate-500 dark:via-slate-600 dark:to-slate-700">
          <span className="absolute left-1/2 top-0 h-[4px] w-[18%] -translate-x-1/2 rounded-b-[6px] bg-slate-500/70 dark:bg-slate-800/70" />
        </div>
      </div>
    </div>
  )
}

function Tablet3DMockup({
  project,
  gallery,
  activeIndex,
}: {
  project: Project
  gallery: string[]
  activeIndex: number
}) {
  return (
    <div className="w-full [perspective:1400px]">
      <div className="group relative mx-auto max-w-[90%] transition-all duration-700 ease-out [transform:rotateX(6deg)rotateY(10deg)] hover:[transform:rotateX(0deg)rotateY(0deg)] hover:scale-105">
        <div className="rounded-[2rem] border-2 border-slate-700 bg-slate-900 p-3 shadow-2xl">
          <div className="flex justify-center pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-card">
            <ScreenContent project={project} gallery={gallery} activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectMockup({ project }: { project: Project }) {
  const gallery = project.images && project.images.length > 0 ? project.images : project.image ? [project.image] : []
  const captions = project.imageCaptions ?? []
  const { active: activeIndex, prev: prevIndex } = useImageCycle(gallery.length)

  return (
    <div>
      {project.device === 'tablet' ? (
        <Tablet3DMockup project={project} gallery={gallery} activeIndex={activeIndex} />
      ) : (
        <Laptop3DMockup
          project={project}
          gallery={gallery}
          activeIndex={activeIndex}
          prevIndex={prevIndex}
        />
      )}

      {/* Synced caption, crossfades with the active screenshot */}
      {captions.length > 0 && (
        <div className="relative mt-4 h-5 overflow-hidden">
          {captions.map((caption, i) => (
            <p
              key={caption}
              className={`absolute inset-0 flex items-center gap-2 font-mono text-xs font-medium text-muted-foreground transition-all duration-500 ${
                i === activeIndex ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
              }`}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {caption}
            </p>
          ))}
        </div>
      )}

      {/* Sub-label badge */}
      <div className="mt-2 flex items-center justify-between">
        <span className="rounded-lg bg-primary/15 px-3 py-1 font-mono text-xs font-bold text-primary">
          {project.title.split('—')[0]}
        </span>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-background shadow-md transition-transform hover:scale-110"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Kubernetes · DevSecOps', 'Cloud Platform', 'Infrastructure as Code']

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="work" className="relative px-4 py-24 sm:py-32 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl">
        {/* Top Header matching reference Image 2 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-black tracking-tight text-foreground">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="mt-3 font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-muted-foreground">
              FROM CONCEPT TO DEPLOYMENT
            </p>
          </Reveal>

          <Reveal delay={100} className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-bold text-background transition-transform duration-200 hover:scale-105"
            >
              <span>View All Works</span>
              <div className="grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground font-bold transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[3]" />
              </div>
            </a>
          </Reveal>
        </div>

        {/* Filter Tabs */}
        <Reveal delay={120} className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* 3D Showcase Grid with Yellow Contrast Accent Cards */}
        <div className="mt-14 space-y-20 sm:space-y-28">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0
            return (
              <Reveal
                key={project.title}
                delay={idx * 100}
                className="group relative rounded-3xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 sm:p-10 shadow-2xl transition-all duration-500 hover:border-primary/60"
              >
                {/* Yellow / Orange Accent Offset Card behind mockup (from Image 2) */}
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  {/* Left Mockup with Electric Cloud Offset Background */}
                  <div className={`relative lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ProjectMockup project={project} />
                  </div>

                  {/* Right Content */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs uppercase font-bold tracking-widest text-muted-foreground">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-bold text-emerald-500 border border-emerald-500/30">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-black text-foreground">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-border bg-secondary/70 px-3 py-1 text-xs font-semibold text-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-8 flex items-center gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-bold text-background transition-transform hover:scale-105"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                      <a
                        href={project.liveUrl ?? project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                      >
                        <span>{project.liveUrl ? 'Live Site' : 'Live Architecture'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
