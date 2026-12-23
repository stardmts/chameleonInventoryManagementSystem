'use client';

import { createContext, useContext } from 'react';

type AuthContextType = {
  isSignedIn: boolean;
};

const AuthContext = createContext<AuthContextType>({ isSignedIn: false });

export function AuthProvider({children, isSignedIn}: {children: React.ReactNode; isSignedIn: boolean}) {
  
    return (
    <AuthContext.Provider value={{ isSignedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
