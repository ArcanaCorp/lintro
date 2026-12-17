import { db } from "@/libs/supabase";

const generateSlug = (length = 8) => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const values = crypto.getRandomValues(new Uint8Array(length));

    return Array.from(
        values,
        value => chars[value % chars.length]
    ).join("");
};

export const createLink = async ({ phone, name = "Mi negocio", message = "" }) => {
    try {
        // Obtener usuario si existe una sesión
        let userId = null;

        try {
            const { data, error } = await db.auth.getUser();

            if (!error && data?.user) {
                userId = data.user.id;
            }
        } catch {
            // Continuar como visitante
        }

        const slug = generateSlug();

        const payload = {
            user_id: userId,
            slug,
            name,
            phone_number: phone,
            message
        };

        // Crear link
        let query = db
            .from("links")
            .insert(payload);

        // Solo usuarios autenticados pueden recuperar el registro
        if (userId) {
            query = query.select().single();
        }

        const { data, error } = await query;

        if (error) throw error;

        return {
            success: true,
            data: data ?? {
                slug,
                ...payload
            }
        };

    } catch (error) {
        console.error("Error al crear link:", error);

        return {
            success: false,
            error: error.message,
            code: error.code
        };
    }
};

export const getLinksAll = async () => {
    try {

        let userId = null;

        try {
            const { data, error } = await db.auth.getUser();

            if (!error && data?.user) {
                userId = data.user.id;
            }
        } catch {
            userId = null;
        }

        const { data, error } = await db
            .from('links')
            .select('*')
            .eq('user_id', userId)

        if (error) throw new Error("Error al obtener los links.");
        
            return {
                ok: true,
                data,
                error,
                message: 'Éxito'
            }

    } catch (error) {
        return {
            ok: false,
            data: null,
            error,
            message: error.message
        }
    }
}