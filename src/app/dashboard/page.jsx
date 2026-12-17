"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/libs/supabase/client";
import {
    Activity, ArrowRight, BarChart3, FileText, Link2, Plus,
    QrCode, ShoppingBag, Sparkles, Waypoints, Zap,
} from "lucide-react";

import AuthGuard from "@/components/auth/AuthGuard";
import CardStatics from "@/components/features/(dashboard)/CardStatics";
import { useAuth } from "@/context/AuthContext";
import { useLinks } from "@/features/links/hooks/useLinks";
import { getLinkAnalytics } from "@/features/links/services/link.service";

const FREE_LINK_LIMIT = 5;

const stats = [
    { title: "Clics en enlaces", value: "0", icon: Link2 },
    { title: "Clics en Smart Links", value: "0", icon: Waypoints },
    { title: "Clics en formularios", value: "0", icon: FileText },
    { title: "Clics en Multilink", value: "0", icon: BarChart3 },
    { title: "Pedidos de tiendas", value: "0", icon: ShoppingBag },
];

export default function Page() {
    const { profile, session } = useAuth();
    const [smart, setSmart] = useState(null);
    const [smartError, setSmartError] = useState("");
    const { links, loading, getLinks } = useLinks();
    const [analytics, setAnalytics] = useState({ isPremium: false, totalClicks: 0, daily: [] });
    const [analyticsLoading, setAnalyticsLoading] = useState(true);
    const [analyticsError, setAnalyticsError] = useState("");

    useEffect(() => {
        getLinks();
    }, [getLinks]);

    const isPremium = ["premium", "pro", "paid"].includes(
        String(profile?.plan ?? "free").toLowerCase()
    );
    useEffect(() => {
        let active = true;
        const loadAnalytics = async () => {
            if (!isPremium) {
                setAnalytics({ isPremium: false, totalClicks: 0, daily: [] });
                setAnalyticsLoading(false);
                return;
            }
            setAnalyticsLoading(true);
            setAnalyticsError("");
            try {
                const result = await getLinkAnalytics(7);
                if (active) setAnalytics(result);
            } catch (error) {
                if (active) setAnalyticsError(error.message || "No se pudieron cargar las analíticas.");
            } finally {
                if (active) setAnalyticsLoading(false);
            }
        };
        loadAnalytics();
        return () => { active = false; };
    }, [isPremium]);

    useEffect(() => {
        if (!isPremium || !session?.user?.id) return;
        let active = true;
        async function loadSmart() {
            try {
                const { data } = await supabase.auth.getSession();
                const response = await fetch("/api/smart-links", {
                    cache: "no-store",
                    headers: { Authorization: "Bearer " + (data.session?.access_token || "") },
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || "No se pudieron cargar las métricas.");
                if (active) setSmart(result.links);
            } catch (error) {
                if (active) setSmartError(error.message);
            }
        }
        loadSmart();
        return () => { active = false; };
    }, [isPremium, session?.user?.id]);

    const usedLinks = links.filter(link => link.type !== "smart").length;
    const remaining = Math.max(FREE_LINK_LIMIT - usedLinks, 0);
    const progress = Math.min((usedLinks / FREE_LINK_LIMIT) * 100, 100);

    const shortcuts = useMemo(() => [
        { title: "Crear enlace", text: "Genera un enlace de WhatsApp", href: "/", icon: Plus, available: true },
        { title: "Ver mis enlaces", text: "Administra tus enlaces creados", href: "/dashboard/links", icon: Link2, available: true },
        { title: "Crear Smart Link", text: "Distribuye contactos entre destinos", href: "/dashboard/smart-links", icon: Waypoints, available: true },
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
                    {stats.map(({ title, value, icon: Icon }, index) => (
                        <CardStatics key={title} title={title} value={index === 1 && isPremium ? (smart ? smart.reduce((sum, link) => sum + (link.visits ?? 0), 0).toLocaleString("es-PE") : "—") : value} ico={<Icon size={19} />} />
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
                                <h2>{isPremium ? "Clics a lo largo del tiempo" : "Uso de enlaces"}</h2>
                                <p>{isPremium ? "Redirecciones registradas en los últimos 7 días" : "Tu actividad y capacidad de creación"}</p>
                            </div>
                            <Activity size={19} />
                        </div>
                        {isPremium && (
                            <div className="dashboard-analytics">
                                <div className="dashboard-analytics__total">
                                    <strong>{analyticsLoading ? "—" : analytics.totalClicks.toLocaleString("es-PE")}</strong>
                                    <span>clics en los últimos 7 días</span>
                                </div>
                                {analyticsError ? (
                                    <p className="dashboard-analytics__message" role="alert">{analyticsError}</p>
                                ) : analyticsLoading ? (
                                    <p className="dashboard-analytics__message">Cargando analíticas…</p>
                                ) : (
                                    <div className="dashboard-analytics__chart" role="img" aria-label="Gráfico de clics diarios durante los últimos siete días">
                                        <div className="dashboard-analytics__bars">
                                            {analytics.daily.map((item) => {
                                                const max = Math.max(...analytics.daily.map((day) => day.clicks), 1);
                                                const height = item.clicks ? Math.max((item.clicks / max) * 100, 8) : 3;
                                                const label = new Intl.DateTimeFormat("es-PE", { weekday: "short", timeZone: "UTC" }).format(new Date(item.date + "T12:00:00Z"));
                                                return (
                                                    <div className="dashboard-analytics__day" key={item.date}>
                                                        <span className="dashboard-analytics__value">{item.clicks || ""}</span>
                                                        <div className="dashboard-analytics__bar-track">
                                                            <span className="dashboard-analytics__bar" style={{ height: height + "%" }} />
                                                        </div>
                                                        <small>{label}</small>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        <p className="dashboard-analytics__caption">Se cuentan las redirecciones hacia WhatsApp de tus enlaces.</p>
                                    </div>
                                )}
                            </div>
                        )}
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
                        {!isPremium && (
                            <p className="dashboard-usage__note">
                                Las analíticas detalladas de clics están disponibles exclusivamente en Premium.
                            </p>
                        )}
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

                {isPremium && (
                    <section className="dashboard-home__panel">
                        <div className="dashboard-home__panel-heading">
                            <div><h2>Analítica de Smart Links</h2><p>Visitas por enlace y destino</p></div>
                            <Link href="/dashboard/smart-links" className="dashboard-text-link">Administrar <ArrowRight size={15} /></Link>
                        </div>
                        {smartError ? <p role="alert">{smartError}</p> : !smart ? <p>Cargando métricas…</p> :
                            !smart.length ? <p>Aún no tienes enlaces inteligentes.</p> :
                            smart.map(link => (
                                <div className="dashboard-recent-link" key={link.id}>
                                    <div>
                                        <strong>{link.name} · {link.visits ?? "—"} visitas</strong>
                                        {link.destinations.filter(d => d.is_active).map(d => (
                                            <small key={d.id}>{d.name}: {link.metrics?.find(m => m.id === d.id)?.visits ?? "—"} visitas</small>
                                        ))}
                                    </div>
                                </div>
                            ))}
                    </section>
                )}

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
                            {links.filter(link => link.type !== "smart").slice(0, 5).map((link) => (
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
