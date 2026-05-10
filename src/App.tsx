import { lazy, Suspense } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Toaster } from 'sonner'
import { AmbientBackground } from './components/layout/AmbientBackground'
import { FloatingNavbar } from './components/layout/FloatingNavbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { HeroSection } from './components/sections/HeroSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { SiteFooter } from './components/sections/SiteFooter'
import { navSectionDomIds } from './data/navigation'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'

const ProjectsSection = lazy(async () => import('./components/sections/ProjectsSection'))

function ProjectsFallback() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5 animate-pulse md:px-10 lg:px-14">
        <div className="h-8 w-40 rounded-full bg-[color-mix(in_oklab,var(--color-border)_70%,transparent)]" />
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <div
              key={key}
              className="h-[420px] rounded-3xl border border-[color-mix(in_oklab,var(--color-border)_65%,transparent)] bg-[color-mix(in_oklab,var(--color-surface-elevated)_45%,transparent)]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { theme } = useTheme()
  const activeId = useActiveSection(navSectionDomIds, 'home')

  return (
    <>
      <a
        href="#home"
        className="fixed left-4 top-[5.75rem] z-[70] -translate-x-[120%] rounded-full bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-fg)] opacity-0 focus:translate-x-0 focus:opacity-100"
      >
        Skip to content
      </a>
      <AmbientBackground />
      <ScrollProgress />
      <FloatingNavbar activeId={activeId} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <Suspense fallback={<ProjectsFallback />}>
          <ProjectsSection />
        </Suspense>
        <ContactSection />
        <SiteFooter />
      </main>
      <Toaster
        theme={theme}
        position="top-center"
        richColors
        closeButton
        toastOptions={{
          classNames: {
            toast:
              'border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_85%,transparent)] backdrop-blur-md',
          },
        }}
      />
      <SpeedInsights />
    </>
  )
}
