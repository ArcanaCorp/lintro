'use client';
import { formatDate } from "@/helpers/formatted";
import { copyToClipboard } from "@/helpers/link.helper";
import { Copy } from "lucide-react";
import { toast } from "sonner";

export default function LinkRow ({ link }) {

    const onCopied = async (text) => {
        const copied = await copyToClipboard(text);
        if (copied) {
            toast.success('El link se ha copiado correctamente.')
        }
    }

    return (
        <div className="w-full h grid" style={{"--h": "60px", gridTemplateColumns: 'repeat(5, 1fr)'}}>
            <div className="w-full h-full flex items-center px-md">
                <div>
                    <p className="text-sm font-medium">{link.name}</p>
                    <p className="flex items-center gap-sm" style={{cursor: 'pointer'}} onClick={() => onCopied(link.slug)}>
                        <span className="text-xs text-muted">https://lintro.link/{link.slug}</span>
                        <Copy size={12} />
                    </p>
                </div>
            </div>
            <div className="w-full h-full grid-center px-md"><span className="text-sm">+51 {link.phone_number}</span></div>
            <div className="w-full h-full grid-center px-md"><span className="badge badge--neutral">{link.type}</span></div>
            <div className="w-full h-full grid-center px-md"><span className="badge badge--success">{link.status}</span></div>
            <div className="w-full h-full grid-center px-md"><span className="text-xs font-medium">{formatDate(link.created_at)}</span></div>
        </div>
    )
}