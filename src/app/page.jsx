"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, QrCode, Sparkles, UserRound, Zap } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";

import FormLink from "@/components/features/(landing)/FormLink";
import ModalLogin from "@/components/features/(landing)/ModalLogin";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function Page() {
    const [viewModal, setViewModal] = useState(false);
    const toggleModal = () => setViewModal((current) => !current);

    return (
        <>
            <Header toggle={toggleModal} />
            <main className="landing-page">
                <section id="hero" className="landing-hero">
                    <div className="landing-hero__glow" aria-hidden="true" />
                    <div className="landing-container landing-hero__grid">
                        <div className="landing-hero__copy">
                            <span className="landing-eyebrow"><Sparkles size={14} /> TU PUERTA DIRECTA A WHATSAPP</span>
                            <h1>Crea tu enlace de <span>WhatsApp</span> en segundos.</h1>
                            <p className="landing-hero__lead">Haz que sea más fácil contactarte. Genera un enlace corto con un mensaje listo para enviar y un código QR para compartirlo donde quieras.</p>

                            <div className="landing-benefits">
                                <span><Check size={15} /> Gratis para empezar</span>
                                <span><Zap size={15} /> Listo al instante</span>
                                <span><QrCode size={15} /> QR incluido</span>
                            </div>

                            <div className="landing-preview" aria-label="Ejemplo de enlace de WhatsApp">
                                <div className="landing-preview__link"><Link2Icon /> lintro.link/a8k2m9</div>
                                <ArrowRight size={17} />
                                <div className="landing-preview__whatsapp"><IconBrandWhatsapp size={19} /> WhatsApp</div>
                            </div>
                            <p className="landing-hero__hint"><UserRound size={14} /> Puedes crear tu primer enlace sin registrarte.</p>
                        </div>

                        <div className="landing-hero__form">
                            <FormLink />
                        </div>
                    </div>
                </section>

                <section id="steps" className="landing-section landing-section--steps">
                    <div className="landing-container">
                        <div className="landing-section__heading">
                            <span className="landing-eyebrow">ASÍ DE FÁCIL</span>
                            <h2>De la idea a la conexión en tres pasos.</h2>
                            <p>Sin herramientas complicadas. Solo lo que necesitas para empezar a conversar.</p>
                        </div>
                        <div className="landing-steps">
                            <article className="landing-step-card">
                                <span className="landing-step-card__number">01</span>
                                <div className="landing-step-card__icon"><UserRound size={22} /></div>
                                <h3>Completa tus datos</h3>
                                <p>Escribe tu número de WhatsApp y, si quieres, un mensaje de bienvenida.</p>
                            </article>
                            <article className="landing-step-card">
                                <span className="landing-step-card__number">02</span>
                                <div className="landing-step-card__icon"><Link2Icon /></div>
                                <h3>Genera tu enlace</h3>
                                <p>Obtén una dirección corta y un código QR que puedes descargar.</p>
                            </article>
                            <article className="landing-step-card">
                                <span className="landing-step-card__number">03</span>
                                <div className="landing-step-card__icon"><IconBrandWhatsapp size={22} /></div>
                                <h3>Compártelo</h3>
                                <p>Colócalo en tus redes, anuncios, tarjetas o donde tus clientes te encuentren.</p>
                            </article>
                        </div>
                    </div>
                </section>

                <section id="features" className="landing-section">
                    <div className="landing-container">
                        <div className="landing-section__heading">
                            <span className="landing-eyebrow">HECHO PARA CONECTAR</span>
                            <h2>Todo lo esencial, sin complicaciones.</h2>
                        </div>
                        <div className="landing-feature-grid">
                            <article className="landing-feature-card"><QrCode /><h3>Código QR listo</h3><p>Descarga tu QR y úsalo en piezas impresas o digitales.</p></article>
                            <article className="landing-feature-card"><Zap /><h3>Creación inmediata</h3><p>Genera tu enlace en segundos, sin instalar nada.</p></article>
                            <article className="landing-feature-card"><UserRound /><h3>Sin registro obligatorio</h3><p>Empieza gratis y crea una cuenta cuando quieras guardar tus enlaces.</p></article>
                            <article className="landing-feature-card"><Copy /><h3>Gestión desde tu panel</h3><p>Con una cuenta puedes organizar y consultar tus enlaces.</p></article>
                        </div>
                    </div>
                </section>

                <section className="landing-account">
                    <div className="landing-container landing-account__inner">
                        <div>
                            <span className="landing-eyebrow">TU ESPACIO DE TRABAJO</span>
                            <h2 className="text-white">Tus enlaces, organizados en un solo lugar.</h2>
                            <p>Inicia sesión para guardar tus enlaces y tenerlos siempre a mano desde tu panel.</p>
                            <button type="button" className="btn btn--primary btn--lg" onClick={toggleModal}>Crear cuenta gratis <ArrowRight size={17} /></button>
                        </div>
                        <div className="landing-account-preview">
                            <div className="landing-account-preview__top"><strong>Mis enlaces</strong><span>Vista previa</span></div>
                            <div className="landing-account-preview__row"><span className="landing-account-preview__symbol"><IconBrandWhatsapp /></span><div><strong>Atención al cliente</strong><small>lintro.link/a8k2m9</small></div><span className="landing-status">Activo</span></div>
                            <div className="landing-account-preview__row"><span className="landing-account-preview__symbol"><IconBrandWhatsapp /></span><div><strong>Consultas y ventas</strong><small>lintro.link/q3m7x1</small></div><span className="landing-status">Activo</span></div>
                            <div className="landing-account-preview__footer"><span>Enlaces organizados</span><span>Tu negocio, más cerca.</span></div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            {viewModal && <ModalLogin toggle={toggleModal} />}
        </>
    );
}

function Link2Icon() {
    return <span className="link2-symbol" aria-hidden="true">↗</span>;
}
