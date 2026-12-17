"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";

import LinkRow from "@/components/features/(dashboard)/LinkRow";
import Modal from "@/components/ui/Modal";
import FormLink from "@/components/features/(landing)/FormLink";
import { useLinks } from "@/features/links/hooks/useLinks";

export default function LinksPage() {
    const { links = [], loading, getLinks } = useLinks();
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [search, setSearch] = useState("");
    const hasRequested = useRef(false);

    useEffect(() => {
        if (hasRequested.current) return;
        hasRequested.current = true;
        getLinks();
    }, [getLinks]);

    const filteredLinks = links.filter((link) => {
        const query = search.trim().toLowerCase();
        if (!query) return true;
        return [link.name, link.slug, link.phone_number]
            .some((value) => String(value ?? "").toLowerCase().includes(query));
    });

    const handleCreated = () => {
        getLinks();
        setIsCreateOpen(false);
    };

    return (
        <section className="dashboard-links">
            <div className="dashboard-page-heading">
                <div>
                    <span className="dashboard-eyebrow">GESTIÓN</span>
                    <h1 className="dashboard-page-title">Mis enlaces</h1>
                    <p className="dashboard-page-description">Administra tus enlaces de WhatsApp y mantén tus canales de contacto organizados.</p>
                </div>
                <button type="button" className="btn btn--primary" onClick={() => setIsCreateOpen(true)}>
                    <Plus size={18} /> Nuevo enlace
                </button>
            </div>

            <div className="dashboard-list-card">
                <div className="dashboard-list-toolbar">
                    <div className="dashboard-search">
                        <Search size={17} />
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Buscar por nombre, enlace o número..."
                            aria-label="Buscar enlaces"
                        />
                    </div>
                    <span className="dashboard-list-count">{filteredLinks.length} {filteredLinks.length === 1 ? "enlace" : "enlaces"}</span>
                </div>

                {loading ? (
                    <div className="dashboard-link-skeletons">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="dashboard-link-skeleton">
                                <span />
                                <div><span /><span /></div>
                                <span />
                            </div>
                        ))}
                    </div>
                ) : filteredLinks.length === 0 ? (
                    <div className="dashboard-empty-state">
                        <span className="dashboard-empty-state__icon"><Plus size={24} /></span>
                        <h2>{search ? "No encontramos resultados" : "Todavía no tienes enlaces"}</h2>
                        <p>{search ? "Prueba con otro nombre, enlace o número." : "Crea tu primer enlace de WhatsApp y compártelo con tus clientes."}</p>
                        {search ? (
                            <button type="button" className="btn btn--outline" onClick={() => setSearch("")}>Limpiar búsqueda</button>
                        ) : (
                            <button type="button" className="btn btn--primary" onClick={() => setIsCreateOpen(true)}><Plus size={17} /> Crear mi primer enlace</button>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="dashboard-links-table__head">
                            <span>Enlace</span>
                            <span>WhatsApp</span>
                            <span>Tipo</span>
                            <span>Estado</span>
                            <span>Creado</span>
                        </div>
                        <div className="dashboard-links-table">
                            {filteredLinks.map((link) => <LinkRow key={link.id} link={link} />)}
                        </div>
                    </>
                )}
            </div>

            <Modal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                title="Crear un nuevo enlace"
                description="Configura el número y el mensaje que recibirán tus clientes."
                size="lg"
            >
                <FormLink compact onCreated={handleCreated} />
            </Modal>
        </section>
    );
}
