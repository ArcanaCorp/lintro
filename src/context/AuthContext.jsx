"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/libs/supabase/client";
import { authService } from "@/features/auth/services/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const router = useRouter();
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [profileLoading, setProfileLoading] = useState(false);
    const [profileError, setProfileError] = useState(null);

    useEffect(() => {
        let mounted = true;
        let authEventReceived = false;

        const handleOAuthReturn = (currentSession) => {
            if (!currentSession?.user || typeof window === "undefined") return;

            const hasOAuthResponse =
                window.location.hash.includes("access_token") ||
                window.location.hash.includes("refresh_token") ||
                new URLSearchParams(window.location.search).has("code");

            if (!hasOAuthResponse) return;

            window.history.replaceState(
                window.history.state,
                document.title,
                window.location.pathname
            );
            router.replace("/dashboard");
        };

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, currentSession) => {
            authEventReceived = true;
            if (!mounted) return;

            setSession(currentSession);
            setLoading(false);

            if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
                handleOAuthReturn(currentSession);
            }
        });

        supabase.auth.getSession().then(({ data, error }) => {
            if (!mounted || authEventReceived) return;

            setSession(error ? null : data.session);
            setLoading(false);
            handleOAuthReturn(error ? null : data.session);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [router]);

    useEffect(() => {
        let active = true;

        const fetchProfile = async () => {
            const userId = session?.user?.id;

            if (!userId) {
                setProfile(null);
                setProfileError(null);
                setProfileLoading(false);
                return;
            }

            setProfileLoading(true);
            setProfileError(null);

            try {
                const data = await authService.getProfile(userId);
                if (active) setProfile(data);
            } catch (error) {
                if (active) {
                    setProfile(null);
                    setProfileError(error.message);
                }
            } finally {
                if (active) setProfileLoading(false);
            }
        };

        fetchProfile();
        return () => {
            active = false;
        };
    }, [session?.user?.id]);

    const isAuthenticated = Boolean(session?.user);
    const authStatus = loading
        ? "loading"
        : isAuthenticated
            ? "authenticated"
            : "unauthenticated";

    const contextValue = {
        session,
        user: session?.user ?? null,
        profile,
        isAuthenticated,
        isLoggedIn: isAuthenticated,
        loading: loading || profileLoading,
        authLoading: loading,
        profileLoading,
        profileError,
        authStatus,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }

    return context;
};
