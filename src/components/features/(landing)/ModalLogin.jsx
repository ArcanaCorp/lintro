"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Modal from "@/components/ui/Modal";
import { authService } from "@/features/auth/services/auth.service";

export default function ModalLogin({ toggle }) {
    const router = useRouter();
    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const isRegister = mode === "register";

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            const data = isRegister
                ? await authService.signUp(email, password)
                : await authService.signIn(email, password);

            if (isRegister && !data.session) {
                setMessage("Cuenta creada. Revisa tu correo para confirmar tu registro.");
                return;
            }

            toggle?.();
            router.replace("/dashboard");
            router.refresh();
        } catch (requestError) {
            setError(requestError.message || "No se pudo autenticar.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setError("");
        setLoading(true);

        try {
            await authService.signInWithGoogle();
        } catch (requestError) {
            setError(requestError.message || "Error al conectar con Google.");
            setLoading(false);
        }
    };

    return (
        <Modal
            isOpen
            onClose={toggle}
            title={isRegister ? "Crea tu cuenta" : "Inicia sesión"}
            description="Accede a tu espacio y administra tus enlaces desde un solo lugar."
            size="sm"
        >
            <form onSubmit={handleSubmit} className="auth-form">
                <div className="input-field">
                    <label className="input-label" htmlFor="auth-email">Correo electrónico</label>
                    <input
                        id="auth-email"
                        className="input"
                        type="email"
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="input-field">
                    <label className="input-label" htmlFor="auth-password">Contraseña</label>
                    <input
                        id="auth-password"
                        className="input"
                        type="password"
                        placeholder="Tu contraseña"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete={isRegister ? "new-password" : "current-password"}
                        minLength={6}
                        required
                    />
                </div>

                {error && <p className="form-message form-message--error" role="alert">{error}</p>}
                {message && <p className="form-message form-message--success" role="status">{message}</p>}

                <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
                    {loading ? "Procesando..." : isRegister ? "Crear cuenta" : "Iniciar sesión"}
                </button>
            </form>

            <div className="modal__separator"><span>o continúa con</span></div>

            <button
                type="button"
                className="btn btn--outline btn--full"
                onClick={handleGoogle}
                disabled={loading}
            >
                <span className="google-mark" aria-hidden="true">G</span>
                Continuar con Google
            </button>

            <p className="auth-switch">
                {isRegister ? "¿Ya tienes una cuenta?" : "¿Todavía no tienes una cuenta?"}
                {" "}
                <button
                    type="button"
                    className="text-primary font-semibold"
                    onClick={() => {
                        setMode(isRegister ? "login" : "register");
                        setError("");
                        setMessage("");
                    }}
                >
                    {isRegister ? "Inicia sesión" : "Regístrate"}
                </button>
            </p>
        </Modal>
    );
}
