import { supabase } from "@/libs/supabase/client";

const FREE_LINK_LIMIT = 5;

const generateSlug = (length = 8) => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const values = crypto.getRandomValues(new Uint8Array(length));

    return Array.from(values, (value) => chars[value % chars.length]).join("");
};

export const createLink = async ({ phone, name = "", message = "" }) => {
    try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        const userId = authError ? null : authData?.user?.id ?? null;

        if (userId) {
            const [{ count, error: countError }, { data: profile, error: profileError }] =
                await Promise.all([
                    supabase.from("links").select("id", { count: "exact", head: true }).eq("user_id", userId),
                    supabase.from("profiles").select("plan").eq("id", userId).maybeSingle(),
                ]);

            if (countError) throw countError;
            if (profileError) throw profileError;

            const isPremium = ["premium", "pro", "paid"].includes(
                String(profile?.plan ?? "free").toLowerCase()
            );

            if (!isPremium && (count ?? 0) >= FREE_LINK_LIMIT) {
                return {
                    success: false,
                    code: "FREE_LINK_LIMIT",
                    error: "Alcanzaste el límite de 5 enlaces del plan Gratis. Conoce los planes disponibles en Facturación.",
                };
            }
        }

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

        return { success: true, data: data ?? { slug, ...payload } };
    } catch (error) {
        console.error("Error al crear link:", error);
        return { success: false, error: error.message, code: error.code };
    }
};

export const getLinksAll = async () => {
    try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        const userId = authError ? null : authData?.user?.id ?? null;

        if (!userId) {
            return { ok: true, data: [], error: null, message: "No hay una sesión autenticada." };
        }

        const { data, error } = await supabase
            .from("links")
            .select("*")
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) throw error;
        return { ok: true, data: data ?? [], error: null, message: "Éxito" };
    } catch (error) {
        return { ok: false, data: null, error, message: error.message };
    }
};

export const updateLink = async (linkId, values) => {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) throw authError || new Error("Debes iniciar sesión.");

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", authData.user.id)
        .maybeSingle();

    if (profileError) throw profileError;

    const isPremium = ["premium", "pro", "paid"].includes(
        String(profile?.plan ?? "free").toLowerCase()
    );

    if (!isPremium) {
        throw new Error("Editar enlaces es una función Premium. Consulta los planes en Facturación.");
    }

    const { data, error } = await supabase
        .from("links")
        .update({
            name: values.name,
            phone_number: values.phone,
            message: values.message,
        })
        .eq("id", linkId)
        .eq("user_id", authData.user.id)
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const deleteLink = async (linkId) => {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) throw authError || new Error("Debes iniciar sesión.");

    const { error } = await supabase
        .from("links")
        .delete()
        .eq("id", linkId)
        .eq("user_id", authData.user.id);

    if (error) throw error;
};


export const getLinkAnalytics = async (days = 7) => {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
        throw authError || new Error("Debes iniciar sesión para consultar las analíticas.");
    }

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", authData.user.id)
        .maybeSingle();

    if (profileError) throw profileError;

    const isPremium = ["premium", "pro", "paid"].includes(
        String(profile?.plan ?? "free").toLowerCase()
    );

    if (!isPremium) {
        return { isPremium: false, totalClicks: 0, daily: [] };
    }

    const safeDays = Math.min(Math.max(Number(days) || 7, 1), 90);
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);
    start.setUTCDate(start.getUTCDate() - (safeDays - 1));

    const { data: ownedLinks, error: linksError } = await supabase
        .from("links")
        .select("id")
        .eq("user_id", authData.user.id);

    if (linksError) throw linksError;

    const linkIds = (ownedLinks ?? []).map((link) => link.id);
    const daily = Array.from({ length: safeDays }, (_, index) => {
        const date = new Date(start);
        date.setUTCDate(start.getUTCDate() + index);
        return { date: date.toISOString().slice(0, 10), clicks: 0 };
    });

    if (!linkIds.length) {
        return { isPremium: true, totalClicks: 0, daily };
    }

    const { data: events, error: eventsError } = await supabase
        .from("link_events")
        .select("created_at, event_type")
        .in("link_id", linkIds)
        .eq("event_type", "redirect")
        .gte("created_at", start.toISOString())
        .order("created_at", { ascending: true });

    if (eventsError) throw eventsError;

    const byDate = new Map(daily.map((item) => [item.date, item]));
    for (const event of events ?? []) {
        const date = new Date(event.created_at).toISOString().slice(0, 10);
        const bucket = byDate.get(date);
        if (bucket) bucket.clicks += 1;
    }

    return {
        isPremium: true,
        totalClicks: daily.reduce((total, item) => total + item.clicks, 0),
        daily,
    };
};
