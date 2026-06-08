'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { BACKEND_URL } from '@/lib/api';

interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string | null;
  username?: string;
  phone?: string;
  institution?: string;
  userRole?: string;
  joinedDate?: string;
  verificationBadge?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  logout: () => void;
  register: (email: string, name: string, password?: string) => Promise<void>;
  requireAuth: (callback: () => void) => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  updateUser: (partialUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check localStorage for session and enrich user data
    const checkAuth = () => {
      const savedUser = localStorage.getItem('certiguard_user');
      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser) as User;
          
          // Check if there are cached fields in certiguard_profile_node_
          const profileNodeKey = `certiguard_profile_node_${parsedUser.id}`;
          const cachedProfileNode = localStorage.getItem(profileNodeKey);
          let extraFields = {};
          if (cachedProfileNode) {
            try {
              extraFields = JSON.parse(cachedProfileNode);
            } catch (e) {}
          }
          
          // Sync profile avatar
          const avatarCacheKey = `certiguard_profile_avatar_${parsedUser.id}`;
          const savedAvatar = localStorage.getItem(avatarCacheKey);
          
          const defaultEmailPrefix = parsedUser.email ? parsedUser.email.split('@')[0] : 'user';
          const defaultName = defaultEmailPrefix.charAt(0).toUpperCase() + defaultEmailPrefix.slice(1);

          const finalUser: User = {
            name: defaultName || 'Snehan K.',
            username: `@${defaultEmailPrefix}` || '@snehansk',
            phone: '+1 (650) 555-0199',
            institution: 'Stanford AI Research Hub',
            userRole: 'Lead Cryptological Auditor',
            joinedDate: 'May 12, 2024',
            verificationBadge: 'AI Verified User',
            avatarUrl: savedAvatar || null,
            ...extraFields,
            ...parsedUser,
          };
          setUser(finalUser);
        } catch (e) {
          console.error("Error parsing logged user session", e);
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: password || "SecurePass1" })
      });

      if (!response.ok) {
        throw new Error("Failed to login");
      }

      const data = await response.json();
      const userData = data.user;
      localStorage.setItem("certiguard_token", data.access_token);
      
      const userId = userData.id.toString();
      const emailPrefix = email.split('@')[0];
      
      const newUser: User = { 
        id: userId, 
        email,
        name: userData.full_name,
        username: userData.username || `@${emailPrefix}`,
        phone: userData.phone || '+1 (650) 555-0199',
        institution: userData.institution || 'Stanford AI Research Hub',
        userRole: 'Lead Cryptological Auditor',
        joinedDate: 'May 12, 2024',
        verificationBadge: 'AI Verified User',
        avatarUrl: userData.profile_image || null,
      };
      
      setUser(newUser);
      localStorage.setItem('certiguard_user', JSON.stringify(newUser));

      const redirectTo = localStorage.getItem('auth_redirect_after_login') || '/verify';
      localStorage.removeItem('auth_redirect_after_login');
      router.push(redirectTo);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, name: string, password?: string) => {
    setIsLoading(true);
    try {
      const emailPrefix = email.split('@')[0];
      const response = await fetch(`${BACKEND_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email, 
          full_name: name,
          username: emailPrefix,
          password: password || "SecurePass1" 
        })
      });

      if (!response.ok) {
        throw new Error("Failed to register");
      }

      const data = await response.json();
      const userData = data.user;
      localStorage.setItem("certiguard_token", data.access_token);
      
      const userId = userData.id.toString();
      
      const newUser: User = { 
        id: userId, 
        email, 
        name,
        username: userData.username || `@${emailPrefix}`,
        phone: userData.phone || '+1 (650) 555-0199',
        institution: userData.institution || 'Stanford AI Research Hub',
        userRole: 'Lead Cryptological Auditor',
        joinedDate: 'May 12, 2024',
        verificationBadge: 'AI Verified User',
        avatarUrl: userData.profile_image || null
      };
      
      setUser(newUser);
      localStorage.setItem('certiguard_user', JSON.stringify(newUser));
      
      router.push('/verify');
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = (partialUser: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...partialUser };
      localStorage.setItem('certiguard_user', JSON.stringify(updated));
      
      // Save details to profile node cache too to stay synced 
      const profileNodeKey = `certiguard_profile_node_${updated.id}`;
      localStorage.setItem(profileNodeKey, JSON.stringify({
        name: updated.name,
        username: updated.username,
        phone: updated.phone,
        institution: updated.institution,
        userRole: updated.userRole,
        joinedDate: updated.joinedDate || 'May 12, 2024',
        verificationBadge: updated.verificationBadge || 'AI Verified User',
      }));

      return updated;
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('certiguard_user');
    localStorage.removeItem('certiguard_token');
    router.push('/');
  };

  const requireAuth = (callback: () => void) => {
    if (user) {
      callback();
    } else {
      localStorage.setItem('auth_redirect_after_login', pathname);
      setShowAuthModal(true);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout, 
      register, 
      requireAuth,
      showAuthModal,
      setShowAuthModal,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
