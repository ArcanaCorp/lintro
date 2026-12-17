"use client";
import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/libs/supabase/client";
import PhoneInput from "@/components/ui/PhoneInput";
import Modal from "@/components/ui/Modal";
import LinkRow from "@/components/features/(dashboard)/LinkRow";

const types = { location:"País", referrer:"Origen", schedule:"Horario", random:"Distribución" };
const codes = "PE CO MX CL AR EC BO BR US ES VE UY PY PA CR GT HN SV NI DO CA GB FR DE IT".split(" ");
const names = new Intl.DisplayNames(["es"], { type:"region" });
const sources = { direct:"Directo", internal:"Interno", "google.com":"Google", "instagram.com":"Instagram", "facebook.com":"Facebook", "tiktok.com":"TikTok", "wa.me":"WhatsApp" };
const days = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
const zones = ["America/Lima","America/Bogota","America/Mexico_City","America/Santiago","America/Argentina/Buenos_Aires","America/New_York","Europe/Madrid","UTC"];
const config = type => type === "location" ? { countries:["PE"] } : type === "referrer" ? { sources:["direct"] } : type === "schedule" ? { timezone:"America/Lima", windows:[{ days:[1,2,3,4,5], start:"09:00", end:"18:00" }] } : {};
const toggle = (list,v) => list.includes(v) ? list.filter(x => x !== v) : [...list,v];
const fresh = () => ({ name:"", slug:"", destinations:[{ name:"Principal", phone_number:"", message:"" }], defaultIndex:0, rules:[] });

function Choice({ radio, checked, onChange, children }) {
    return <label className="choice-control"><input type={radio ? "radio" : "checkbox"} checked={checked} onChange={onChange}/><span className="choice-control__mark" aria-hidden="true"/><span>{children}</span></label>;
}
function Chips({ values, selected, label, onChange }) {
    return <div className="chip-list">{values.map(v => <button key={v} type="button" aria-pressed={selected.includes(v)} className={"chip" + (selected.includes(v) ? " chip--selected" : "")} onClick={() => onChange(toggle(selected,v))}>{label(v)}</button>)}</div>;
}
function RuleConfig({ rule, update }) {
    const c = rule.configuration;
    const [domain,setDomain] = useState("");
    const set = patch => update({ configuration:{ ...c, ...patch } });
    if (rule.type === "location") return <div className="smart-editor__section">
        <label className="input-field"><span className="input-label">País</span>
        <select className="input" value="" onChange={e => set({ countries:[...new Set([...(c.countries || []),e.target.value])] })}>
            <option value="" disabled>Seleccionar país</option>
            {codes.filter(code => !(c.countries || []).includes(code)).map(code => <option key={code} value={code}>{names.of(code)}</option>)}
        </select></label>
        <div className="chip-list">{(c.countries || []).map(code => <button type="button" className="chip chip--selected" key={code} onClick={() => set({ countries:c.countries.filter(x => x !== code) })}>{names.of(code)} ×</button>)}</div>
    </div>;
    if (rule.type === "referrer") return <div className="smart-editor__section"><span className="input-label">Origen</span>
        <Chips values={[...new Set([...Object.keys(sources),...(c.sources || [])])]} selected={c.sources || []} label={v => sources[v] || v} onChange={values => set({ sources:values })}/>
        <div className="smart-editor__inline"><input className="input" placeholder="otro-dominio.com" value={domain} onChange={e => setDomain(e.target.value)}/>
        <button type="button" className="btn btn--outline" onClick={() => { const v = domain.trim().toLowerCase().replace(/^www\./,""); if (/^[a-z0-9.-]+\.[a-z]{2,}$/.test(v)) { set({ sources:[...new Set([...(c.sources || []),v])] }); setDomain(""); } else toast.error("Dominio inválido."); }}>Añadir</button></div>
    </div>;
    if (rule.type === "schedule") {
        const windows = c.windows || [];
        const changeWindow = (i,patch) => set({ windows:windows.map((w,j) => i === j ? { ...w,...patch } : w) });
        return <div className="smart-editor__section"><label className="input-field"><span className="input-label">Zona horaria</span><select className="input" value={c.timezone || "UTC"} onChange={e => set({ timezone:e.target.value })}>{[...new Set([...zones,c.timezone].filter(Boolean))].map(z => <option key={z}>{z}</option>)}</select></label>
        {windows.map((w,i) => <div className="smart-editor__panel" key={i}><Chips values={[0,1,2,3,4,5,6]} selected={w.days} label={v => days[v]} onChange={days => changeWindow(i,{ days })}/>
            <div className="smart-editor__inline">{["start","end"].map((k,j) => <label className="input-field" key={k}><span className="input-label">{j ? "Hasta" : "Desde"}</span><input className="input" type="time" value={w[k]} onChange={e => changeWindow(i,{ [k]:e.target.value })}/></label>)}</div>
            {windows.length > 1 && <button type="button" className="btn btn--outline" onClick={() => set({ windows:windows.filter((_,j) => i !== j) })}>Quitar horario</button>}</div>)}
        <button type="button" className="btn btn--outline" onClick={() => set({ windows:[...windows,{ days:[1,2,3,4,5], start:"09:00", end:"18:00" }] })}>Añadir horario</button></div>;
    }
    return <p className="text-sm">Distribuye las visitas según el peso de cada destino.</p>;
}

