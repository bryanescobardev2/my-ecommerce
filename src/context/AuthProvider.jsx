import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './authContext'

const notConfigured = () => ({
  error: { message: 'Supabase no está configurado. Revisa tu archivo .env.local.' },
})

function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signIn: (email, password) =>
      supabase ? supabase.auth.signInWithPassword({ email, password }) : notConfigured(),
    signUp: (email, password) =>
      supabase ? supabase.auth.signUp({ email, password }) : notConfigured(),
    signOut: () => (supabase ? supabase.auth.signOut() : notConfigured()),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
