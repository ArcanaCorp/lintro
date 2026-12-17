import { supabase } from "@/libs/supabase/client";

const PREMIUM_PLANS = ["premium", "pro", "paid"];

const toDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

export const getPremiumLinkAnalytics = async () => {
    const { data: authData, error: authError } = await supabase.auth.getUser();

    if (authError) throw authError;
    if (!authData?.user) throw new Error("Debes iniciar sesión para consultar las analíticas.");

    const userId = authData.user.id;
    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", userId)
        .maybeSingle();

    if (profileError) throw profileError;

    const isPremium = PREMIUM_PLANS.includes(String(profile?.plan ?? "free").toLowerCase());

    if (!isPremium) {
        return { isPremium: false, totalClicks: 0, daily: [] };
    }

    const { data: links, error: linksError } = await supabase
        .from("links")
        .select("id")
        .eq("user_id", userId);

    if (linksError) throw linksError;

    const linkIds = (links ?? []).map((link) => link.id);
    const today = new Date();
    const daily = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - (6 - index));
        return {
            date: toDateKey(date),
            label: date.toLocaleDateString("es-PE", { weekday: "short" }).replace(".", ""),
            clicks: 0,
        };
    });

    if (!linkIds.length) {
        return { isPremium: true, totalClicks: 0, daily };
    }

    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() - 6);

    const { data: events, error: eventsError } = await supabase
        .from("link_events")
        .select("link_id, event_type, created_at")
        .in("link_id", linkIds)
        .eq("event_type", "redirect")
        .gte("created_at", startDate.toISOString())
        .order("created_at", { ascending: true });

    if (eventsError) throw eventsError;

    const dailyByDate = new Map(daily.map((item) => [item.date, item]));

    (events ?? []).forEach((event) => {
        const dateKey = toDateKey(new Date(event.created_at));
        const day = dailyByDate.get(dateKey);
        if (day) day.clicks += 1;
    });

    return {
        isPremium: true,
        totalClicks: daily.reduce((total, item) => total + item.clicks, 0),
        daily,
    };
};
