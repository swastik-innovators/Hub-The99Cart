"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  email: string;
  name: string;
  role: "MASTER_ADMIN" | "SELLER" | "CUSTOMER" | "GUEST";
  onboardingCompleted?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, role: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  googleLogin: (idToken: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

// Helper to map UI roles to Backend roles
function mapRoleToBackend(role: string): "customer" | "seller" | "admin" {
  const normalized = role.toLowerCase();
  if (normalized === "master_admin" || normalized === "admin") return "admin";
  if (normalized === "seller") return "seller";
  return "customer";
}

// Helper to map Backend roles to UI roles
function mapRoleToFrontend(role: string): "MASTER_ADMIN" | "SELLER" | "CUSTOMER" | "GUEST" {
  const normalized = role.toLowerCase();
  if (normalized === "admin") return "MASTER_ADMIN";
  if (normalized === "seller") return "SELLER";
  if (normalized === "customer") return "CUSTOMER";
  return "GUEST";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // On mount: Check for existing session using profiles API
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const token = localStorage.getItem("auth_token");
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch(`${API_URL}/auth/profile`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const res = await response.json();
          if (res.success && res.data) {
            const backendUser = res.data;
            const uiUser: User = {
              id: backendUser.id,
              email: backendUser.email,
              name: backendUser.full_name || backendUser.email.split("@")[0],
              role: mapRoleToFrontend(backendUser.role),
              onboardingCompleted: backendUser.onboarding_completed,
            };
            setUser(uiUser);
            localStorage.setItem("user", JSON.stringify(uiUser));
            document.cookie = `onboarding_completed=${backendUser.onboarding_completed ? 'true' : 'false'}; path=/; max-age=604800; SameSite=Strict`;
          }
        } else {
          // Token expired or invalid
          logout();
        }
      } catch (err) {
        console.error("Session verification failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();

    // Auto logout on inactivity (30 minutes)
    let timeout: NodeJS.Timeout;
    const resetTimeout = () => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        logout();
        router.push("/session-expired");
      }, 30 * 60 * 1000); 
    };

    window.addEventListener("mousemove", resetTimeout);
    window.addEventListener("keypress", resetTimeout);

    return () => {
      if (timeout) clearTimeout(timeout);
      window.removeEventListener("mousemove", resetTimeout);
      window.removeEventListener("keypress", resetTimeout);
    };
  }, []);

  const login = async (email: string, password: string, role: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const res = await response.json();

      if (!response.ok || !res.success) {
        throw new Error(res.message || "Invalid credentials. Please try again.");
      }

      const { user: backendUser, tokens } = res.data;

      // Verify that the user role matches the selected portal role
      const frontendRole = mapRoleToFrontend(backendUser.role);
      const expectedRole = mapRoleToFrontend(mapRoleToBackend(role));

      if (frontendRole !== expectedRole) {
        throw new Error(`Unauthorized. You do not have access to the ${role} portal.`);
      }

      const uiUser: User = {
        id: backendUser.id,
        email: backendUser.email,
        name: backendUser.full_name || backendUser.email.split("@")[0],
        role: frontendRole,
        onboardingCompleted: backendUser.onboarding_completed,
      };

      setUser(uiUser);
      localStorage.setItem("user", JSON.stringify(uiUser));
      localStorage.setItem("auth_token", tokens.access_token);
      localStorage.setItem("refresh_token", tokens.refresh_token);

      // Save cookies securely
      document.cookie = `auth_token=${tokens.access_token}; path=/; max-age=3600; SameSite=Strict`;
      document.cookie = `user_role=${frontendRole}; path=/; max-age=604800; SameSite=Strict`;
      document.cookie = `onboarding_completed=${backendUser.onboarding_completed ? 'true' : 'false'}; path=/; max-age=604800; SameSite=Strict`;

      // Redirect to correct dashboard (Sellers go to onboarding if incomplete)
      if (frontendRole === "MASTER_ADMIN") {
        router.push("/dashboard/admin");
      } else if (frontendRole === "SELLER") {
        if (backendUser.onboarding_completed) {
          router.push("/dashboard/seller");
        } else {
          router.push("/onboarding");
        }
      } else {
        router.push("/dashboard/customer");
      }

    } catch (err: any) {
      setLoading(false);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    setLoading(true);
    try {
      const backendRole = mapRoleToBackend(role);

      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          full_name: name,
          role: backendRole,
        }),
      });

      const res = await response.json();

      if (!response.ok || !res.success) {
        throw new Error(res.message || "Registration failed. Please try again.");
      }

      const { user: backendUser, tokens } = res.data;
      const frontendRole = mapRoleToFrontend(backendUser.role);

      const uiUser: User = {
        id: backendUser.id,
        email: backendUser.email,
        name: backendUser.full_name || backendUser.email.split("@")[0],
        role: frontendRole,
        onboardingCompleted: backendUser.onboarding_completed,
      };

      if (tokens) {
        setUser(uiUser);
        localStorage.setItem("user", JSON.stringify(uiUser));
        localStorage.setItem("auth_token", tokens.access_token);
        localStorage.setItem("refresh_token", tokens.refresh_token);

        document.cookie = `auth_token=${tokens.access_token}; path=/; max-age=3600; SameSite=Strict`;
        document.cookie = `user_role=${frontendRole}; path=/; max-age=604800; SameSite=Strict`;
        document.cookie = `onboarding_completed=${backendUser.onboarding_completed ? 'true' : 'false'}; path=/; max-age=604800; SameSite=Strict`;

        if (frontendRole === "MASTER_ADMIN") {
          router.push("/dashboard/admin");
        } else if (frontendRole === "SELLER") {
          if (backendUser.onboarding_completed) {
            router.push("/dashboard/seller");
          } else {
            router.push("/onboarding");
          }
        } else {
          router.push("/dashboard/customer");
        }
      } else {
        // Verification required flow
        throw new Error("Registration successful! Please check your email to verify your account before logging in.");
      }

    } catch (err: any) {
      setLoading(false);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async (idToken: string, role: string) => {
    setLoading(true);
    try {
      const backendRole = mapRoleToBackend(role);

      const response = await fetch(`${API_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id_token: idToken,
          role: backendRole,
        }),
      });

      const res = await response.json();

      if (!response.ok || !res.success) {
        throw new Error(res.message || "Google authentication failed.");
      }

      const { user: backendUser, tokens } = res.data;
      const frontendRole = mapRoleToFrontend(backendUser.role);

      const uiUser: User = {
        id: backendUser.id,
        email: backendUser.email,
        name: backendUser.full_name || backendUser.email.split("@")[0],
        role: frontendRole,
        onboardingCompleted: backendUser.onboarding_completed,
      };

      setUser(uiUser);
      localStorage.setItem("user", JSON.stringify(uiUser));
      localStorage.setItem("auth_token", tokens.access_token);
      localStorage.setItem("refresh_token", tokens.refresh_token);

      document.cookie = `auth_token=${tokens.access_token}; path=/; max-age=3600; SameSite=Strict`;
      document.cookie = `user_role=${frontendRole}; path=/; max-age=604800; SameSite=Strict`;
      document.cookie = `onboarding_completed=${backendUser.onboarding_completed ? 'true' : 'false'}; path=/; max-age=604800; SameSite=Strict`;

      // Redirect to correct dashboard
      if (frontendRole === "MASTER_ADMIN") {
        router.push("/dashboard/admin");
      } else if (frontendRole === "SELLER") {
        if (backendUser.onboarding_completed) {
          router.push("/dashboard/seller");
        } else {
          router.push("/onboarding");
        }
      } else {
        router.push("/dashboard/customer");
      }

    } catch (err: any) {
      setLoading(false);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem("auth_token");
      if (token) {
        await fetch(`${API_URL}/auth/logout`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.warn("Logout endpoint call failed (ignoring client-side cleanup complete)", err);
    }

    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("auth_token");
    localStorage.removeItem("refresh_token");
    document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    document.cookie = "user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    document.cookie = "onboarding_completed=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
