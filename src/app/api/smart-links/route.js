import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const reply = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
const check = ({ data, error }) => { if (error) throw error; return data; };

async function context(request) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const token = request.headers.get("authorization")?.replace(/^Bearer /i, "");
    if (!url || !key) return { failure: reply({ error: "Configuración del servidor incompleta." }, 503) };
    if (!token) return { failure: reply({ error: "Inicia sesión." }, 401) };
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await db.auth.getUser(token);
    if (error || !data.user) return { failure: reply({ error: "Sesión inválida." }, 401) };
    const profile = check(await db.from("profiles").select("plan").eq("id", data.user.id).maybeSingle());
    if (!["premium", "pro", "paid"].includes(String(profile?.plan).toLowerCase()))
        return { failure: reply({ error: "Smart Links requiere un plan premium." }, 403) };
    return { db, userId: data.user.id };
}

async function owned(db, userId, id) {
    return check(await db.from("links").select("*").eq("id", id).eq("user_id", userId).eq("type", "smart").maybeSingle());
}

export async function GET(request) {
    try {
        const ctx = await context(request);
        if (ctx.failure) return ctx.failure;
        const { db, userId } = ctx;
        const slug = new URL(request.url).searchParams.get("slug");
        if (slug !== null) {
            if (!/^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(slug) || ["dashboard","api","login","register","app","auth","admin","pricing"].includes(slug)) return reply({ available:false });
            const exclude = new URL(request.url).searchParams.get("exclude");
            let query = db.from("links").select("id").eq("slug",slug);
            if (exclude && /^[0-9a-f-]{36}$/i.test(exclude) && await owned(db,userId,exclude)) query = query.neq("id",exclude);
            return reply({ available: !check(await query.maybeSingle()) });
        }
        const links = check(await db.from("links").select("*").eq("user_id", userId).eq("type", "smart").order("created_at", { ascending: false }));
        const result = await Promise.all(links.map(async link => {
            const [settings, destinations, rules, assignments, events] = await Promise.all([
                db.from("smart_links").select("*").eq("link_id", link.id).maybeSingle(),
                db.from("smart_link_destinations").select("*").eq("link_id", link.id),
                db.from("smart_link_rules").select("*").eq("link_id", link.id).order("position"),
                db.from("smart_link_rule_destinations").select("*").eq("link_id", link.id),
                db.from("smart_link_events").select("id", { count: "exact", head: true }).eq("link_id", link.id),
            ]);
            const ds = check(destinations);
            const metrics = await Promise.all(ds.map(async d => {
                const r = await db.from("smart_link_events").select("id",{ count:"exact",head:true }).eq("link_id",link.id).eq("destination_id",d.id);
                return { id:d.id, visits:r.error ? null : r.count };
            }));
            return { ...link, metrics, settings:check(settings), destinations:ds, rules:check(rules),
                assignments: check(assignments), visits: events.error ? null : events.count };
        }));
        return reply({ links: result });
    } catch (error) { console.error("[SMART_LINKS]", error.code); return reply({ error: "No se pudieron cargar los enlaces." }, 500); }
}

function validate(body) {
    const name = String(body.name || "").trim();
    if (!name || name.length > 100 || !Array.isArray(body.destinations) || !body.destinations.length || body.destinations.length > 20) return null;
    const destinations = body.destinations.map(d => ({
        name: String(d.name || "").trim(), phone_number: String(d.phone_number || "").replace(/\D/g, ""),
        message: String(d.message || ""), is_active: true
    }));
    if (destinations.some(d => !d.name || d.name.length > 100 || !/^[1-9]\d{7,14}$/.test(d.phone_number) || d.message.length > 1000)) return null;
    if (!Number.isInteger(body.defaultIndex) || !destinations[body.defaultIndex]) return null;
    if (!Array.isArray(body.rules) || body.rules.length > 20) return null;
    for (const r of body.rules) {
        if (!["location","referrer","schedule","random"].includes(r.type) || !r.configuration || typeof r.configuration !== "object" || Array.isArray(r.configuration)) return null;
        if (!Array.isArray(r.targets) || !r.targets.length || r.targets.some(t => !Number.isInteger(t.index) || !destinations[t.index] || !Number.isInteger(t.weight) || t.weight < 1 || t.weight > 10000) || new Set(r.targets.map(t => t.index)).size !== r.targets.length) return null;
    }
    const slug = String(body.slug || "").trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(slug) || ["dashboard","api","login","register","app","auth","admin","pricing"].includes(slug)) return null;
    return { name, destinations, slug };
}

