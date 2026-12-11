import { db } from "@/libs/supabase";

export const profileService = {
    // Obtener todas las columnas del perfil
    async getByUserId(userId) {
        const { data, error } = await db
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .maybeSingle();

        if (error) throw error;

        return data;
    },

    // Actualizar información del perfil
    async update(userId, updates) {
        const { data, error } = await db
            .from("profiles")
            .update(updates)
            .eq("id", userId)
            .select("*")
            .single();

        if (error) throw error;

        return data;
    },
};