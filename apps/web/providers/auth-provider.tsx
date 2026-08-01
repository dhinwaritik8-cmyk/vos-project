"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import authService from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthContext =
  createContext<boolean>(false);

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const {
    user,
    refreshToken,
    restore,
    logout,
    setLoading,
  } = useAuthStore();

  const [ready, setReady] =
    useState(false);

  useEffect(() => {
    let mounted = true;

    const bootstrap = async () => {
      console.log("AUTH BOOTSTRAP START");

      try {
        setLoading(true);

        if (!refreshToken) {
          if (mounted) {
            setLoading(false);
            console.log("READY = TRUE");
          setReady(true);
          }
          return;
        }

        console.log("CALLING REFRESH");

        const tokens =
          await authService.refresh(
            refreshToken,
          );

        console.log("CALLING ME");

        const currentUser =
          await authService.me(
            tokens.accessToken,
          );

        if (!mounted) return;

        restore(
          currentUser,
          tokens.accessToken,
          tokens.refreshToken,
        );
      } catch (err) {
        console.error(
          "Session restore failed",
          err,
        );

        if (mounted) {
          logout();
        }
      } finally {
        if (mounted) {
          setLoading(false);
          console.log("READY = TRUE");
          setReady(true);
        }
      }
    };

    bootstrap();

    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg font-medium">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={!!user}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);