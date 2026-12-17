import { db } from "@/libs/supabase";

export const authService = {
    async signIn(email, password) {
        const { data, error } = await db.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        return data;
    },

    async signUp(email, password) {
        const { data, error } = await db.auth.signUp({
            email,
            password,
        });

        if (error) throw error;

        return data;
    },

    async signInWithGoogle() {
        const { data, error } = await db.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/dashboard`,
            },
        });

        if (error) throw error;

        return data;
    },

    async signOut() {
        const { error } = await db.auth.signOut();

        if (error) throw error;
    },

    async getSession() {
        const { data, error } = await db.auth.getSession();

        if (error) throw error;

        return data.session;
    },

    async getProfile(userId) {
        const { data, error } = await db
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .maybeSingle();

        if (error) throw error;

        return data;
    },
};