export default function SmartLinksPage() {
    const { session, profile, loading } = useAuth();
    const premium = ["premium","pro","paid"].includes(String(profile?.plan).toLowerCase());
    const [links,setLinks] = useState([]);
    const [editor,setEditor] = useState(null);
    const [error,setError] = useState("");
    const [busy,setBusy] = useState(false);
    const [pending,setPending] = useState(null);
    const [ready,setReady] = useState(false);
    const [slugState,setSlugState] = useState("idle");
    const [metricsLink,setMetricsLink] = useState(null);
    async function api(method = "GET", body, id) {
        const { data } = await supabase.auth.getSession();
        const response = await fetch("/api/smart-links" + (id ? "?id=" + encodeURIComponent(id) : ""), {
            method, cache:"no-store", headers:{ "Content-Type":"application/json", Authorization:"Bearer " + (data.session?.access_token || "") },
            ...(body ? { body:JSON.stringify(body) } : {})
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Error de conexión.");
        return result;
    }
    async function reload() { const r = await api(); setLinks(r.links); setReady(true); }
    useEffect(() => {
        let active = true;
        if (session?.user?.id && premium) api().then(r => { if (active) { setLinks(r.links); setReady(true); } })
            .catch(e => { if (active) { setError(e.message); setReady(true); } });
        return () => { active = false; };
    }, [session?.user?.id, premium]);
    useEffect(() => {
        const slug = editor?.slug || "";
        if (!/^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(slug)) { setSlugState("idle"); return; }
        const controller = new AbortController();
        setSlugState("checking");
        const timer = setTimeout(async () => {
            try {
                const { data } = await supabase.auth.getSession();
                const params = new URLSearchParams({ slug });
                if (editor?.id) params.set("exclude",editor.id);
                const response = await fetch("/api/smart-links?" + params,{ signal:controller.signal,cache:"no-store",headers:{ Authorization:"Bearer " + (data.session?.access_token || "") } });
                if (!response.ok) throw new Error();
                const result = await response.json();
                if (!controller.signal.aborted) setSlugState(result.available ? "available" : "taken");
            } catch { if (!controller.signal.aborted) setSlugState("error"); }
        },450);
        return () => { clearTimeout(timer); controller.abort(); };
    },[editor?.slug,editor?.id]);
    const change = patch => setEditor(e => ({ ...e,...patch }));
    const destination = (i,patch) => setEditor(e => ({ ...e, destinations:e.destinations.map((d,j) => i === j ? { ...d,...patch } : d) }));
    const rule = (i,patch) => setEditor(e => ({ ...e, rules:e.rules.map((r,j) => i === j ? { ...r,...patch } : r) }));
    function open() { setError(""); setEditor(fresh()); }
    function edit(link) {
        const ds = link.destinations.filter(d => d.is_active);
        setError("");
        setEditor({ id:link.id, slug:link.slug, name:link.name, destinations:ds,
            defaultIndex:Math.max(0,ds.findIndex(d => d.id === link.settings?.default_destination_id)),
            rules:link.rules.map(r => ({ type:r.type, is_active:r.is_active, configuration:r.configuration,
                targets:link.assignments.filter(a => a.rule_id === r.id).map(a => ({ index:ds.findIndex(d => d.id === a.destination_id), weight:a.weight })).filter(t => t.index >= 0) })) });
    }
    async function save(publish) {
        if (busy) return;
        if (slugState !== "available") { setError("Valida la disponibilidad del slug."); return; }
        if (!/^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(editor.slug)) { setError("El slug debe tener entre 3 y 50 caracteres válidos."); return; }
        if (!editor.name.trim() || editor.destinations.some(d => !d.name.trim() || !/^[1-9]\d{7,14}$/.test(d.phone_number.replace(/\D/g,"")))) { setError("Completa el nombre y los teléfonos internacionales."); return; }
        if (editor.rules.some(r => !r.targets.length || (r.type === "location" && !r.configuration.countries?.length) || (r.type === "referrer" && !r.configuration.sources?.length) || (r.type === "schedule" && (!r.configuration.windows?.length || r.configuration.windows.some(w => !w.days.length || !w.start || !w.end || w.start >= w.end))))) { setError("Revisa las condiciones y destinos de cada regla."); return; }
        setBusy(true); setError("");
        try {
            await api(editor.id ? "PUT" : "POST",{ ...editor,publish });
            setEditor(null); toast.success("Enlace guardado correctamente.");
            try { await reload(); } catch (e) { toast.error("Guardado. No se pudo actualizar la lista."); }
        } catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    async function changeStatus(id,status) {
        if (pending) return;
        const previous = links.find(l => l.id === id)?.status;
        setPending(id);
        setLinks(list => list.map(l => l.id === id ? { ...l,status } : l));
        try { await api("PATCH",{ id,status }); toast.success(status === "active" ? "Enlace activado." : "Enlace pausado."); }
        catch (e) { setLinks(list => list.map(l => l.id === id ? { ...l,status:previous } : l)); toast.error(e.message); }
        finally { setPending(null); }
    }
    async function remove(id) {
        try { await api("DELETE",null,id); setLinks(list => list.filter(l => l.id !== id)); toast.success("Enlace eliminado."); return true; }
        catch (e) { toast.error(e.message); return false; }
    }
    if (loading) return <p>Cargando…</p>;
    if (!session) return <p>Inicia sesión para administrar tus enlaces.</p>;
    if (!premium) return <section><h1>Enlaces inteligentes</h1><p>Esta función requiere un plan premium.</p><a href="/dashboard/billing">Ver planes</a></section>;
    return <section className="dashboard-links">
        <div className="dashboard-page-heading"><div><span className="dashboard-eyebrow">GESTIÓN</span><h1 className="dashboard-page-title">Enlaces inteligentes</h1><p className="dashboard-page-description">Administra tus destinos y reglas de WhatsApp.</p></div>
        <button type="button" className="btn btn--primary" onClick={open}><Plus size={18}/> Nuevo enlace</button></div>
        {error && !editor && <p role="alert">{error}</p>}
        <div className="dashboard-list-card"><div className="dashboard-list-toolbar"><span className="dashboard-list-count">{links.length} enlaces</span></div>
        <div className="smart-metrics-list">{links.map(l => <button key={l.id} type="button" className="btn btn--outline" onClick={() => setMetricsLink(l)}>{l.name} · {l.visits ?? "—"} visitas</button>)}</div>
        {!ready ? <p>Cargando enlaces…</p> : !links.length ? <div className="dashboard-empty-state"><h2>Aún no tienes enlaces inteligentes</h2><button className="btn btn--primary" onClick={open}>Crear enlace</button></div> : <>
        <div className="dashboard-links-table__head dashboard-links-table__head--actions"><span>Enlace</span><span>Destinos</span><span>Tipo</span><span>Estado</span><span>Creado</span><span>Acciones</span></div>
        <div className="dashboard-links-table">{links.map(link => <LinkRow key={link.id} link={link} isPremium onSmartEdit={edit} onSmartStatus={changeStatus} onSmartDelete={remove} pending={pending === link.id}/>)}</div></>}
        </div>
        <Modal isOpen={!!metricsLink} onClose={() => setMetricsLink(null)} title="Métricas por destino" description={metricsLink?.name} size="md">
            <div className="smart-editor__section">{metricsLink?.destinations?.map(d => <div className="smart-editor__panel" key={d.id}>
                <strong>{d.name}</strong><span>{metricsLink.metrics?.find(m => m.id === d.id)?.visits ?? "—"} visitas</span>
            </div>)}</div>
        </Modal>
        <Modal isOpen={!!editor} onClose={() => { if (!busy) { setEditor(null); setError(""); } }} title={editor?.id ? "Editar enlace inteligente" : "Nuevo enlace inteligente"} size="lg">
        {editor && <div className="smart-editor">
            {error && <p role="alert" className="smart-editor__error">{error}</p>}
            <label className="input-field"><span className="input-label">Nombre del enlace</span><input className="input" value={editor.name} onChange={e => change({ name:e.target.value })}/></label>
            <div className="input-field"><label className="input-label" htmlFor="smart-slug">Slug personalizado</label>
            <div className="slug-input"><span>lintro.link/</span><input id="smart-slug" value={editor.slug} placeholder="ventas-lima" maxLength={50} onChange={e => change({ slug:e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"") })}/></div>
            <span className="input-hint" aria-live="polite">{slugState === "checking" ? "Comprobando disponibilidad…" : slugState === "available" ? "Slug disponible" : slugState === "taken" ? "Slug no disponible" : slugState === "error" ? "No se pudo validar." : "Vista previa: lintro.link/" + (editor.slug || "tu-slug")}</span></div>
            <h3>Destinos de WhatsApp</h3>
            {editor.destinations.map((d,i) => <div className="smart-editor__panel" key={i}>
            <label className="input-field"><span className="input-label">Nombre del destino</span><input className="input" value={d.name} onChange={e => destination(i,{ name:e.target.value })}/></label>
            <label className="input-field"><span className="input-label">Teléfono internacional</span><PhoneInput value={d.phone_number} onChange={phone_number => destination(i,{ phone_number })}/></label>
            <label className="input-field"><span className="input-label">Mensaje de WhatsApp</span><textarea className="textarea" rows={3} maxLength={1000} placeholder="Hola, quisiera más información…" value={d.message} onChange={e => destination(i,{ message:e.target.value })}/></label>
            <Choice radio checked={editor.defaultIndex === i} onChange={() => change({ defaultIndex:i })}>Destino predeterminado</Choice></div>)}
            <button type="button" className="btn btn--outline" disabled={editor.destinations.length >= 20} onClick={() => change({ destinations:[...editor.destinations,{ name:"", phone_number:"", message:"" }] })}><Plus size={16}/> Añadir destino</button>
            <h3>Reglas de distribución</h3><p className="text-sm">Prioridad: país, origen, horario y distribución. Sin coincidencia se usa el destino predeterminado.</p>
            {editor.rules.map((r,i) => <div className="smart-editor__panel" key={i}>
            <label className="input-field"><span className="input-label">Tipo de regla</span><select className="input" value={r.type} onChange={e => rule(i,{ type:e.target.value, configuration:config(e.target.value), targets:[{ index:editor.defaultIndex, weight:1 }] })}>{Object.entries(types).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
            <Choice checked={r.is_active !== false} onChange={e => rule(i,{ is_active:e.target.checked })}>Regla activa</Choice>
            <RuleConfig key={r.type} rule={r} update={patch => rule(i,patch)}/>
            <span className="input-label">Destinos</span>
            {editor.destinations.map((d,j) => { const target = r.targets.find(t => t.index === j); return <div className="smart-editor__inline" key={j}>
            <Choice radio={r.type !== "random"} checked={!!target} onChange={() => rule(i,{ targets:r.type === "random" ? (target ? r.targets.filter(t => t.index !== j) : [...r.targets,{ index:j, weight:1 }]) : [{ index:j, weight:1 }] })}>{d.name || "Destino " + (j+1)}</Choice>
            {target && r.type === "random" && <label className="input-field"><span className="input-label">Peso</span><input className="input" type="number" min="1" max="10000" value={target.weight} onChange={e => rule(i,{ targets:r.targets.map(t => t.index === j ? { ...t,weight:Number(e.target.value) } : t) })}/></label>}</div>; })}
            <button type="button" className="btn btn--outline" onClick={() => change({ rules:editor.rules.filter((_,j) => i !== j) })}><X size={16}/> Quitar regla</button></div>)}
            <button type="button" className="btn btn--outline" disabled={editor.rules.length >= 20} onClick={() => change({ rules:[...editor.rules,{ type:"location", is_active:true, configuration:config("location"), targets:[{ index:editor.defaultIndex, weight:1 }] }] })}><Plus size={16}/> Añadir regla</button>
            <div className="smart-editor__inline"><button type="button" className="btn btn--primary" disabled={busy || slugState !== "available"} onClick={() => save(true)}>Publicar</button><button type="button" className="btn btn--outline" disabled={busy} onClick={() => save(false)}>Guardar borrador</button><button type="button" className="btn btn--outline" disabled={busy} onClick={() => setEditor(null)}>Cancelar</button></div>
        </div>}</Modal>
    </section>;
}
