"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import styles from "./header.module.css";

export default function Header({ toggle }) {
    const { isAuthenticated } = useAuth();

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" aria-label="Lintro, inicio">
                    <img src="/logo.svg" className={styles.logo} alt="Lintro.link" />
                </Link>

                <nav className={styles.nav} aria-label="Navegación principal">
                    <ul>
                        <li><Link href="/#hero" className="btn">Herramientas</Link></li>
                        <li><Link href="/#steps" className="btn">¿Cómo funciona?</Link></li>
                        <li><Link href="/#features" className="btn">Acerca de</Link></li>
                    </ul>
                </nav>

                {isAuthenticated ? (
                    <Link href="/dashboard" className="btn btn--primary">Ir a mi panel</Link>
                ) : (
                    <button type="button" className={`btn btn--primary ${styles.cta}`} onClick={toggle}>
                        Crea mi enlace gratuito
                    </button>
                )}
            </div>
        </header>
    );
}
