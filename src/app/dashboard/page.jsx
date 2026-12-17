"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import {
    Activity, ArrowRight, BarChart3, FileText, Link2, Plus,
    QrCode, ShoppingBag, Sparkles, Waypoints, Zap,
} from "lucide-react";

import AuthGuard from "@/components/auth/AuthGuard";
import CardStatics from "@/components/features/(dashboard)/CardStatics";
import { useAuth } from "@/context/AuthContext";
import { useLinks } from "@/features/links/hooks/useLinks";

const FREE_LINK_LIMIT = 5;

const stats = [
    { title: "Clics en enlaces", value: "0", icon: Link2 },
    { title: "Clics en Smart Links", value: "0", icon: Waypoints },
    { title: "Clics en formularios", value: "0", icon: FileText },
    { title: "Clics en Multilink", value: "0", icon: BarChart3 },
    { title: "Pedidos de tiendas", value: "0", icon: ShoppingBag },
];

export default function Page() {
    const { profile } = useAuth();
    const { links, loading, getLinks } = useLinks();

    useEffect(() => {
        getLinks();
    }, [getLinks]);

    const isPremium = ["premium", "pro", "paid"].includes(
        String(profile?.plan ?? "free").toLowerCase()
    );
    const usedLinks = links.length;
    const remaining = Math.max(FREE_LINK_LIMIT - usedLinks, 0);
    const progress = Math.min((usedLinks / FREE_LINK_LIMIT) * 100, 100);

    const shortcuts = useMemo(() => [
        { title: "Crear enlace", text: "Genera un enlace de WhatsApp", href: "/", icon: Plus, available: true },
        { title: "Ver mis enlaces", text: "Administra tus enlaces creados", href: "/dashboard/links", icon: Link2, available: true },
        { title: "Crear Smart Link", text: "Distribuye contactos entre destinos", href: "/dashboard/billing", icon: Waypoints, available: false },
        { title: "Crear formulario", text: "Recibe datos antes del chat", href: "/dashboard/billing", icon: FileText, available: false },
        { title: "Crear tienda", text: "Gestiona productos y pedidos", href: "/dashboard/billing", icon: ShoppingBag, available: false },
    ], []);

    return (
        <AuthGuard>
            <div className="dashboard-home">
                <header className="dashboard-home__heading">
                    <div>
                        <span className="dashboard-eyebrow">RESUMEN GENERAL</span>
                        <h1 className="dashboard-page-title">
                            ¡Bienvenido, {profile?.full_name || "Usuario"}!
                        </h1>
                        <p className="dashboard-page-description">
                            Aquí tienes un resumen de la actividad de tu cuenta.
                        </p>
                    </div>
                    <Link href="/dashboard/links" className="btn btn--outline">
                        Mis enlaces <ArrowRight size={16} />
                    </Link>
                </header>

                <section className="dashboard-stats-grid" aria-label="Resumen de actividad">
                    {stats.map(({ title, value, icon: Icon }) => (
                        <CardStatics key={title} title={title} value={value} ico={<Icon size={19} />} />
                    ))}
                </section>

                {!isPremium && (
                    <aside className="dashboard-premium-alert" role="status">
                        <span className="dashboard-premium-alert__icon"><Sparkles size={20} /></span>
                        <div>
                            <strong>Desbloquea todo el potencial de Lintro con Premium</strong>
                            <p>Accede a estadísticas de clics, Smart Links, formularios, Multilink y herramientas avanzadas para tu negocio.</p>
                        </div>
                        <Link href="/dashboard/billing" className="btn btn--primary">
                            Ver planes <ArrowRight size={16} />
                        </Link>
                    </aside>
                )}

                <div className="dashboard-home__grid">
                    <section className="dashboard-home__panel dashboard-usage">
                        <div className="dashboard-home__panel-heading">
                            <div>
                                <h2>Clics a lo largo del tiempo</h2>
                                <p>Tu actividad y capacidad de creación</p>
                            </div>
                            <Activity size={19} />
                        </div>
                        <div className="dashboard-usage__number">
                            <strong>{loading ? "—" : usedLinks}</strong>
                            <span>de {FREE_LINK_LIMIT} enlaces gratis utilizados</span>
                        </div>
                        <div
                            className="dashboard-progress"
                            role="progressbar"
                            aria-label="Uso de enlaces gratuitos"
                            aria-valuemin={0}
                            aria-valuemax={FREE_LINK_LIMIT}
                            aria-valuenow={usedLinks}
                        >
                            <span style={{ width: `${progress}%` }} />
                        </div>
                        <div className="dashboard-usage__footer">
                            <span>{loading ? "Cargando tus enlaces…" : isPremium ? "Plan Premium activo" : remaining > 0 ? `Te quedan ${remaining} enlaces por crear` : "Has alcanzado el límite de tu plan Gratis"}</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        {!isPremium && remaining === 0 && !loading && (
                            <Link href="/dashboard/billing" className="dashboard-usage__upgrade">
                                Amplía tu cuenta con Premium <ArrowRight size={14} />
                            </Link>
                        )}
                        <p className="dashboard-usage__note">
                            Las métricas de clics estarán disponibles al activar analítica Premium. Por ahora mostramos el uso de tus enlaces.
                        </p>
                    </section>

                    <section className="dashboard-home__panel dashboard-shortcuts">
                        <div className="dashboard-home__panel-heading">
                            <div>
                                <h2>Accesos directos</h2>
                                <p>Continúa trabajando en tu cuenta</p>
                            </div>
                            <Zap size={19} />
                        </div>
                        <div className="dashboard-shortcuts__list">
                            {shortcuts.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div className={`dashboard-shortcut ${!item.available ? "dashboard-shortcut--disabled" : ""}`} key={item.title}>
                                        <span className="dashboard-shortcut__icon"><Icon size={18} /></span>
                                        <div className="dashboard-shortcut__copy">
                                            <strong>{item.title}</strong>
                                            <small>{item.text}</small>
                                        </div>
                                        {item.available ? (
                                            <Link href={item.href} className="dashboard-shortcut__action" aria-label={item.title}>
                                                <ArrowRight size={17} />
                                            </Link>
                                        ) : (
                                            <span className="dashboard-shortcut__soon">Próximamente</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </div>

                <section className="dashboard-home__panel dashboard-top-links">
                    <div className="dashboard-home__panel-heading">
                        <div>
                            <h2>Tus enlaces</h2>
                            <p>Enlaces creados recientemente</p>
                        </div>
                        <Link href="/dashboard/links" className="dashboard-text-link">Ver todos <ArrowRight size={15} /></Link>
                    </div>
                    {loading ? <p className="dashboard-home__empty">Cargando enlaces…</p> : links.length ? (
                        <div className="dashboard-recent-links">
                            {links.slice(0, 5).map((link) => (
                                <div className="dashboard-recent-link" key={link.id}>
                                    <span className="dashboard-recent-link__icon"><Link2 size={17} /></span>
                                    <div><strong>{link.name || "Mi negocio"}</strong><small>lintro.link/{link.slug}</small></div>
                                    <QrCode size={16} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="dashboard-home__empty">
                            <p>Aún no tienes enlaces guardados en tu cuenta.</p>
                            <Link href="/" className="btn btn--primary"><Plus size={16} /> Crear mi primer enlace</Link>
                        </div>
                    )}
                </section>
            </div>
        </AuthGuard>
    );
}
