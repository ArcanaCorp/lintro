"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, ArrowUp } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import styles from "./Footer.module.css";
import { IconBrandFacebook, IconBrandInstagram } from "@tabler/icons-react";

const navigation = [
    { label: "Características", href: "#caracteristicas" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Plantillas", href: "#plantillas" },
    { label: "Planes", href: "#planes" }
];

const accountLinks = [
    { label: "Iniciar sesión", href: "/login" },
    { label: "Ver mi pagina", href: "/app" }
];

const socialLinks = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/arcanacorp12/",
        icon: IconBrandInstagram
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/lintro.link",
        icon: IconBrandFacebook
    }
];

const message = `Hola, vengo de tu página de Lintro. Quiero hacer una consulta.`

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <Container size="large">
                <div className={styles.main}>
                    <div className={styles.brandColumn}>
                        <Link href="/" className={styles.logo}>
                            <Image
                                src="/logo.svg"
                                alt="Lintro"
                                width={120}
                                height={40}
                            />
                        </Link>

                        <p className={styles.brandDescription}>
                            Tu marca en un link. Crea tu página, muestra tus
                            productos y conecta con tus clientes desde un solo lugar.
                        </p>

                        <div className={styles.socials}>
                            {socialLinks.map(({ label, href, icon: Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className={styles.socialLink}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className={styles.linkColumn}>
                        <h3>Explora</h3>
                        {navigation.map((item) => (
                            <Link key={item.label} href={item.href}>
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className={styles.linkColumn}>
                        <h3>Tu cuenta</h3>
                        {accountLinks.map((item) => (
                            <Link key={item.label} href={item.href}>
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className={styles.linkColumn}>
                        <h3>Contacto</h3>
                        <a href="mailto:arcanacorp12@gmail.com">
                            <Mail size={15} />
                            arcanacorp12@gmail.com
                        </a>
                        <Link href={`https://wa.me/51966327426/?text=${encodeURIComponent(message)}`} target="_blank">
                            <MessageCircle size={15} />
                            Contáctanos
                            <ArrowUpRight size={13} />
                        </Link>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>
                        © {currentYear} Lintro. Todos los derechos reservados.
                    </p>

                    <div className={styles.legalLinks}>
                        <Link href="/privacidad">Privacidad</Link>
                        <Link href="/terminos">Términos y condiciones</Link>
                    </div>

                    <a href="#top" className={styles.backToTop}>
                        Volver arriba
                        <ArrowUp size={15} />
                    </a>
                </div>
            </Container>
        </footer>
    );
}