import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Profile } from "@shared/types";
import {
  login as loginRequest,
  logout as logoutRequest,
  signup as signupRequest,
  forgotPassword as forgotPasswordRequest,
  resetPassword as resetPasswordRequest,
} from "@/services/auth";
import {
  getProfile,
  updateProfile as updateProfileRequest,
} from "@/services/profile";
import { clearSessionTokens, getAccessToken } from "@/lib/api";

type AuthContextValue = {
  user: Profile | null;
  isAuthenticating: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  signup: (payload: {
    email: string;
    password: string;
    fullName: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (payload: Partial<Profile>) => Promise<void>;
  forgotPassword: (payload: { email: string }) => Promise<void>;
  resetPassword: (payload: { token: string; password: string }) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  const loadProfile = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      setIsAuthenticating(false);
      return;
    }

    try {
      setIsAuthenticating(true);
      const profile = await getProfile();
      setUser(profile);
    } catch (error) {
      console.error("Unable to hydrate session", error);
      clearSessionTokens();
      setUser(null);
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const login = useCallback(
    async ({ email, password }: { email: string; password: string }) => {
      setIsAuthenticating(true);
      try {
        const profile = await loginRequest({ email, password });
        setUser(profile);
      } finally {
        setIsAuthenticating(false);
      }
    },
    []
  );

  const signup = useCallback(
    async (payload: { email: string; password: string; fullName: string }) => {
      setIsAuthenticating(true);
      try {
        const profile = await signupRequest(payload);
        setUser(profile);
      } finally {
        setIsAuthenticating(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    await logoutRequest().catch(() => undefined);
    clearSessionTokens();
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      return;
    }
    const profile = await getProfile();
    setUser(profile);
  }, []);

  const updateProfile = useCallback(
    async (payload: Partial<Profile>) => {
      const profile = await updateProfileRequest(payload);
      setUser(profile);
    },
    []
  );

  const forgotPassword = useCallback(
    async (payload: { email: string }) => {
      await forgotPasswordRequest(payload);
    },
    []
  );

  const resetPassword = useCallback(
    async (payload: { token: string; password: string }) => {
      await resetPasswordRequest(payload);
      clearSessionTokens();
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticating,
      login,
      signup,
      logout,
      refreshProfile,
      updateProfile,
      forgotPassword,
      resetPassword,
    }),
    [
      user,
      isAuthenticating,
      login,
      signup,
      logout,
      refreshProfile,
      updateProfile,
      forgotPassword,
      resetPassword,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}

