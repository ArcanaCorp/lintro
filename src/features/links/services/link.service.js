import { supabase } from "@/libs/supabase/client";

const generateSlug = (length = 8) => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const values = crypto.getRandomValues(new Uint8Array(length));

    return Array.from(values, (value) => chars[value % chars.length]).join("");
};

export const createLink = async ({ phone, name = "", message = "" }) => {
    try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        const userId = authError ? null : authData?.user?.id ?? null;
        const slug = generateSlug();

        const payload = {
            user_id: userId,
            slug,
            name: name || "Mi negocio",
            phone_number: phone,
            message,
        };

        let query = supabase.from("links").insert(payload);

        if (userId) query = query.select().single();

        const { data, error } = await query;
        if (error) throw error;

        return {
            success: true,
            data: data ?? { slug, ...payload },
        };
    } catch (error) {
        console.error("Error al crear link:", error);
        return {
            success: false,
            error: error.message,
            code: error.code,
        };
    }
};

export const getLinksAll = async () => {
    try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        const userId = authError ? null : authData?.user?.id ?? null;

        // Los enlaces anónimos no tienen un propietario consultable desde el panel.
        // No listar todos los registros con user_id NULL a visitantes.
        if (!userId) {
            return {
                ok: true,
                data: [],
                error: null,
                message: "No hay una sesión autenticada.",
            };
        }

        const { data, error } = await supabase
            .from("links")
            .select("*")
            .eq("user_id", userId);
        if (error) throw error;

        return {
            ok: true,
            data,
            error: null,
            message: "Éxito",
        };
    } catch (error) {
        return {
            ok: false,
            data: null,
            error,
            message: error.message,
        };
    }
};
