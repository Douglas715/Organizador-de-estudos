'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Sidebar from './Sidebar'
import { BookOpen } from 'lucide-react'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.replace('/')
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-50">
        <div className="flex flex-col items-center gap-3 animate-fade-in" role="status" aria-live="polite">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 animate-pulse">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <p className="text-sm text-surface-400">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-h-screen min-w-0 flex-1 pb-20 md:ml-[240px] md:pb-0">
        {children}
      </main>
    </div>
  )
}
