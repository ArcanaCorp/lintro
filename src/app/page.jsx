'use client';
import FormLink from "@/components/features/(landing)/FormLink";
import ModalLogin from "@/components/features/(landing)/ModalLogin";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Link from "next/link";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { ArrowRight, Copy, QrCode, UserRoundX, Zap } from "lucide-react";
import { useState } from "react";

export default function Page () {

    const [ viewModal, setViewModal ] = useState(false);

    const toggleModal = () => setViewModal(!viewModal);

    return (
        <>
            <Header toggle={toggleModal}/>
            <main className="w-full">
                <section id="hero" className="w-full h py-md" style={{"--h": "calc(100dvh - 60px)"}}>
                    <div className="w m-auto h-full flex items-center gap-lg" style={{"--w": "90%"}}>
                        <div className="w-full flex flex-column items-start gap-lg">
                            <span className="badge badge--secondary badge-sm">GENERADOR GRATUITO DE ENLACES DE WHATSAPP</span>
                            <h1 className="text-5xl">Crea tu enlace de <span className="text-accent">WhatsApp</span> en segundos.</h1>
                            <p className="text-sm">Facilita que las personas se pongan en contacto contigo. Crea un enlace de WhatsApp personalizado con un mensaje predefinido y un código QR, totalmente gratis.</p>
                            <div className="flex gap-sm">
                                <span className="badge badge--neutral"><UserRoundX/> No se requiere registro.</span>
                                <span className="badge badge--neutral"><Zap/> Listo en segundos.</span>
                                <span className="badge badge--neutral"><QrCode/> Código QR gratuito incluido.</span>
                            </div>
                            <div className="bg-white w-auto flex gap-md items-center px-md py-lg rounded border-secondary">
                                <span className="badge badge--lg badge--neutral">lintro.link/kq6cn8</span>
                                <ArrowRight size={12} strokeWidth={1.2} stroke="#888888"/>
                                <span className="badge badge--lg badge--neutral"><QrCode/></span>
                                <ArrowRight size={12} strokeWidth={1.2} stroke="#888888"/>
                                <span className="badge badge--lg badge--secondary"><IconBrandWhatsapp strokeWidth={1.2} /> Whatsapp</span>
                            </div>
                        </div>
                        <FormLink/>
                    </div>
                </section>
                <section className="bg-white">
                    <div className="w m-auto py-5xl flex flex-column gap-xl" style={{"--w": "90%"}}>
                        <h2 className="w" style={{"--mxw": "40%"}}>De la idea a la conexión en tres sencillos pasos.</h2>
                        <div className="w-full flex gap-md">
                            <div className="w-full card card--subtle">
                                <h3>1. Introduce tus datos</h3>
                                <p>Añade tu número de WhatsApp y un mensaje opcional.</p>
                            </div>
                            <div className="w-full card card--subtle">
                                <h3>2. Obtén tu enlace personalizado</h3>
                                <p>Lintro crea al instante un enlace corto y un código QR.</p>
                            </div>
                            <div className="w-full card card--subtle">
                                <h3>3. Comparte y conecta</h3>
                                <p>Comparte tu enlace en cualquier lugar y permite que las personas te contacten directamente.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="w m-auto py-5xl flex flex-column gap-xl" style={{"--w": "90%"}}>
                        <h2 className="w" style={{"--mxw": "40%"}}>Todo lo que necesitas para facilitar la conexión.</h2>
                        <div className="w-full flex gap-md">
                            <div className="w-full card card--default">
                                <h3>Enlaces personalizados de WhatsApp</h3>
                                <p>Crea enlaces cortos y personalizados que lleven a las personas directamente a tu WhatsApp.</p>
                            </div>
                            <div className="w-full card card--default">
                                <h3>Incluye códigos QR</h3>
                                <p>Genera y descarga un código QR para tu enlace, listo para imprimir o compartir.</p>
                            </div>
                            <div className="w-full card card--default">
                                <h3>No requiere registro</h3>
                                <p>Empieza a crear enlaces de inmediato. Sin necesidad de cuenta ni configuraciones complicadas.</p>
                            </div>
                            <div className="w-full card card--default">
                                <h3>Gestiona tus enlaces</h3>
                                <p>Crea una cuenta para guardar, editar, pausar y realizar un seguimiento de tus enlaces.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-white">
                    <div className="w m-auto py-5xl flex items-center justify-between gap-xl" style={{"--w": "90%"}}>
                        <div className="w flex flex-column gap-md items-start" style={{"--mww": "40%"}}>
                            <h2 className="text-4xl">Tus enlaces. Todo en un mismo lugar.</h2>
                            <p className="text-md text-muted">Empieza sin una cuenta. Crea una cuando quieras guardar y gestionar tus enlaces.</p>
                            <Link className="btn btn--secondary" href="/">Crea una cuenta gratuita</Link>
                        </div>
                        <div className="w flex justify-end" style={{"--mnw": "50%"}}>
                            <div className="w card card--subtle" style={{"--w": "80%"}}>
                                <div className="flex items-center justify-between">
                                    <h4>Enlaces guardados</h4>
                                    <p className="text-sm font-medium">Clicks</p>
                                </div>
                                <div className="flex flex-column gap-md">
                                    <div className="w-full bg-white border p-md rounded-sm flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-primary">lintro.link/kq6cn8</p>
                                            <span className="text-xs text-muted">WhatsApp principal de ventas</span>
                                        </div>
                                        <div className="flex gap-sm">
                                            <span className="badge badge--sm badge--success">Activo</span>
                                            <span className="badge badge--sm">142</span>
                                            <button className="badge badge--sm badge--neutral"><Copy size={10} /></button>
                                        </div>
                                    </div>
                                    <div className="w-full bg-white border p-md rounded-sm flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-primary">lintro.link/kq6cn8</p>
                                            <span className="text-xs text-muted">WhatsApp principal de ventas</span>
                                        </div>
                                        <div className="flex gap-sm">
                                            <span className="badge badge--sm badge--info">Borrador</span>
                                            <span className="badge badge--sm">89</span>
                                            <button className="badge badge--sm badge--neutral"><Copy size={10} /></button>
                                        </div>
                                    </div>
                                    <div className="w-full bg-white border p-md rounded-sm flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-primary">lintro.link/1qxcnm</p>
                                            <span className="text-xs text-muted">WhatsApp secundario de ventas</span>
                                        </div>
                                        <div className="flex gap-sm">
                                            <span className="badge badge--sm badge--neutral">Pausado</span>
                                            <span className="badge badge--sm">2</span>
                                            <button className="badge badge--sm badge--neutral"><Copy size={10} /></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="w m-auto py-5xl flex flex-column gap-xl" style={{"--w": "90%"}}>
                        <h2 className="w" style={{"--mxw": "40%"}}>Más herramientas útiles. Una plataforma sencilla.</h2>
                        <div className="w-full flex gap-md">
                            <div className="w-full card">
                                <div>
                                    <span>Muy pronto</span>
                                </div>
                                <div>
                                    <h3>Acortador de URL</h3>
                                    <p>Convierte URL largas en enlaces cortos y fáciles de compartir.</p>
                                </div>
                            </div>
                            <div className="w-full card">
                                <div>
                                    <span>Muy pronto</span>
                                </div>
                                <div>
                                    <h3>Generador de códigos QR</h3>
                                    <p>Crea códigos QR para cualquier destino.</p>
                                </div>
                            </div>
                            <div className="w-full card">
                                <div>
                                    <span>Muy pronto</span>
                                </div>
                                <div>
                                    <h3>Enlace en la biografía</h3>
                                    <p>Reúne tus enlaces importantes en una sola página sencilla.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
            {viewModal && ( <ModalLogin toggle={toggleModal}/> )}
        </>
    )
}