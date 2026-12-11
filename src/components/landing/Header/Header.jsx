import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./Header.module.css";
import { ArrowRight } from "lucide-react";

export default function Header() {
    return (
        <header className={styles.header}>
            <Container>
                <div className={styles.content}>
                    <Link href="/" className={styles.logo}>
                        <Image src="/logo.svg" alt="Lintro" width={120} height={36} priority className={styles.logoImage}/>
                    </Link>

                    <nav className={styles.navigation}>
                        <Link href="#caracteristicas">Características</Link>
                        <Link href="#como-funciona">Cómo funciona</Link>
                        <Link href="#plantillas">Plantillas</Link>
                        <Link href="#planes">Planes</Link>
                    </nav>

                    <div className={styles.actions}>
                        <Button href="/login" rightIcon={<ArrowRight size={18} />}>
                            Crear mi página
                        </Button>
                    </div>
                </div>
            </Container>
        </header>
    );
}