export async function POST(request) { return save(request, false); }
export async function PUT(request) { return save(request, true); }

async function save(request, editing) {
    try {
        const ctx = await context(request);
        if (ctx.failure) return ctx.failure;
        const { db, userId } = ctx;
        const body = await request.json();
        const valid = validate(body);
        if (!valid) return reply({ error: "Revisa el nombre, los teléfonos y las reglas." }, 400);
        let id = body.id;
        if (editing) {
            if (!id || !await owned(db, userId, id)) return reply({ error: "Enlace no encontrado." }, 404);
            const existing = check(await db.from("links").select("id").eq("slug", valid.slug).neq("id", id).maybeSingle());
            if (existing) return reply({ error: "Este slug ya está en uso." }, 409);
        } else {
            const link = check(await db.from("links").insert({ user_id: userId, name: valid.name,
                slug: valid.slug, type: "smart", status: "paused",
                phone_number: valid.destinations[body.defaultIndex].phone_number, message: "" }).select("id").single());
            id = link.id;
        }
        // Pause while replacing configuration. On failure the link stays paused.
        check(await db.from("links").update({ status: "paused" }).eq("id", id).eq("user_id", userId));
        const old = check(await db.from("smart_links").select("link_id").eq("link_id", id).maybeSingle());
        if (!old) check(await db.from("smart_links").insert({ link_id: id }));
        check(await db.from("smart_links").update({ default_destination_id: null, published_at: null }).eq("link_id", id));
        check(await db.from("smart_link_rule_destinations").delete().eq("link_id", id));
        check(await db.from("smart_link_rules").delete().eq("link_id", id));
        // Preserve historical events: deactivate old destinations instead of deleting them.
        check(await db.from("smart_link_destinations").update({ is_active: false }).eq("link_id", id));
        const dest = check(await db.from("smart_link_destinations").insert(valid.destinations.map(d => ({ ...d, link_id: id }))).select("id"));
        for (const [position, rule] of body.rules.entries()) {
            const row = check(await db.from("smart_link_rules").insert({ link_id: id, type: rule.type,
                position, configuration: rule.configuration, is_active: rule.is_active !== false }).select("id").single());
            check(await db.from("smart_link_rule_destinations").insert(rule.targets.map(t => ({
                link_id: id, rule_id: row.id, destination_id: dest[t.index].id, weight: t.weight
            }))));
        }
        check(await db.from("smart_links").update({ default_destination_id: dest[body.defaultIndex].id,
            published_at: body.publish === false ? null : new Date().toISOString() }).eq("link_id", id));
        check(await db.from("links").update({ name: valid.name, slug: valid.slug, status: body.publish === false ? "paused" : "active",
            updated_at: new Date().toISOString() }).eq("id", id).eq("user_id", userId));
        return reply({ id });
    } catch (error) { if (error.code === "23505") return reply({ error: "Este slug ya está en uso." }, 409); console.error("[SMART_LINK_SAVE]", error.code); return reply({ error: "No se pudo guardar. Si el enlace existía, revisa su estado antes de reintentar." }, 500); }
}

export async function PATCH(request) {
    try {
        const ctx = await context(request);
        if (ctx.failure) return ctx.failure;
        const { id,status } = await request.json();
        if (!["active","paused"].includes(status)) return reply({ error:"Estado inválido." },400);
        if (!id || !await owned(ctx.db,ctx.userId,id)) return reply({ error:"Enlace no encontrado." },404);
        if (status === "active") {
            const settings = check(await ctx.db.from("smart_links").select("default_destination_id").eq("link_id",id).maybeSingle());
            if (!settings?.default_destination_id) return reply({ error:"Configura un destino primero." },400);
            check(await ctx.db.from("smart_links").update({ published_at:new Date().toISOString() }).eq("link_id",id));
        }
        check(await ctx.db.from("links").update({ status,updated_at:new Date().toISOString() }).eq("id",id).eq("user_id",ctx.userId));
        return reply({ ok:true });
    } catch { return reply({ error:"No se pudo cambiar el estado." },500); }
}

export async function DELETE(request) {
    try {
        const ctx = await context(request);
        if (ctx.failure) return ctx.failure;
        const id = new URL(request.url).searchParams.get("id");
        if (!id || !await owned(ctx.db, ctx.userId, id)) return reply({ error: "Enlace no encontrado." }, 404);
        check(await ctx.db.from("links").delete().eq("id",id).eq("user_id",ctx.userId).eq("type","smart"));
        return reply({ ok: true });
    } catch { return reply({ error: "No se pudo eliminar." }, 500); }
}
