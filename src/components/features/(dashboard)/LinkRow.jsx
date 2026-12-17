"use client";

import { useRef, useState } from "react";
import QRCode from "react-qr-code";
import { Copy, Download, Ellipsis, Pencil, QrCode, Trash2, LockKeyhole, Pause, Play } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/libs/supabase/client";

import PhoneInput from "@/components/ui/PhoneInput";
import Modal from "@/components/ui/Modal";
import { formatDate } from "@/helpers/formatted";
import { buildPublicLink, copyToClipboard } from "@/helpers/link.helper";
import { deleteLink, updateLink } from "@/features/links/services/link.service";

export default function LinkRow({ link, isPremium = false, onChanged, onSmartEdit, onSmartPause, onSmartStatus, onSmartDelete, pending = false }) {
    const [qrOpen, setQrOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [name, setName] = useState(link.name || "");
    const [phone, setPhone] = useState(link.phone_number || "");
    const [message, setMessage] = useState(link.message || "");
    const qrRef = useRef(null);
    const url = buildPublicLink(link.slug);

    const copyLink = async () => {
        const copied = await copyToClipboard(link.slug);
        if (copied) toast.success("Enlace copiado.");
        else toast.error("No se pudo copiar el enlace.");
    };

    const downloadQr = () => {
        const svg = qrRef.current?.querySelector("svg");
        if (!svg) return;

        const blob = new Blob(
            [new XMLSerializer().serializeToString(svg)],
            { type: "image/svg+xml;charset=utf-8" }
        );
        const objectUrl = URL.createObjectURL(blob);
        const image = new Image();

        image.onload = () => {
            const canvas = document.createElement("canvas");
            const padding = 36;
            const size = 660;
            canvas.width = size + padding * 2;
            canvas.height = size + padding * 2;
            const context = canvas.getContext("2d");
            context.fillStyle = "#fff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, padding, padding, size, size);

            const anchor = document.createElement("a");
            anchor.href = canvas.toDataURL("image/png");
            anchor.download = `lintro-${link.slug}-qr.png`;
            anchor.click();
            URL.revokeObjectURL(objectUrl);
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            toast.error("No se pudo generar el QR.");
        };
        image.src = objectUrl;
    };

    const saveEdit = async (event) => {
        event.preventDefault();
        setBusy(true);
        try {
            await updateLink(link.id, { name: name.trim(), phone: phone.replace(/[^0-9]/g, ""), message: message.trim() });
            toast.success("Enlace actualizado.");
            setEditOpen(false);
            onChanged?.();
        } catch (error) {
            toast.error(error.message || "No se pudo actualizar el enlace.");
        } finally {
            setBusy(false);
        }
    };

    const toggleStatus = async () => {
        if (busy) return;
        const status = link.status === "paused" ? "active" : "paused";
        setBusy(true);
        try {
            if (onSmartStatus) {
                await onSmartStatus(link.id, status);
            } else {
                const { data, error } = await supabase.auth.getUser();
                if (error || !data.user) throw error || new Error("Inicia sesión.");
                const result = await supabase.from("links").update({ status })
                    .eq("id", link.id).eq("user_id", data.user.id).select("id").single();
                if (result.error) throw result.error;
                await onChanged?.();
                toast.success(status === "active" ? "Enlace activado." : "Enlace pausado.");
            }
        } catch (error) {
            toast.error(error.message || "No se pudo cambiar el estado.");
        } finally {
            setBusy(false);
        }
    };

    const confirmDelete = async () => {
        setBusy(true);
        try {
            if (onSmartDelete) { if (!await onSmartDelete(link.id)) return; } else await deleteLink(link.id);
            if (!onSmartDelete) toast.success("Enlace eliminado.");
            setDeleteOpen(false);
            onChanged?.();
        } catch (error) {
            toast.error(error.message || "No se pudo eliminar el enlace.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <div className="link-row">
                <div className="link-row__main">
                    <strong>{link.name || "Mi negocio"}</strong>
                    <button type="button" className="link-row__url" onClick={copyLink}>
                        https://lintro.link/{link.slug} <Copy size={12} />
                    </button>
                </div>
                <span className="link-row__cell">{onSmartEdit ? `${link.destinations?.filter(d => d.is_active).length || 0} destinos` : `+${String(link.phone_number || "").startsWith("51") ? "" : "51 "}${link.phone_number}`}</span>
                <span className="link-row__cell"><span className="badge badge--neutral">{link.type || "WhatsApp"}</span></span>
                <span className="link-row__cell"><span className={`badge ${link.status === "paused" ? "badge--neutral" : "badge--success"}`}>{pending ? "Actualizando…" : link.status === "paused" ? "Pausado" : "Activo"}</span></span>
                <span className="link-row__cell">{formatDate(link.created_at)}</span>
                <div className="link-row__actions">
                    <button type="button" className="btn btn--icon" onClick={() => setQrOpen(true)} aria-label="Ver código QR">
                        <QrCode size={16} />
                    </button>
                    <details className="link-row__menu">
                        <summary aria-label="Más opciones"><Ellipsis size={18} /></summary>
                        <div className="link-row__menu-popover">
                            <button type="button" onClick={() => setQrOpen(true)}><QrCode size={14} /> Ver código QR</button>
                            {isPremium ? (
                                <button type="button" onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); if (onSmartEdit) onSmartEdit(link); else setEditOpen(true); }}><Pencil size={14} /> Editar enlace</button>
                            ) : (
                                <button type="button" className="link-row__premium-lock" style={{cursor: "not-allowed"}} disabled><LockKeyhole size={12} /> Editar · Premium</button>
                            )}
                            <button type="button" disabled={busy || pending} onClick={e => {
                                e.currentTarget.closest("details")?.removeAttribute("open");
                                toggleStatus();
                            }}>{link.status === "paused" ? <><Play size={14}/> Activar enlace</> : <><Pause size={14}/> Pausar enlace</>}</button>
                            <button type="button" className="is-danger" disabled={pending} onClick={e => {
                                e.currentTarget.closest("details")?.removeAttribute("open"); setDeleteOpen(true);
                            }}><Trash2 size={14}/> Eliminar</button>
                        </div>
                    </details>
                </div>
            </div>

            <Modal isOpen={qrOpen} onClose={() => setQrOpen(false)} title="Código QR del enlace" description={url} size="sm">
                <div className="link-row__qr">
                    <div ref={qrRef}><QRCode value={url} size={220} level="H" /></div>
                    <button type="button" className="btn btn--primary btn--full" onClick={downloadQr}><Download size={16} /> Descargar código QR</button>
                    <button type="button" className="btn btn--outline btn--full" onClick={copyLink}><Copy size={16} /> Copiar enlace</button>
                </div>
            </Modal>

            <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Editar enlace" description="La edición de enlaces está disponible con Premium." size="md">
                <form className="auth-form" onSubmit={saveEdit}>
                    <div className="input-field">
                        <label className="input-label" htmlFor={`edit-name-${link.id}`}>Nombre</label>
                        <input className="input" id={`edit-name-${link.id}`} value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} />
                    </div>
                    <div className="input-field">
                        <label className="input-label" htmlFor={`edit-phone-${link.id}`}>Número de WhatsApp</label>
                        <PhoneInput id={`edit-phone-${link.id}`} value={phone} onChange={setPhone}/>
                    </div>
                    <div className="input-field">
                        <label className="input-label" htmlFor={`edit-message-${link.id}`}>Mensaje</label>
                        <textarea className="textarea" id={`edit-message-${link.id}`} value={message} onChange={(event) => setMessage(event.target.value)} maxLength={500} />
                    </div>
                    <button type="submit" className="btn btn--primary btn--full" disabled={busy}>{busy ? "Guardando..." : "Guardar cambios"}</button>
                </form>
            </Modal>

            <Modal isOpen={deleteOpen} onClose={() => setDeleteOpen(false)} title="Eliminar enlace" description="Esta acción no se puede deshacer." size="sm">
                <p className="text-sm mb-lg">¿Seguro que quieres eliminar <strong>{link.name || "este enlace"}</strong>?</p>
                <div className="flex gap-sm">
                    <button type="button" className="btn btn--outline btn--full" onClick={() => setDeleteOpen(false)} disabled={busy}>Cancelar</button>
                    <button type="button" className="btn btn--primary btn--full" onClick={confirmDelete} disabled={busy}>{busy ? "Eliminando..." : "Sí, eliminar"}</button>
                </div>
            </Modal>
        </>
    );
}
