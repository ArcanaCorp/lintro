'use client';

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconMail, IconLock, IconBrandGoogleFilled } from "@tabler/icons-react";

import styles from "./LoginPage.module.css";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { authService } from "@/services/auth.service";

export default function LoginPage() {

    const router = useRouter();
    const { isAuthenticated, loading: authLoading } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(event) {
        event.preventDefault();

        setLoading(true);
        setError("");

        const formData = new FormData(event.currentTarget);

        const email = formData.get("email")?.toString().trim();
        const password = formData.get("password")?.toString();

        try {
            await authService.login({ email, password });

            router.replace("/dashboard");
            router.refresh();
        } catch (error) {
            setError(error.message || "No se pudo iniciar sesión.");
        } finally {
            setLoading(false);
        }
    }

    async function handleGoogleLogin() {
        setLoading(true);
        setError("");

        try {
            await authService.loginWithGoogle();
        } catch (error) {
            setError(error.message || "No se pudo conectar con Google.");
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!authLoading && isAuthenticated) {
            router.replace("/dashboard");
        }
    }, [authLoading, isAuthenticated, router]);

    if (authLoading || isAuthenticated) return null;

    return (
        <main className={styles.loginPage}>
            <section className={styles.formPanel}>
                <div className={styles.formContainer}>
                    <Link href="/" className={styles.logo}>
                        <Image src="/logo.svg" alt="Lintro" width={120} height={40} priority/>
                    </Link>

                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>BIENVENIDO A LINTRO</span>
                        <h1>Qué bueno tenerte de vuelta.</h1>
                        <p>Inicia sesión para administrar tu página y seguir haciendo crecer tu negocio.</p>
                    </div>

                    <form className={styles.form} onSubmit={handleLogin}>
                        <Input id="email" name="email" label="Correo electrónico" type="email" placeholder="nombre@correo.com" autoComplete="email" icon={<IconMail size={19} stroke={1.7} />} required/>

                        <div className={styles.field}>
                            <div className={styles.labelRow}>
                                <label htmlFor="password">Contraseña</label>
                                <Link href="/forgot-password">¿Olvidaste tu contraseña?</Link>
                            </div>

                            <Input id="password" name="password" type="password" placeholder="Ingresa tu contraseña" autoComplete="current-password" icon={<IconLock size={19} stroke={1.7} />} required/>
                        </div>

                        <Button type="submit" variant="primary" size="lg" fullWidth rightIcon={<IconArrowRight size={18} />}>Iniciar sesión</Button>
                    </form>

                    <div className={styles.separator}>
                        <span />
                        <p>O continúa con</p>
                        <span />
                    </div>

                    <Button type="button" variant="outline" size="lg" fullWidth leftIcon={<IconBrandGoogleFilled size={19} />} disabled={loading || authLoading} onClick={handleGoogleLogin}>Continuar con Google</Button>

                    <p className={styles.terms}>
                        Al continuar, aceptas nuestros{" "}
                        <Link href="/terminos">Términos y condiciones</Link>
                        {" "}y nuestra{" "}
                        <Link href="/privacidad">Política de privacidad</Link>.
                    </p>
                </div>
            </section>

            <aside className={styles.visualPanel} aria-label="Conoce Lintro">
                <div className={styles.visualGlow} />

                <div className={styles.visualContent}>
                    <div className={styles.visualBadge}>
                        <span />
                        TU NEGOCIO, EN UN SOLO LUGAR
                    </div>

                    <h2>
                        Todo lo que eres.
                        <span> En un solo link.</span>
                    </h2>

                    <p>
                        Tu página, tus productos y tus conexiones.
                        Comparte tu marca con el mundo.
                    </p>

                    <div className={styles.visualArtwork}>
                        <div className={styles.artworkBack} />
                        <Image src={'/login_banner.png'} alt="Vista previa de una página creada con Lintro" width={1200} height={900} priority className={styles.artworkImage} />
                    </div>
                </div>

                <span className={styles.visualFooter}>
                    Tu marca en un link.
                </span>
            </aside>
        </main>
    );
}