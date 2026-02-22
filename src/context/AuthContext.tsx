import { createContext, useContext, useEffect, useState, ReactNode, useRef } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase, Merchant } from '@/lib/supabase'

type AuthContextType = {
  user: User | null
  session: Session | null
  merchant: Merchant | null
  loading: boolean
  merchantLoading: boolean
  authError: string | null
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<void>
  refreshMerchant: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [merchant, setMerchant] = useState<Merchant | null>(null)
  const [loading, setLoading] = useState(true)
  const [merchantLoading, setMerchantLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  const merchantRef = useRef<Merchant | null>(null)

  const fetchMerchant = async (userId: string) => {
    if (!supabase) return
    
    if (merchantRef.current && merchantRef.current.user_id === userId) return
    
    setMerchantLoading(true)
    
    try {
      const { data, error } = await supabase
        .from('merchants')
        .select('*')
        .eq('user_id', userId)
        .single()
      
      if (error) {
        setMerchant(null)
        merchantRef.current = null
      } else {
        setMerchant(data)
        merchantRef.current = data
      }
    } catch {
      setMerchant(null)
      merchantRef.current = null
    } finally {
      setMerchantLoading(false)
    }
  }

  const refreshMerchant = async () => {
    if (user?.id) {
      merchantRef.current = null
      await fetchMerchant(user.id)
    }
  }

  useEffect(() => {
    const getSession = async () => {
      if (!supabase) {
        setAuthError('Supabase not configured. Please check environment variables.')
        setLoading(false)
        return
      }
      
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) {
          setAuthError(error.message)
        }
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
        
        if (session?.user) {
          await fetchMerchant(session.user.id)
        }
      } catch {
        setAuthError('Failed to initialize authentication')
        setLoading(false)
      }
    }

    getSession()

    if (!supabase) return

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (_event === 'INITIAL_SESSION') return
      if (_event === 'SIGNED_IN' && merchantRef.current) return
      
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
      
      if (session?.user) {
        await fetchMerchant(session.user.id)
      } else {
        setMerchant(null)
        merchantRef.current = null
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      return { error: { message: 'Supabase not configured' } as AuthError }
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signUp = async (email: string, password: string) => {
    if (!supabase) {
      return { error: { message: 'Supabase not configured' } as AuthError }
    }
    const { error } = await supabase.auth.signUp({ email, password })
    return { error }
  }

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    setMerchant(null)
    merchantRef.current = null
  }

  return (
    <AuthContext.Provider value={{
      user,
      session,
      merchant,
      loading,
      merchantLoading,
      authError,
      signIn,
      signUp,
      signOut,
      refreshMerchant,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
