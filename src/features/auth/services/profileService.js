import { createClient } from "@/lib/supabase/client";

const ALLOWED_PROFILE_FIELDS = new Set(["full_name", "avatar_url"]);

function pickAllowedProfileFields(updates) {
    if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
        throw new TypeError("Los datos del perfil no son válidos.");
    }

    return Object.fromEntries(
        Object.entries(updates).filter(([field]) =>
            ALLOWED_PROFILE_FIELDS.has(field)
        )
    );
}

export const profileService = {
    async getByUserId(userId) {
        if (!userId) throw new TypeError("Se requiere el identificador del usuario.");

        const { data, error } = await createClient()
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .maybeSingle();

        if (error) throw error;
        return data;
    },

    async update(userId, updates) {
        if (!userId) throw new TypeError("Se requiere el identificador del usuario.");

        const safeUpdates = pickAllowedProfileFields(updates);
        if (Object.keys(safeUpdates).length === 0) {
            throw new TypeError("No hay campos de perfil permitidos para actualizar.");
        }

        const { data, error } = await createClient()
            .from("profiles")
            .update(safeUpdates)
            .eq("id", userId)
            .select("*")
            .single();

        if (error) throw error;
        return data;
    },
};
