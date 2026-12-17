import { createClient } from "@supabase/supabase-js";
import { resolveSmartLink, whatsappUrl } from "../utils/resolve-smart-link.js";

function getAdmin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error("Configuración de Smart Links incompleta.");
    return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

function getSource(request) {
    try {
        const ref = new URL(request.headers.get("referer"));
        if (ref.origin === new URL(request.url).origin) return "internal";
        return ref.hostname.toLowerCase().replace(/^www\./, "");
    } catch {
        return "direct";
    }
}

export async function resolvePublicSmartLink(slug, request) {
    const db = getAdmin();
    const { data: link, error } = await db.from("links")
        .select("id,user_id,type,status").eq("slug", slug).maybeSingle();
    if (error) throw error;
    if (!link || link.type !== "smart" || link.status !== "active") return null;

    const { data: profile, error: profileError } = await db.from("profiles")
        .select("plan").eq("id", link.user_id).maybeSingle();
    if (profileError) throw profileError;
    if (!["premium", "pro", "paid"].includes(String(profile?.plan).toLowerCase())) return null;

    const [settings, destinations, rules, assignments] = await Promise.all([
        db.from("smart_links").select("default_destination_id,published_at").eq("link_id", link.id).maybeSingle(),
        db.from("smart_link_destinations").select("*").eq("link_id", link.id),
        db.from("smart_link_rules").select("*").eq("link_id", link.id),
        db.from("smart_link_rule_destinations").select("*").eq("link_id", link.id),
    ]);
    for (const result of [settings, destinations, rules, assignments]) {
        if (result.error) throw result.error;
    }
    if (!settings.data?.published_at) return null;

    // Only use a country header if the deployment proxy guarantees it is overwritten.
    const country = process.env.TRUST_VERCEL_COUNTRY_HEADER === "true"
        ? request.headers.get("x-vercel-ip-country") : null;
    const source = getSource(request);
    const result = resolveSmartLink({
        destinations: destinations.data ?? [],
        rules: (rules.data ?? []).map((rule) => ({
            ...rule,
            destinations: (assignments.data ?? []).filter((a) => a.rule_id === rule.id),
        })),
        defaultDestinationId: settings.data.default_destination_id,
        country, source,
    });
    if (!result) return null;
    const url = whatsappUrl(result.destination);
    const { error: eventError } = await db.from("smart_link_events").insert({
        link_id: link.id, destination_id: result.destination.id,
        rule_id: result.ruleId, country_code: country, source,
    });
    if (eventError) console.error("[SMART_LINK_EVENT]", eventError.code);
    return url;
}
