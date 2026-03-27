import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';

interface AuthContextType {
  isLoggedIn: boolean;
  login: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const fetchAntiForgeryToken = async (): Promise<string> => {
  try {
    const tokenEndpoint = "/_layout/tokenhtml";

    const response = await fetch(tokenEndpoint, {});

    if (response.status !== 200) {
      throw new Error(`Failed to fetch token: ${response.status}`);
    }

    const tokenResponse = await response.text();
    const valueString = 'value="';
    const terminalString = '" />';
    const valueIndex = tokenResponse.indexOf(valueString);

    if (valueIndex === -1) {
      throw new Error('Token not found in response');
    }

    const requestVerificationToken = tokenResponse.substring(
      valueIndex + valueString.length,
      tokenResponse.indexOf(terminalString, valueIndex)
    );

    return requestVerificationToken || '';
  } catch (error) {
    console.warn('[Impersonation] Failed to fetch anti-forgery token:', error);
    return '';
  }
};


export function AuthProvider({ children }: { children: React.ReactNode }) {
  let isLoggedIn = false;
  const router = useRouter();

  const username = router.isShell() ? '' : (window as any)?.["Microsoft"]?.Dynamic365?.Portal?.User?.userName ?? "";
  // const firstName = (window as any)?.["Microsoft"]?.Dynamic365?.Portal?.User?.firstName ?? "";
  // const lastName = (window as any)?.["Microsoft"]?.Dynamic365?.Portal?.User?.lastName ?? "";
  // const tenantId = (window as any)?.["Microsoft"]?.Dynamic365?.Portal?.tenant ?? "";

  const login = async () => {
    location.href = '/Account/Login?returnUrl=' + encodeURIComponent(location.pathname + location.search);
  };

  const logout = () => {
    location.href = '/Account/Login/LogOff?returnUrl=' + encodeURIComponent("/");
  };

  isLoggedIn = username !== '';
  return <AuthContext.Provider value={{ isLoggedIn, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}





