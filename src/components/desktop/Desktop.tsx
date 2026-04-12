import { useNavigate } from 'react-router-dom'
import { Briefcase, Code, FileText, Folder, Mail } from 'lucide-react'
import { DesktopIcon } from './DesktopIcon'
import { MenuBar } from './MenuBar'
import { Dock } from './Dock'
import { DesktopBackground } from './DesktopBackground'
import { useIsMobile } from '../../hooks/useIsMobile'

interface MobileApp {
  name: string
  icon: typeof Folder
  action: () => void
  accentClassName: string
  backgroundClassName: string
}

export function Desktop() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()

  const handleFolderDoubleClick = () => {
    navigate('/about')
  }

  const handleProjectsDoubleClick = () => {
    navigate('/projects')
  }

  const handleResumeDoubleClick = () => {
    navigate('/resume')
  }

  const mobileApps: MobileApp[] = [
    {
      name: 'Portfolio',
      icon: Folder,
      action: handleFolderDoubleClick,
      accentClassName: 'text-sky-200',
      backgroundClassName: 'from-sky-300 to-sky-500',
    },
    {
      name: 'Expertise',
      icon: Code,
      action: () => navigate('/expertise'),
      accentClassName: 'text-violet-100',
      backgroundClassName: 'from-violet-400 to-indigo-500',
    },
    {
      name: 'Projects',
      icon: Briefcase,
      action: handleProjectsDoubleClick,
      accentClassName: 'text-emerald-100',
      backgroundClassName: 'from-emerald-400 to-cyan-500',
    },
    {
      name: 'Blog',
      icon: FileText,
      action: () => navigate('/blog'),
      accentClassName: 'text-cyan-100',
      backgroundClassName: 'from-cyan-400 to-blue-500',
    },
    {
      name: 'Resume',
      icon: FileText,
      action: handleResumeDoubleClick,
      accentClassName: 'text-amber-100',
      backgroundClassName: 'from-amber-400 to-orange-500',
    },
    {
      name: 'Contact',
      icon: Mail,
      action: () => navigate('/contact'),
      accentClassName: 'text-rose-100',
      backgroundClassName: 'from-rose-400 to-pink-500',
    },
  ]

  if (isMobile) {
    return (
      <div className="relative h-[100dvh] w-screen overflow-hidden">
        <DesktopBackground />
        <MenuBar />

        <div className="absolute inset-x-0 top-10 bottom-0 overflow-y-auto px-5 pb-32 pt-6 [-webkit-overflow-scrolling:touch]">
          <div className="mx-auto max-w-sm">
            <header className="mb-8 rounded-[2rem] border border-white/12 bg-white/10 px-5 py-5 text-white backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
              <p className="text-sm font-medium text-white/75">Good evening</p>
              <h1 className="mt-1 text-4xl font-semibold tracking-tight">Yatheesh</h1>
              <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
                UI Architect / Principal Frontend Engineer
              </p>
              <div className="mt-5 flex items-center justify-between rounded-[1.25rem] bg-black/18 px-4 py-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/45">Focus</p>
                  <p className="mt-1 text-sm text-white/85">React, Electron, design systems</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-emerald-400/18 ring-1 ring-emerald-300/20 flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                </div>
              </div>
            </header>

            <section className="grid grid-cols-3 gap-x-4 gap-y-7">
              {mobileApps.map((app) => {
                const Icon = app.icon

                return (
                  <button
                    key={app.name}
                    type="button"
                    onClick={app.action}
                    className="flex flex-col items-center gap-2 text-center"
                    aria-label={`Open ${app.name}`}
                  >
                    <div className={`flex h-16 w-16 items-center justify-center rounded-[1.35rem] bg-gradient-to-br ${app.backgroundClassName} shadow-[0_12px_30px_rgba(0,0,0,0.24)] ring-1 ring-white/20`}>
                      <Icon size={30} className={app.accentClassName} strokeWidth={1.8} />
                    </div>
                    <span className="text-xs font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                      {app.name}
                    </span>
                  </button>
                )
              })}
            </section>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
          <div className="pointer-events-auto flex w-full max-w-xs items-center justify-center gap-5 rounded-[2rem] border border-white/15 bg-white/14 px-5 py-3 backdrop-blur-[28px] shadow-[0_18px_40px_rgba(0,0,0,0.24)]">
            {[mobileApps[0], mobileApps[2], mobileApps[4], mobileApps[5]].map((app) => {
              const Icon = app.icon

              return (
                <button
                  key={`dock-${app.name}`}
                  type="button"
                  onClick={app.action}
                  className="flex h-12 w-12 items-center justify-center rounded-[1.1rem] bg-white/10"
                  aria-label={`Open ${app.name}`}
                >
                  <Icon size={22} className="text-white" strokeWidth={1.8} />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <DesktopBackground />

      <MenuBar />

      <div className="absolute right-8 top-20 z-20 grid grid-cols-1 gap-4 md:grid-cols-2">
        <DesktopIcon
          name="Yatheesh Konduru"
          icon={Folder}
          onDoubleClick={handleFolderDoubleClick}
        />
        <DesktopIcon
          name="Projects"
          icon={Briefcase}
          onDoubleClick={handleProjectsDoubleClick}
          accentClassName="text-emerald-300"
          backgroundClassName="from-emerald-400/18 to-cyan-500/14"
          borderClassName="border-emerald-300/20 group-hover:border-emerald-300/40"
        />
        <DesktopIcon
          name="Resume.pdf"
          icon={FileText}
          onDoubleClick={handleResumeDoubleClick}
          accentClassName="text-amber-200"
          backgroundClassName="from-amber-300/16 to-orange-500/12"
          borderClassName="border-amber-200/20 group-hover:border-amber-200/40"
        />
      </div>

      <Dock />
    </div>
  )
}
