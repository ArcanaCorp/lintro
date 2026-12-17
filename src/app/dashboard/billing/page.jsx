"use client";

import Link from "next/link";
import { ArrowLeft, Check, Crown, FileText, Link2, ShoppingBag, Waypoints } from "lucide-react";

const plans = [
    { title: "Link Premium", price: "S/ 33.98", period: "por enlace / año", description: "Un enlace publicado con dirección personalizada y analítica.", features: ["Editar número y mensaje", "Estadísticas de clics", "Código QR personalizado", "Una página Multilink incluida"], icon: Link2 },
    { title: "Smart Links", price: "S/ 18.85", period: "por destino adicional / mes", annual: "S/ 188.55 por año", description: "Dirige a cada visitante al destino más adecuado.", features: ["Reglas por horario, país o fuente", "Distribución entre varios destinos", "Analítica por destino", "QR personalizado"], icon: Waypoints },
    { title: "Formularios", price: "S/ 37.74", period: "por formulario / mes", annual: "S/ 377.48 por año", description: "Recibe información antes de iniciar una conversación.", features: ["Preguntas personalizables", "Respuestas por WhatsApp", "Bandeja y exportación CSV", "Analítica de formularios"], icon: FileText },
    { title: "Tiendas", price: "S/ 56.64", period: "por tienda / mes", annual: "S/ 566.05 por año", description: "Muestra productos y recibe pedidos directamente en WhatsApp.", features: ["Catálogo de productos", "Opciones y categorías", "Checkout y envíos", "Gestión de pedidos y clientes"], icon: ShoppingBag },
];

export default function BillingPage() {
    return (
        <section className="billing-page">
            <header className="dashboard-page-heading">
                <div>
                    <span className="dashboard-eyebrow">TU CUENTA</span>
                    <h1 className="dashboard-page-title">Planes y facturación</h1>
                    <p className="dashboard-page-description">Amplía las herramientas de tu negocio cuando las necesites.</p>
                </div>
                <Link href="/dashboard" className="btn btn--outline"><ArrowLeft size={16} /> Volver al panel</Link>
            </header>

            <div className="billing-free-card">
                <div className="billing-free-card__icon"><Check size={20} /></div>
                <div><strong>Plan Gratis</strong><p>Hasta 5 enlaces de WhatsApp. Crea y comparte tus enlaces sin costo.</p></div>
                <span className="billing-free-card__price">S/ 0</span>
            </div>

            <div className="billing-intro">
                <span><Crown size={16} /> PRECIOS DE REFERENCIA</span>
                <h2>Elige lo que tu negocio necesita</h2>
                <p>Importes de Walink convertidos a soles peruanos.</p>
            </div>

            <div className="billing-grid">
                {plans.map((plan) => {
                    const Icon = plan.icon;
                    return (
                        <article className="billing-plan-card" key={plan.title}>
                            <span className="billing-plan-card__icon"><Icon size={20} /></span>
                            <h3>{plan.title}</h3>
                            <p className="billing-plan-card__description">{plan.description}</p>
                            <div className="billing-plan-card__price">{plan.price}</div>
                            <span className="billing-plan-card__period">{plan.period}</span>
                            {plan.annual && <p className="billing-plan-card__annual">{plan.annual}</p>}
                            <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
                            <Link href="https://walink.com/#pricing" target="_blank" rel="noreferrer" className="btn btn--outline btn--full">Consultar referencia</Link>
                        </article>
                    );
                })}
            </div>

            <div className="billing-note">
                <strong>Importante sobre estos precios</strong>
                <p>Son conversiones referenciales de los precios publicados por Walink, no tarifas activadas ni cobradas por Lintro. Walink publica sus precios en rupias indias (INR): Premium Links ₹899/año, Smart Links ₹499/mes o ₹4,990/año por destino adicional, Formularios ₹999/mes o ₹9,990/año por formulario y Shops ₹1,499/mes o ₹14,990/año por tienda. Conversión referencial con ₹1 = S/ 0.037787, consultada el 17/12/2026. Importes redondeados a dos decimales; el tipo de cambio puede variar. La compra y activación de planes en Lintro todavía no está habilitada.</p>
                <a href="https://walink.com/#pricing" target="_blank" rel="noreferrer">Ver precios originales en Walink</a><span className="billing-note__source">Tipo de cambio de referencia: <a href="https://tollbit.forbes.com/advisor/money-transfer/currency-converter/inr-pen/" target="_blank" rel="noreferrer">INR a PEN · Forbes Advisor</a>.</span>
            </div>
        </section>
    );
}
