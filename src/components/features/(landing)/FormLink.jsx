"use client";

import { useRef, useState } from "react";
import QRCode from "react-qr-code";
import { ArrowLeft, Check, Copy, Download, Link2, MessageCircle, QrCode, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/context/AuthContext";
import { buildPublicLink, copyToClipboard } from "@/helpers/link.helper";
import { createLink } from "@/features/links/services/link.service";

export default function FormLink({ compact = false, onCreated }) {
    const { isAuthenticated } = useAuth();
    const qrRef = useRef(null);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);

    const fullUrl = data ? buildPublicLink(data.slug) : "";

    const onCopied = async () => {
        const copied = await copyToClipboard(data?.slug);
        if (copied) toast.success("Enlace copiado al portapapeles.");
        else toast.error("No se pudo copiar el enlace.");
    };

    const downloadQRCode = () => {
        const svg = qrRef.current?.querySelector("svg");
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const objectUrl = URL.createObjectURL(svgBlob);
        const image = new Image();

        image.onload = () => {
            const padding = 48;
            const scale = 3;
            const size = image.width * scale;
            const canvas = document.createElement("canvas");
            canvas.width = size + padding * 2;
            canvas.height = size + padding * 2;

            const context = canvas.getContext("2d");
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, padding, padding, size, size);

            const download = document.createElement("a");
            download.download = `lintro-${data.slug}.png`;
            download.href = canvas.toDataURL("image/png");
            download.click();
            URL.revokeObjectURL(objectUrl);
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            toast.error("No se pudo generar el código QR.");
        };
        image.src = objectUrl;
    };

    const onSubmit = async (event) => {
        event.preventDefault();

        const cleanPhone = phone.replace(/[^0-9]/g, "");
        if (cleanPhone.length < 8) {
            toast.warning("Ingresa un número de WhatsApp válido con código de país.");
            return;
        }

        setLoading(true);

        try {
            const result = await createLink({
                phone: cleanPhone,
                name: name.trim(),
                message: message.trim(),
            });

            if (!result.success) {
                toast.error(result.error || "No se pudo crear el enlace.");
                return;
            }

            setData(result.data);
            onCreated?.(result.data);
            toast.success("Tu enlace está listo para compartir.");
        } catch (error) {
            toast.error(error.message || "Ocurrió un error al crear el enlace.");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setData(null);
        setName("");
        setPhone("");
        setMessage("");
    };

    return (
        <div className={`link-builder ${compact ? "link-builder--compact" : ""}`}>
            {!data ? (
                <>
                    {!compact && (
                        <div className="link-builder__intro">
                            <span className="link-builder__eyebrow"><Sparkles size={14} /> GRATIS Y SIN COMPLICACIONES</span>
                            <h2 className="link-builder__title">Tu enlace de WhatsApp, listo en segundos.</h2>
                            <p className="link-builder__description">Completa tus datos y comparte un acceso directo a tu chat. Sin instalaciones ni pasos innecesarios.</p>
                        </div>
                    )}

                    <form className="link-builder__form" onSubmit={onSubmit}>
                        {isAuthenticated && (
                            <div className="input-field">
                                <label className="input-label" htmlFor={compact ? "dashboard-link-name" : "link-name"}>
                                    Nombre del enlace <span className="input-hint">Opcional</span>
                                </label>
                                <input
                                    id={compact ? "dashboard-link-name" : "link-name"}
                                    className="input"
                                    type="text"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="Ej. Atención al cliente"
                                    maxLength={80}
                                    disabled={loading}
                                />
                            </div>
                        )}

                        <div className="input-field">
                            <label className="input-label" htmlFor={compact ? "dashboard-link-phone" : "link-phone"}>
                                Número de WhatsApp <span className="input-required">*</span>
                            </label>
                            <div className="link-builder__phone">
                                <MessageCircle size={18} />
                                <input
                                    id={compact ? "dashboard-link-phone" : "link-phone"}
                                    className="input"
                                    type="tel"
                                    inputMode="tel"
                                    autoComplete="tel"
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    placeholder="Ej. 51987654321"
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <p className="input-help">Incluye el código de país. Ejemplo: 51 para Perú.</p>
                        </div>

                        <div className="input-field">
                            <label className="input-label" htmlFor={compact ? "dashboard-link-message" : "link-message"}>
                                Mensaje predefinido <span className="input-hint">Opcional</span>
                            </label>
                            <textarea
                                id={compact ? "dashboard-link-message" : "link-message"}
                                className="textarea link-builder__textarea"
                                value={message}
                                onChange={(event) => setMessage(event.target.value)}
                                placeholder="¡Hola! Me gustaría recibir más información."
                                maxLength={500}
                                disabled={loading}
                            />
                            <p className="input-help">{message.length}/500 caracteres</p>
                        </div>

                        <button type="submit" className="btn btn--primary btn--full btn--lg" disabled={loading}>
                            {loading ? "Creando tu enlace..." : <><Link2 size={18} /> Crear enlace gratis</>}
                        </button>
                        <p className="link-builder__note"><Check size={14} /> No necesitas registrarte para empezar.</p>
                    </form>
                </>
            ) : (
                <div className="link-result">
                    <div className="link-result__success">
                        <span className="link-result__check"><Check size={22} /></span>
                        <div>
                            <h3>¡Tu enlace está listo!</h3>
                            <p>Compártelo para que puedan escribirte directamente.</p>
                        </div>
                    </div>

                    <div className="link-result__url">
                        <div>
                            <span className="link-result__label">Tu enlace personalizado</span>
                            <strong>{fullUrl}</strong>
                        </div>
                        <button type="button" className="btn btn--icon btn--outline" onClick={onCopied} aria-label="Copiar enlace">
                            <Copy size={17} />
                        </button>
                    </div>

                    <div className="link-result__details">
                        <div className="link-result__qr" ref={qrRef}>
                            <QRCode value={fullUrl} size={compact ? 160 : 184} level="H" />
                        </div>
                        <div className="link-result__actions">
                            <span className="link-result__label"><QrCode size={14} /> Código QR incluido</span>
                            <p>Descárgalo para imprimirlo o añadirlo a tus materiales.</p>
                            <button type="button" className="btn btn--outline btn--full" onClick={downloadQRCode}>
                                <Download size={16} /> Descargar QR
                            </button>
                        </div>
                    </div>

                    <div className="link-result__footer">
                        <button type="button" className="btn btn--ghost" onClick={resetForm}>
                            <ArrowLeft size={16} /> Crear otro enlace
                        </button>
                        <button type="button" className="btn btn--primary" onClick={onCopied}>
                            <Copy size={16} /> Copiar enlace
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
