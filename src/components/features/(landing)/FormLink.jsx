'use client';

import { useAuth } from "@/context/AuthContext";
import { copyToClipboard } from "@/helpers/link.helper";
import { createLink } from "@/services/link.service";
import { useState } from "react";
import QRCode from "react-qr-code";
import { toast } from "sonner";

export default function FormLink () {

    const { isAuthenticated } = useAuth();
    const [ name, setName ] = useState('');
    const [ phone, setPhone ] = useState('');
    const [ message, setMessage ] = useState('');
    const [ loading, setLoading ] = useState(false);
    const [ data, setData ] = useState(null);

    const onCopied = async (text) => {
        const copied = await copyToClipboard(text);
        if (copied) {
            toast.success('El link se ha copiado correctamente.')
        }
    }

    const downloadQRCode = () => {
        const svg = document.querySelector(".qr-code svg");

        if (!svg) return;

        const padding = 40; // Margen blanco en píxeles
        const scale = 3;

        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], {
            type: "image/svg+xml;charset=utf-8"
        });

        const url = URL.createObjectURL(svgBlob);
        const image = new Image();

        image.onload = () => {
            const qrSize = image.width * scale;

            const canvas = document.createElement("canvas");
            canvas.width = qrSize + padding * 2;
            canvas.height = qrSize + padding * 2;

            const ctx = canvas.getContext("2d");

            // Fondo blanco
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // QR centrado con margen
            ctx.drawImage(
                image,
                padding,
                padding,
                qrSize,
                qrSize
            );

            const link = document.createElement("a");
            link.download = `qr_code_${data.slug}`;
            link.href = canvas.toDataURL("image/png");
            link.click();

            URL.revokeObjectURL(url);
        };

        image.src = url;
    };

    const onSubmit = async (e) => {

        e.preventDefault();

        if (!phone || !message) return toast.warning('Alerta', { description: 'Completa los campos requeridos antes de continuar.' });

        setLoading(true)

        try {
            
            const result = await createLink({phone, name, message});

            if (!result.success) return toast.warning('Alerta', { description: 'No se pudo completar la acción' })

                setData(result.data);
                toast.success('Link creado correctamente.');

        } catch (error) {
            console.error(error);
            toast.error('Error', { description: error.message })
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full flex justify-end">
            <div className="w card shadow-md" style={{"--mxw": "80%"}}>
                {!data ? (
                    <>
                        <div className="card__heading">
                            <h2 className="card__title">Crea tu enlace de WhatsApp</h2>
                            <p className="card__description">Completa los datos y obtén tu enlace personalizado al instante.</p>
                        </div>
                        <form className="card__body flex flex-col gap-md" onSubmit={onSubmit}>
                            {isAuthenticated && (
                                <div className="input-field">
                                    <label className="input-label" htmlFor="namelink">
                                        Nombre del link
                                        <span className="input-required">*</span>
                                    </label>
                                    <input id="namelink" className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Campaña 1" disabled={loading}/>
                                </div>
                            )}
                            <div className="input-field">
                                <label className="input-label" htmlFor="phone">
                                    Número de WhatsApp
                                    <span className="input-required">*</span>
                                </label>
                                <input id="phone" className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Ej. 51987654321" disabled={loading}/>
                            </div>
                            <div className="input-field">
                                <label className="input-label" htmlFor="message">
                                    Mensaje prellenado (opcional)
                                    <span className="input-required">*</span>
                                </label>
                                <textarea id="message" className="textarea" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="¡Hola! Me gustaría saber más sobre sus servicios..." disabled={loading}/>
                            </div>
                            <button type="submit" className="btn btn--full btn--primary" disabled={loading}>{loading ? 'Cargando...' : 'Crea mi enlace gratuito →'}</button>
                        </form>
                    </>
                ) : (
                    <>
                        <div className="card__heading">
                            <h2 className="card__title">Compártelo donde sea.</h2>
                            <p className="card__description">Abre un chat con +51 {data.phone_number} con este mensaje:</p>
                        </div>
                        <div className="card__body">
                            <div className="w-full flex items-center justify-between gap-sm">
                                <div>
                                    <p className="text-2xl font-semibold">lintro.link/{data.slug}</p>
                                    <div className="w bg-primary-soft text-xs p-sm rounded-sm" style={{"--mxw": "60%"}}>
                                        <p>{data.message}</p>
                                    </div>
                                </div>
                                <div className="w-full flex flex-column gap-sm items-center">
                                    <div className="qr-code">
                                        <QRCode value={`https://lintro.link/${data.slug}/?utm_source=qr_code`} size={260} height={260} level="H"/>    
                                    </div>
                                    <button className="btn btn--sm" onClick={downloadQRCode}>Descargar en PNG</button>
                                </div>
                            </div>
                            <div className="flex gap-sm">
                                <button className="btn btn--full btn--primary" onClick={() => onCopied(data.slug)}>Copiar link</button>
                                <button className="btn btn--full btn--secondary">Guardar en mi cuenta</button>
                            </div>
                        </div>
                    </>
                )}
                <div className="card__footer text-center">
                    <p className="text-xs">Uso gratuito · No requiere cuenta</p>
                </div>
            </div>
        </div>
    )
}