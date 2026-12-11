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
    const [profileLoading, setProfileLoading] = useState(false);

    useEffect(() => {
        let active = true;
        let authEventReceived = false;

        const {
            data: { subscription },
        } = authService.onAuthStateChange((_event, nextSession) => {
            if (!active) return;

            authEventReceived = true;
            const nextUser = nextSession?.user ?? null;

            setSession(nextSession);
            setUser(nextUser);
            setProfile(null);
            setProfileLoading(Boolean(nextUser));
            setLoading(false);
        });

        authService
            .getSession()
            .then((currentSession) => {
                if (!active || authEventReceived) return;

                const currentUser = currentSession?.user ?? null;
                setSession(currentSession);
                setUser(currentUser);
                setProfile(null);
                setProfileLoading(Boolean(currentUser));
            })
            .catch((error) => {
                console.error("Error cargando sesión:", error);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            subscription.unsubscribe();
        };
    }, []);

    useEffect(() => {
        if (!user?.id) return undefined;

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

    const refreshUser = useCallback(async () => {
        const current = await authService.getUser();
        setUser(current);

        if (!current) {
            setSession(null);
            setProfile(null);
            setProfileLoading(false);
        }

        return current;
    }, []);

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
