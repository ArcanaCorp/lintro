"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { db } from "@/libs/supabase";
import { authService } from "@/services/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [profileLoading, setProfileLoading] = useState(false);

    const [profileError, setProfileError] = useState(null);

    // 1. Escuchar y recuperar la sesión
    useEffect(() => {
        let mounted = true;
        let authEventReceived = false;

        const {
            data: { subscription },
        } = db.auth.onAuthStateChange((event, currentSession) => {
            authEventReceived = true;

            if (!mounted) return;

            setSession(currentSession);
            setLoading(false);
        });

        // Recuperar la sesión inicial
        db.auth.getSession().then(({ data, error }) => {
            if (!mounted || authEventReceived) return;

            setSession(error ? null : data.session);
            setLoading(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    // 2. Obtener perfil cuando cambia el usuario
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

                if (active) {
                    setProfile(data);
                }
            } catch (error) {
                if (active) {
                    setProfile(null);
                    setProfileError(error.message);
                }
            } finally {
                if (active) {
                    setProfileLoading(false);
                }
            }
        };

        fetchProfile();

        return () => {
            active = false;
        };
    }, [session?.user?.id]);

    // 3. Estado de autenticación
    const isAuthenticated = Boolean(session?.user);

    const authStatus = loading ? "loading" : isAuthenticated ? "authenticated" : "unauthenticated";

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
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
};