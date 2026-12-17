import { supabase } from "@/libs/supabase/client";

const generateSlug = (length = 8) => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const values = crypto.getRandomValues(new Uint8Array(length));

    return Array.from(values, (value) => chars[value % chars.length]).join("");
};

export const createLink = async ({ phone, name = "Mi negocio", message = "" }) => {
    try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        const userId = authError ? null : authData?.user?.id ?? null;
        const slug = generateSlug();

        const payload = {
            user_id: userId,
            slug,
            name,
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

        let query = supabase.from("links").select("*");
        query = userId
            ? query.eq("user_id", userId)
            : query.is("user_id", null);

        const { data, error } = await query;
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
