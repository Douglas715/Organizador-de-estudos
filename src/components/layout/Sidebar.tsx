'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { BookOpen, Calendar, FileText, CheckSquare, RefreshCw, LogOut } from 'lucide-react'
import { clsx } from 'clsx'

const links = [
  { href: '/agenda', label: 'Agenda', icon: Calendar },
  { href: '/notas', label: 'Notas', icon: FileText },
  { href: '/tarefas', label: 'Tarefas', icon: CheckSquare },
  { href: '/revisoes', label: 'Revisões', icon: RefreshCw },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  const navLink = ({ href, label, icon: Icon }: typeof links[number], mobile = false) => {
    const active = pathname.startsWith(href)
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? 'page' : undefined}
        className={clsx(
          'flex items-center gap-3 rounded-xl text-sm font-medium transition-colors',
          mobile ? 'flex-1 flex-col justify-center gap-1 px-2 py-2 text-[11px]' : 'px-3 py-2.5',
          active
            ? 'bg-brand-50 text-brand-700 border border-brand-100'
            : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900'
        )}
      >
        <Icon className={clsx(mobile ? 'h-5 w-5' : 'h-4 w-4', active ? 'text-brand-600' : 'text-surface-400')} />
        <span>{label}</span>
      </Link>
    )
  }

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-[240px] flex-col border-r border-surface-200 bg-white md:flex">
        <div className="flex h-16 items-center gap-3 border-b border-surface-100 px-5">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-600">
            <BookOpen className="h-4 w-4 text-white" />
          </div>
          <span className="font-display text-lg font-bold text-surface-900">StudyFlow</span>
        </div>

        <nav aria-label="Navegação principal" className="flex-1 space-y-1 px-3 py-4">
          {links.map(link => navLink(link))}
        </nav>

        <div className="border-t border-surface-100 p-4">
          <div className="mb-3 flex items-center gap-3">
            {user?.photoURL && (
              <Image src={user.photoURL} alt="" width={32} height={32} className="rounded-full" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-surface-900">{user?.displayName?.split(' ')[0]}</p>
              <p className="truncate text-xs text-surface-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-surface-500 transition-colors hover:bg-red-50 hover:text-red-500"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sair
          </button>
        </div>
      </aside>

      <nav
        aria-label="Navegação principal"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-surface-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1 shadow-[0_-4px_16px_rgba(19,21,42,0.06)] backdrop-blur md:hidden"
      >
        {links.map(link => navLink(link, true))}
      </nav>
    </>
  )
}
