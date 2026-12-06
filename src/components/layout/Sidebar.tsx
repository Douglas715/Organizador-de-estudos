'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { BookOpen, Calendar, FileText, CheckSquare, RefreshCw, LogOut } from 'lucide-react'
import { clsx } from 'clsx'

const links = [
  { href: '/agenda', label: 'Agenda', icon: Calendar },
  { href: '/notas', label: 'Anotações', icon: FileText },
  { href: '/tarefas', label: 'Tarefas', icon: CheckSquare },
  { href: '/revisoes', label: 'Revisões', icon: RefreshCw },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  const renderLink = ({ href, label, icon: Icon }: typeof links[number], mobile = false) => {
    const active = pathname.startsWith(href)
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? 'page' : undefined}
        className={clsx(
          'group relative flex items-center font-medium transition-colors duration-150',
          mobile
            ? 'min-w-0 flex-1 flex-col justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px]'
            : 'gap-3 rounded-xl px-3 py-2.5 text-sm',
          active
            ? mobile
              ? 'text-brand-700'
              : 'bg-white/10 text-white before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r-full before:bg-brand-300'
            : mobile
              ? 'text-surface-500 hover:bg-surface-50 hover:text-surface-900'
              : 'text-white/65 hover:bg-white/5 hover:text-white'
        )}
      >
        {mobile ? (
          <span className={clsx(
            'flex h-8 w-10 items-center justify-center rounded-xl transition-colors',
            active ? 'bg-brand-100 text-brand-700' : 'text-surface-400 group-hover:text-surface-700'
          )}>
            <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.25 : 1.8} />
          </span>
        ) : (
          <Icon className={clsx('h-[18px] w-[18px] shrink-0', active ? 'text-brand-300' : 'text-white/55 group-hover:text-white')} strokeWidth={1.8} />
        )}
        <span className="truncate">{label}</span>
      </Link>
    )
  }

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-[232px] flex-col bg-[#17241f] text-white md:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.08] px-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 shadow-sm shadow-black/10">
            <BookOpen className="h-[19px] w-[19px] text-white" strokeWidth={1.9} />
          </div>
          <div className="min-w-0">
            <span className="block font-semibold tracking-tight text-white">StudyFlow</span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-white/45">Seu espaço de estudo</span>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">Organização</p>
          <nav aria-label="Navegação principal" className="space-y-1">
            {links.map(link => renderLink(link))}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/[0.08] p-4">
          <div className="flex items-center gap-3">
            {user?.photoURL ? (
              <Image src={user.photoURL} alt="" width={36} height={36} className="h-9 w-9 rounded-full ring-1 ring-white/15" />
            ) : (
              <div aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/80">
                {user?.displayName?.slice(0, 1) || 'E'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-white/90">{user?.displayName?.split(' ')[0] || 'Estudante'}</p>
              <p className="truncate text-[11px] text-white/45">{user?.email}</p>
            </div>
            <button
              onClick={signOut}
              aria-label="Sair da conta"
              title="Sair"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/45 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <nav
        aria-label="Navegação principal"
        className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-1 border-t border-surface-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1 shadow-[0_-6px_22px_rgba(28,41,35,0.06)] backdrop-blur md:hidden"
      >
        {links.map(link => renderLink(link, true))}
      </nav>
    </>
  )
}
