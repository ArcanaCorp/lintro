import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <section className={styles.callout}>
                <div className={styles.calloutInner}>
                    <span className={styles.eyebrow}>EMPIEZA A CONECTAR</span>
                    <h2>Haz que tu próxima conexión sea más sencilla.</h2>
                    <p>Crea tu enlace de WhatsApp gratis. Solo toma unos segundos.</p>
                    <Link href="/#hero" className={styles.cta}>
                        Crea mi enlace gratuito <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
            <div className={styles.bottom}>
                <div className={styles.content}>
                    <div className={styles.brandBlock}>
                        <Link href="/" aria-label="Lintro, inicio">
                            <Image src="/logo.svg" width={132} height={40} className={styles.logo} alt="Lintro.link" />
                        </Link>
                        <p>Herramientas sencillas para conectar, compartir y crecer.</p>
                        <small>© 2026 Lintro.link — ARCANA CORP.</small>
                    </div>
                    <nav className={styles.footerNav} aria-label="Navegación del pie de página">
                        <Link href="/#hero">Herramientas</Link>
                        <Link href="/#features">Características</Link>
                        <Link href="/#steps">Cómo funciona</Link>
                        <Link href="/dashboard/billing">Planes</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
