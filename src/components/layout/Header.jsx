"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import styles from "./header.module.css";

export default function Header({ toggle }) {
    const { isAuthenticated } = useAuth();

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.brand} aria-label="Lintro, inicio">
                    <Image src="/logo.svg" width={132} height={40} priority className={styles.logo} alt="Lintro.link" />
                </Link>
                <nav className={styles.nav} aria-label="Navegación principal">
                    <Link href="/#hero" className={styles.navLink}>Herramientas</Link>
                    <Link href="/#steps" className={styles.navLink}>¿Cómo funciona?</Link>
                    <Link href="/#features" className={styles.navLink}>Características</Link>
                </nav>
                {isAuthenticated ? (
                    <Link href="/dashboard" className={'btn btn--primary btn--sm'}>Ir a mi panel <ArrowRight size={16} /></Link>
                ) : (
                    <button type="button" className={'btn btn--primary btn--sm'} onClick={toggle}>
                        Crea mi enlace gratis <ArrowRight size={16} />
                    </button>
                )}
            </div>
        </header>
    );
}
