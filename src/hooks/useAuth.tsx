'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  loading: boolean
  signingIn: boolean
  authError: string | null
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

function getSignInErrorMessage(error: unknown) {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code?: unknown }).code ?? '')
    : ''

  if (code === 'auth/unauthorized-domain') {
    return 'Este endereço de prévia ainda não está autorizado no Firebase Authentication. Tente abrir a versão publicada ou peça a inclusão deste domínio na lista de domínios autorizados.'
  }
  if (code === 'auth/popup-blocked') {
    return 'O navegador bloqueou a janela do Google. Permita pop-ups para este endereço e tente novamente.'
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'A janela de login foi fechada antes de concluir. Tente entrar novamente.'
  }
  if (code === 'auth/operation-not-allowed') {
    return 'O login com Google está desativado nas configurações do Firebase Authentication.'
  }
  if (code === 'auth/network-request-failed') {
    return 'Não foi possível conectar ao serviço de login. Verifique sua conexão e tente novamente.'
  }
  if (code === 'auth/invalid-api-key' || code === 'auth/invalid-oauth-client-id') {
    return 'A configuração do login não foi carregada corretamente neste ambiente.'
  }

  return code
    ? `Não foi possível entrar com Google (${code}). Tente novamente.`
    : 'Não foi possível entrar com Google. Tente novamente.'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [signingIn, setSigningIn] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        })
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const signInWithGoogle = async () => {
    setAuthError(null)
    setSigningIn(true)
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (error) {
      console.error('Falha ao entrar com Google:', error)
      setAuthError(getSignInErrorMessage(error))
    } finally {
      setSigningIn(false)
    }
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signingIn, authError, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
