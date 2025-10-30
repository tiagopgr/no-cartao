import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Session, AuthResponse } from '@supabase/supabase-js';

type SupabaseAuthResponse = { data: AuthResponse['data']; error: AuthResponse['error'] };
type SupabaseSignOutResponse = { error: AuthResponse['error'] };

interface AuthContextType {
  session: Session | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<SupabaseAuthResponse>;
  signUpWithEmail: (email: string, password: string) => Promise<SupabaseAuthResponse>;
  signOut: () => Promise<SupabaseSignOutResponse>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signInWithEmail = async (
    email: string,
    password: string
  ): Promise<SupabaseAuthResponse> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signUpWithEmail = async (
    email: string,
    password: string
  ): Promise<SupabaseAuthResponse> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  };

  const signOut = async (): Promise<SupabaseSignOutResponse> => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        signInWithEmail,
        signUpWithEmail,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
