"use client";
import { useEffect, useState } from "react";
import { Waypoints, Plus, Copy } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/libs/supabase/client";
import Modal from "@/components/ui/Modal";
import LinkRow from "@/components/features/(dashboard)/LinkRow";
import { toast } from "sonner";

const fresh = () => ({ name: "", slug: "", destinations: [{ name: "Principal", phone_number: "", message: "" }], defaultIndex: 0, rules: [] });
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
        setEditor({ id: link.id, slug: link.slug, name: link.name, destinations: ds,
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

    return <section className="dashboard-links">
        <div className="dashboard-page-heading">
            <div><span className="dashboard-eyebrow">GESTIÓN</span><h1 className="dashboard-page-title">Enlaces inteligentes</h1>
                <p className="dashboard-page-description">Administra tus destinos y reglas de WhatsApp.</p></div>
            <button type="button" className="btn btn--primary" onClick={() => { setEditor(fresh()); setError(""); }}><Plus size={18}/> Nuevo enlace</button>
        </div>
        {error && <p role="status">{error}</p>}
        <div className="dashboard-list-card">
            <div className="dashboard-list-toolbar"><span className="dashboard-list-count">{links.length} enlaces</span></div>
            {!ready ? <p>Cargando enlaces…</p> : !links.length ? <div className="dashboard-empty-state"><Waypoints size={24}/><h2>Aún no tienes enlaces inteligentes</h2>
                <button className="btn btn--primary" onClick={() => { setEditor(fresh()); setError(""); }}>Crear enlace</button></div> : <>
                <div className="dashboard-links-table__head dashboard-links-table__head--actions">
                    <span>Enlace</span><span>WhatsApp</span><span>Tipo</span><span>Estado</span><span>Creado</span><span>Acciones</span>
                </div>
                <div className="dashboard-links-table">{links.map(link => <LinkRow key={link.id} link={link} isPremium onSmartEdit={edit} onSmartPause={pause} onChanged={reload}/>)}</div>
            </>}
        </div>
        <Modal isOpen={!!editor} onClose={() => { if (!busy) { setEditor(null); setError(""); } }}
            title={editor?.id ? "Editar enlace inteligente" : "Nuevo enlace inteligente"} size="lg">
            {editor && <div className="smart-editor">
            {error && <p role="alert">{error}</p>}
            <label className="input-field">Nombre del enlace<input className="input" value={editor.name} onChange={e => change({ name: e.target.value })}/></label>
            <label className="input-field">Slug personalizado<input className="input" required placeholder="ventas-lima" value={editor.slug} onChange={e => change({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}/></label>
            <h3>Destinos de WhatsApp</h3>
            {editor.destinations.map((d,i) => <div className="card smart-editor__panel" key={i}>
                <label className="input-field">Nombre<input className="input" value={d.name} onChange={e => destination(i,{ name: e.target.value })}/></label>
                <label className="input-field">Teléfono internacional<input className="input" placeholder="51999999999" value={d.phone_number} onChange={e => destination(i,{ phone_number: e.target.value })}/></label>
                <label className="input-field">Mensaje<input maxLength={1000} value={d.message} onChange={e => destination(i,{ message: e.target.value })}/></label>
                <label className="input-field"><input type="radio" checked={editor.defaultIndex === i} onChange={() => change({ defaultIndex: i })}/> Destino predeterminado</label>
            </div>)}
            <button type="button" className="btn btn--outline" disabled={editor.destinations.length >= 20} onClick={() => change({ destinations: [...editor.destinations, { name: "", phone_number: "", message: "" }] })}>+ Añadir destino</button>
            <h3>Reglas</h3>
            <p>Prioridad: país, origen, horario, aleatorio. Sin coincidencia se usa el destino predeterminado.</p>
            {editor.rules.map((r,i) => <div className="card smart-editor__panel" key={i}>
                <label className="input-field">Tipo<select className="input" value={r.type} onChange={e => rule(i,{ type: e.target.value, configText: JSON.stringify(configFor(e.target.value),null,2) })}>
                    {Object.entries(types).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
                <label className="input-field"><input type="checkbox" checked={r.is_active !== false} onChange={e => rule(i,{ is_active: e.target.checked })}/> Activa</label>
                {r.type !== "random" && <label className="input-field">Configuración JSON<textarea className="textarea" rows={6} value={r.configText} onChange={e => rule(i,{ configText: e.target.value })}/></label>}
                <p>Destinos y pesos</p>
                {editor.destinations.map((d,j) => {
                    const target = r.targets.find(t => t.index === j);
                    return <div className="smart-target" key={j}><label className="input-field"><input type="checkbox" checked={!!target} onChange={e => rule(i,{ targets: e.target.checked ? [...r.targets,{ index:j, weight:1 }] : r.targets.filter(t => t.index !== j) })}/> {d.name || "Destino " + (j+1)}</label>
                        {target && r.type === "random" && <input type="number" min="1" max="10000" value={target.weight} onChange={e => rule(i,{ targets: r.targets.map(t => t.index === j ? { ...t, weight: Number(e.target.value) } : t) })}/>}</div>;
                })}
                <button type="button" className="btn btn--outline" onClick={() => change({ rules: editor.rules.filter((_,j) => i !== j) })}>Quitar regla</button>
            </div>)}
            <button type="button" className="btn btn--outline" onClick={() => change({ rules: [...editor.rules,{ type:"location", is_active:true, configText:JSON.stringify(configFor("location"),null,2), targets:[{ index:editor.defaultIndex, weight:1 }] }] })}>+ Añadir regla</button>
            <div className="flex gap-sm">
                <button type="button" className="btn btn--primary" disabled={busy} onClick={() => save(true)}>Publicar</button>
                <button type="button" className="btn btn--outline" disabled={busy} onClick={() => save(false)}>Guardar borrador</button>
                <button type="button" className="btn btn--outline" disabled={busy} onClick={() => { setEditor(null); setError(""); }}>Cancelar</button>
            </div>

            </div>}
        </Modal>
    </section>;
}
