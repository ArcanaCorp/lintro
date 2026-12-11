import { db } from "@/libs/supabase";

export const authService = {
    // Obtener usuario actual
    async getUser() {
        const { data, error } = await db.auth.getUser();

        if (error) throw error;

        return data.user;
    },

    // Iniciar sesión con correo
    async login({ email, password }) {
        const { data, error } = await db.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        return data;
    },

    // Registro con correo
    async register({ email, password }) {
        const { data, error } = await db.auth.signUp({
            email,
            password,
        });

        if (error) throw error;

        return data;
    },

    // Iniciar sesión con Google
    async loginWithGoogle() {

        const redirectTo = `${window.location.origin}/auth/callback`;

        const { data, error } = await db.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: redirectTo,
            },
        });

        if (error) throw error;

        return data;
    },

    // Cerrar sesión
    async logout() {
        const { error } = await db.auth.signOut();

        if (error) throw error;
    },

    // Recuperar contraseña
    async forgotPassword(email) {
        const { error } = await db.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/forgot-password`,
        });

        if (error) throw error;
    },

    // Actualizar contraseña
    async updatePassword(password) {
        const { data, error } = await db.auth.updateUser({
            password,
        });

        if (error) throw error;

        return data;
    },

    // Escuchar cambios de autenticación
    onAuthStateChange(callback) {
        return db.auth.onAuthStateChange(callback);
    },
};