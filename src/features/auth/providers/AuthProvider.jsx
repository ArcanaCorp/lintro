"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { authService } from "../services/authService";
import { profileService } from "../services/profileService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [profileLoading, setProfileLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        const current = await authService.getUser();
        setUser(current);
        return current;
    }, []);

    useEffect(() => {
        let active = true;

        authService
            .getSession()
            .then((current) => {
                if (!active) return;

                setSession(current);
                setUser(current?.user ?? null);
                setProfile(null);
                setProfileLoading(Boolean(current?.user));
            })
            .catch((error) => {
                console.error("Error cargando sesión:", error);
                if (active) setProfileLoading(false);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        const {
            data: { subscription },
        } = authService.onAuthStateChange((_event, current) => {
            if (!active) return;

            setSession(current);
            setUser(current?.user ?? null);
            setProfile(null);
            setProfileLoading(Boolean(current?.user));
            setLoading(false);
        });

        return () => {
            active = false;
            subscription.unsubscribe();
        };
    }, []);

    useEffect(() => {
        if (!user?.id) return;

        let active = true;

        profileService
            .getByUserId(user.id)
            .then((data) => {
                if (active) setProfile(data);
            })
            .catch((error) => {
                console.error("Error cargando perfil:", error);
                if (active) setProfile(null);
            })
            .finally(() => {
                if (active) setProfileLoading(false);
            });

        return () => {
            active = false;
        };
    }, [user?.id]);

    const logout = useCallback(() => authService.signOut(), []);

    return (
        <AuthContext.Provider
            value={{
                user,
                session,
                profile,
                loading,
                profileLoading,
                isAuthenticated: Boolean(user),
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
