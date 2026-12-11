"use client";

import { createContext, useCallback, useEffect, useState } from "react";

import { db } from "@/libs/supabase";
import { authService } from "@/services/auth.service";
import { profileService } from "@/services/profile.service";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(true);

    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        const currentUser = await authService.getUser();
        setUser(currentUser);
        return currentUser;
    }, []);

    useEffect(() => {
        let mounted = true;

        const initializeAuth = async () => {
            try {
                const { data, error } = await db.auth.getSession();

                if (error) throw error;

                if (mounted) {
                    setSession(data.session);
                    setUser(data.session?.user ?? null);
                }
            } catch (error) {
                console.error("Error inicializando autenticación:", error);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        initializeAuth();

        const { data: { subscription } } = authService.onAuthStateChange((event, currentSession) => {
            if (!mounted) return;

            setSession(currentSession);
            setUser(currentSession?.user ?? null);
            setLoading(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    useEffect(() => {
        let active = true;

        const loadProfile = async () => {
            if (!user?.id) {
                setProfile(null);
                setProfileLoading(false);
                return;
            }

            setProfileLoading(true);

            try {
                const data = await profileService.getByUserId(user.id);

                if (active) {
                    setProfile(data);
                }
            } catch (error) {
                console.error("Error obteniendo perfil:", error);

                if (active) {
                    setProfile(null);
                }
            } finally {
                if (active) {
                    setProfileLoading(false);
                }
            }
        };

        loadProfile();

        return () => {
            active = false;
        };
    }, [user?.id]);

    const logout = useCallback(async () => {
        await authService.logout();
    }, []);

    const contextValue = {
        user,
        session,
        profile,
        loading,
        profileLoading,
        isAuthenticated: !!user,
        logout,
        refreshUser,
    }

    return (
        <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
    );
}