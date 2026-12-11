import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Globe, LayoutGrid, MessageCircle } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./Hero.module.css";

const benefits = [
    {
        icon: Globe,
        title: "Tu propia URL",
        description: "Una dirección para tu negocio.",
        href: "#caracteristicas"
    },
    {
        icon: LayoutGrid,
        title: "Tu catálogo",
        description: "Todos tus productos organizados.",
        href: "#plantillas"
    },
    {
        icon: MessageCircle,
        title: "WhatsApp integrado",
        description: "Facilita el contacto con tus clientes.",
        href: "#como-funciona"
    }
];

export default function Hero() {
    return (
        <section className={styles.hero}>
            <Container>
                <div className={styles.content}>
                    <div className={styles.information}>
                        <div className={styles.eyebrow}>
                            <span className={styles.eyebrowDot} />
                            TU NEGOCIO, EN UN SOLO LUGAR
                        </div>

                        <h1 className={styles.title}>
                            Tu negocio merece
                            <span> una página propia.</span>
                        </h1>

                        <p className={styles.description}>
                            Crea una página profesional para mostrar tus
                            productos, recibir pedidos por WhatsApp y hacer
                            crecer tu negocio. Sin complicaciones.
                        </p>

                        <div className={styles.actions}>
                            <Button
                                href="/login?mode=signup"
                                size="lg"
                                rightIcon={<ArrowRight size={18} />}
                            >
                                Crear mi página
                            </Button>

                            <Button
                                href="#como-funciona"
                                variant="outline"
                                size="lg"
                            >
                                Cómo funciona
                            </Button>
                        </div>

                        <div className={styles.benefits}>
                            <span>
                                <Check size={16} />
                                Fácil de crear
                            </span>

                            <span>
                                <Check size={16} />
                                Pedidos por WhatsApp
                            </span>

                            <span>
                                <Check size={16} />
                                Sin conocimientos técnicos
                            </span>
                        </div>
                    </div>

                    <div className={styles.visual}>
                        <Image
                            src="/hero_banner.png"
                            alt="Vista previa de una página creada con Lintro"
                            width={1200}
                            height={900}
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={styles.image}
                        />
                    </div>
                </div>

                <div className={styles.highlights}>
                    {benefits.map(({ icon: Icon, title, description, href }) => (
                        <Link
                            href={href}
                            className={styles.highlight}
                            key={title}
                        >
                            <div className={styles.highlightIcon}>
                                <Icon size={22} />
                            </div>

                            <div className={styles.highlightContent}>
                                <strong>{title}</strong>
                                <span>{description}</span>
                            </div>

                            <ArrowRight
                                size={16}
                                className={styles.highlightArrow}
                            />
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}