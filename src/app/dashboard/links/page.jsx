'use client';

import LinkRow from "@/components/features/(dashboard)/LinkRow";
import { formatDate } from "@/helpers/formatted";
import { useLinks } from "@/hooks/useLinks";
import { Copy } from "lucide-react";
import { useEffect, useRef } from "react";

export default function LinksPage() {
    const { links = [], loading, getLinks } = useLinks();
    const hasRequested = useRef(false);

    useEffect(() => {
        if (links.length > 0 || hasRequested.current) return;

        hasRequested.current = true;
        getLinks();
    }, [links.length, getLinks]);

    return (
        <>
            <h1 className="text-3xl font-medium">Links</h1>

            <p className="text-sm text-muted mb-lg">
                Tus direcciones de lintro.link, Premium y básica.
                Cada una abre un chat de WhatsApp contigo.
            </p>

            <div className="w-full border bg-page rounded-sm">
                <div className="w-full bg-white flex items-center justify-between gap-md p-md border-bottom">
                    <div className="w input-field" style={{ "--mxw": "40%" }}>
                        <input className="input" placeholder="Buscar links, números o urls"/>
                    </div>

                    <div className="flex gap-md">
                        <button className="btn btn--ghost btn--sm">
                            Todo <span className="badge badge--outline badge--sm">{links.length}</span>
                        </button>

                        <button className="btn btn--ghost btn--sm">
                            Publicado <span className="badge badge--outline badge--sm">0</span>
                        </button>

                        <button className="btn btn--ghost btn--sm">
                            Borrador <span className="badge badge--outline badge--sm">0</span>
                        </button>

                        <button className="btn btn--accent btn--sm">
                            Básico <span className="badge badge--outline badge--sm">0</span>
                        </button>
                    </div>
                </div>

                <div className="w-full">
                    {loading ? (
                        <div className="flex flex-column gap-md">
                            {Array.from({ length: 3 }).map((_, index) => (
                                <div key={index} className="skeleton-card flex items-center justify-between gap-md p-md border rounded-sm bg-white">
                                    <div className="flex items-center gap-md">
                                        <div className="skeleton skeleton-avatar" />

                                        <div className="flex flex-column gap-sm">
                                            <div className="skeleton skeleton-title" />
                                            <div className="skeleton skeleton-text" />
                                        </div>
                                    </div>

                                    <div className="skeleton skeleton-button" />
                                </div>
                            ))}
                        </div>
                    ) : links.length === 0 ? (
                        <div className="w-full h grid-center" style={{ "--h": "350px" }}>
                            <div className="bg-white rounded-lg p-lg text-center flex flex-column items-center border gap-sm">
                                <h4 className="text-xl">
                                    No se encontraron enlaces
                                </h4>

                                <p
                                    className="w text-xs text-muted m-auto"
                                    style={{ "--mxw": "60%" }}
                                >
                                    No se encontraron enlaces que coincidan
                                    con su búsqueda y filtros actuales.
                                </p>

                                <button className="btn btn--sm btn--secondary">
                                    Limpiar filtros
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="w-full grid bg-white h" style={{"--h": "60px", gridTemplateColumns: 'repeat(5, 1fr)'}}>
                                <div className="w-full h-full grid-center text-center">
                                    <span className="text-sm uppercase font-medium">Link</span>
                                </div>
                                <div className="w-full h-full grid-center text-center">
                                    <span className="text-sm uppercase font-medium">WhatsApp</span>
                                </div>
                                <div className="w-full h-full grid-center text-center">
                                    <span className="text-sm uppercase font-medium">Tipo</span>
                                </div>
                                <div className="w-full h-full grid-center text-center">
                                    <span className="text-sm uppercase font-medium">Estado</span>
                                </div>
                                <div className="w-full h-full grid-center text-center">
                                    <span className="text-sm uppercase font-medium">Creado</span>
                                </div>
                            </div>
                            <div className="flex flex-column gap-md">
                                {links.map((link) => (
                                    <LinkRow key={link.id} link={link}/>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}