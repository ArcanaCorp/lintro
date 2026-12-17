"use client";
import { useEffect, useState } from "react";
import { Waypoints, Plus, Copy } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/libs/supabase/client";
import "./smart-links.css";

const fresh = () => ({ name: "", destinations: [{ name: "Principal", phone_number: "", message: "" }], defaultIndex: 0, rules: [] });
const types = { location: "País", referrer: "Origen", schedule: "Horario", random: "Distribución aleatoria" };
const configFor = type => type === "location" ? { countries: ["PE"] } : type === "referrer" ? { sources: ["direct"] } :
    type === "schedule" ? { timezone: "America/Lima", windows: [{ days: [1,2,3,4,5], start: "09:00", end: "18:00" }] } : {};

export default function SmartLinksPage() {
    const { session, profile, loading } = useAuth();
    const premium = ["premium","pro","paid"].includes(String(profile?.plan).toLowerCase());
    const [links, setLinks] = useState([]);
    const [editor, setEditor] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [ready, setReady] = useState(false);

    async function api(method = "GET", body, id) {
        const { data } = await supabase.auth.getSession();
        const response = await fetch("/api/smart-links" + (id ? "?id=" + encodeURIComponent(id) : ""), {
            method, headers: { "Content-Type": "application/json", Authorization: "Bearer " + (data.session?.access_token || "") },
            ...(body ? { body: JSON.stringify(body) } : {})
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Error de conexión.");
        return result;
    }
    async function reload() {
        const result = await api();
        setLinks(result.links);
        setReady(true);
    }
    useEffect(() => {
        let active = true;
        if (session?.user?.id && premium) {
            api().then(r => { if (active) { setLinks(r.links); setReady(true); } })
                .catch(e => { if (active) { setError(e.message); setReady(true); } });
        }
        return () => { active = false; };
    }, [session?.user?.id, premium]);

    function change(patch) { setEditor(e => ({ ...e, ...patch })); }
    function destination(i, patch) { change({ destinations: editor.destinations.map((d,j) => j === i ? { ...d, ...patch } : d) }); }
    function rule(i, patch) { change({ rules: editor.rules.map((r,j) => j === i ? { ...r, ...patch } : r) }); }
    async function save(publish) {
        setBusy(true); setError("");
        try {
            const rules = editor.rules.map(r => {
                const configuration = JSON.parse(r.configText);
                return { type: r.type, configuration, is_active: r.is_active, targets: r.targets };
            });
            await api(editor.id ? "PUT" : "POST", { ...editor, rules, publish });
            setEditor(null); await reload();
        } catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    function edit(link) {
        const ds = link.destinations.filter(d => d.is_active);
        setEditor({ id: link.id, name: link.name, destinations: ds,
            defaultIndex: Math.max(0, ds.findIndex(d => d.id === link.settings?.default_destination_id)),
            rules: link.rules.map(r => ({ type: r.type, is_active: r.is_active, configText: JSON.stringify(r.configuration, null, 2),
                targets: link.assignments.filter(a => a.rule_id === r.id).map(a => ({
                    index: ds.findIndex(d => d.id === a.destination_id), weight: a.weight
                })).filter(t => t.index >= 0) })) });
        setError("");
    }
    async function pause(id) {
        setBusy(true); setError("");
        try { await api("DELETE", null, id); await reload(); } catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    async function copy(slug) {
        try { await navigator.clipboard.writeText(window.location.origin + "/" + slug); setError("Enlace copiado."); }
        catch { setError("No se pudo copiar el enlace."); }
    }

    if (loading) return <p>Cargando…</p>;
    if (!session) return <p>Inicia sesión para administrar tus enlaces.</p>;
    if (!premium) return <section className="smart-page"><h1>Enlaces inteligentes</h1><p>Esta función requiere un plan premium.</p><a href="/dashboard/billing">Ver planes</a></section>;

    return <section className="smart-page">
        <div className="smart-heading"><div><span className="dashboard-eyebrow">GESTIÓN</span><h1>Enlaces inteligentes</h1>
            <p>Distribuye contactos de WhatsApp según país, origen, horario o peso.</p></div>
            {!editor && <button className="btn btn--primary" onClick={() => { setEditor(fresh()); setError(""); }}><Plus size={18}/> Crear enlace</button>}
        </div>
        {error && <p role="status">{error}</p>}
        {editor ? <div className="smart-panel">
            <h2>{editor.id ? "Editar enlace" : "Nuevo enlace inteligente"}</h2>
            <label>Nombre del enlace<input value={editor.name} onChange={e => change({ name: e.target.value })}/></label>
            <h3>Destinos de WhatsApp</h3>
            {editor.destinations.map((d,i) => <div className="smart-panel" key={i}>
                <label>Nombre<input value={d.name} onChange={e => destination(i,{ name: e.target.value })}/></label>
                <label>Teléfono internacional<input placeholder="51999999999" value={d.phone_number} onChange={e => destination(i,{ phone_number: e.target.value })}/></label>
                <label>Mensaje<input maxLength={1000} value={d.message} onChange={e => destination(i,{ message: e.target.value })}/></label>
                <label><input type="radio" checked={editor.defaultIndex === i} onChange={() => change({ defaultIndex: i })}/> Destino predeterminado</label>
            </div>)}
            <button disabled={editor.destinations.length >= 20} onClick={() => change({ destinations: [...editor.destinations, { name: "", phone_number: "", message: "" }] })}>+ Añadir destino</button>
            <h3>Reglas</h3>
            <p>Prioridad: país, origen, horario, aleatorio. Sin coincidencia se usa el destino predeterminado.</p>
            {editor.rules.map((r,i) => <div className="smart-panel" key={i}>
                <label>Tipo<select value={r.type} onChange={e => rule(i,{ type: e.target.value, configText: JSON.stringify(configFor(e.target.value),null,2) })}>
                    {Object.entries(types).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
                <label><input type="checkbox" checked={r.is_active !== false} onChange={e => rule(i,{ is_active: e.target.checked })}/> Activa</label>
                {r.type !== "random" && <label>Configuración JSON<textarea rows={6} value={r.configText} onChange={e => rule(i,{ configText: e.target.value })}/></label>}
                <p>Destinos y pesos</p>
                {editor.destinations.map((d,j) => {
                    const target = r.targets.find(t => t.index === j);
                    return <div className="smart-target" key={j}><label><input type="checkbox" checked={!!target} onChange={e => rule(i,{ targets: e.target.checked ? [...r.targets,{ index:j, weight:1 }] : r.targets.filter(t => t.index !== j) })}/> {d.name || "Destino " + (j+1)}</label>
                        {target && r.type === "random" && <input type="number" min="1" max="10000" value={target.weight} onChange={e => rule(i,{ targets: r.targets.map(t => t.index === j ? { ...t, weight: Number(e.target.value) } : t) })}/>}</div>;
                })}
                <button onClick={() => change({ rules: editor.rules.filter((_,j) => i !== j) })}>Quitar regla</button>
            </div>)}
            <button onClick={() => change({ rules: [...editor.rules,{ type:"location", is_active:true, configText:JSON.stringify(configFor("location"),null,2), targets:[{ index:editor.defaultIndex, weight:1 }] }] })}>+ Añadir regla</button>
            <div className="smart-actions">
                <button disabled={busy} onClick={() => save(true)}>Publicar</button>
                <button disabled={busy} onClick={() => save(false)}>Guardar borrador</button>
                <button disabled={busy} onClick={() => { setEditor(null); setError(""); }}>Cancelar</button>
            </div>
        </div> : <div className="smart-panel">
            {!ready ? <p>Cargando enlaces…</p> : links.length === 0 ? <><Waypoints size={28}/><h2>Aún no tienes enlaces inteligentes</h2><p>Crea tu primer enlace para configurar destinos y reglas.</p></> :
                links.map(link => <article className="smart-panel" key={link.id}><h2>{link.name}</h2>
                    <p>/{link.slug} · {link.status === "active" ? "Activo" : "Pausado"} · {link.visits ?? "—"} eventos</p>
                    <div className="smart-actions"><button onClick={() => edit(link)}>Editar</button>
                        <button onClick={() => copy(link.slug)}><Copy size={16}/> Copiar</button>
                        <button disabled={busy || link.status === "paused"} onClick={() => pause(link.id)}>Pausar</button></div>
                </article>)}
        </div>}
    </section>;
}
