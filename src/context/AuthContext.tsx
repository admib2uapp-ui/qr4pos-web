import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase, Merchant } from '@/lib/supabase'

type AuthContextType = {
  user: User | null
  session: Session | null
  merchant: Merchant | null
  loading: boolean
  merchantLoading: boolean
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

  const fetchMerchant = async (userId: string) => {
    setMerchantLoading(true)
    try {
      const { data, error } = await supabase
        .from('merchants')
        .select('*')
        .eq('user_id', userId)
        .single()
      
      if (error) {
        console.error('Error fetching merchant:', error)
        setMerchant(null)
      } else {
        setMerchant(data)
      }
    } catch (err) {
      console.error('Error fetching merchant:', err)
      setMerchant(null)
    } finally {
      setMerchantLoading(false)
    }
  }

  const refreshMerchant = async () => {
    if (user?.id) {
      await fetchMerchant(user.id)
    }
  }

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
      
      if (session?.user) {
        await fetchMerchant(session.user.id)
      }
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
      
      if (session?.user) {
        await fetchMerchant(session.user.id)
      } else {
        setMerchant(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password })
    return { error }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setMerchant(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      session,
      merchant,
      loading,
      merchantLoading,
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
