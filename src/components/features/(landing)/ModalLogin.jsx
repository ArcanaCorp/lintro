
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

import { authService } from "@/services/auth.service";

export default function ModalLogin({ toggle }) {
    const router = useRouter();

    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const isRegister = mode === "register";

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);

        try {
            let data;

            if (isRegister) {
                data = await authService.signUp(email, password);

                // Si Supabase requiere confirmar el correo
                if (!data.session) {
                    setMessage(
                        "Cuenta creada. Revisa tu correo para confirmar tu registro."
                    );
                    return;
                }
            } else {
                data = await authService.signIn(email, password);
            }

            toggle?.();
            router.push("/dashboard");
            router.refresh();

        } catch (error) {
            setError(error.message || "No se pudo autenticar.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setError("");
        setLoading(true);

        try {
            await authService.signInWithGoogle();
        } catch (error) {
            setError(error.message || "Error al conectar con Google.");
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed w-full h-full grid-center bg-overflow"
            style={{ top: "0", left: "0", zIndex: 1000 }}
        >
            <div
                className="w bg-white border rounded-lg p-lg"
                style={{ "--w": "30%" }}
            >
                <div className="w-full flex items-center justify-between border-bottom">
                    <h4>
                        {isRegister ? "Crea tu cuenta" : "Inicia sesión"}
                    </h4>

                    <button
                        type="button"
                        className="btn--icon btn--ghost"
                        onClick={toggle}
                        aria-label="Cerrar"
                    >
                        <X strokeWidth={1.5} />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="w-full py-md flex flex-column gap-lg"
                >
                    <div className="input-field">
                        <label className="input-label">
                            Correo electrónico
                        </label>

                        <input
                            className="input"
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="input-field">
                        <label className="input-label">
                            Contraseña
                        </label>

                        <input
                            className="input"
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete={
                                isRegister
                                    ? "new-password"
                                    : "current-password"
                            }
                            minLength={6}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-error" role="alert">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p role="status">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="btn btn--full btn--primary"
                        disabled={loading}
                    >
                        {loading
                            ? "Procesando..."
                            : isRegister
                                ? "Crear cuenta"
                                : "Iniciar sesión"}
                    </button>
                </form>

                <div className="w-full bg-border h my-lg"
                    style={{ "--h": "1px" }}
                />

                <button
                    type="button"
                    className="btn btn--ghost btn--full"
                    onClick={handleGoogle}
                    disabled={loading}
                >
                    Continuar con Google
                </button>

                <p className="text-center mt-lg">
                    {isRegister
                        ? "¿Ya tienes una cuenta?"
                        : "¿Todavía no tienes una cuenta?"}

                    {" "}

                    <button
                        type="button"
                        className="text-primary"
                        onClick={() => {
                            setMode(isRegister ? "login" : "register");
                            setError("");
                            setMessage("");
                        }}
                    >
                        {isRegister ? "Inicia sesión" : "Regístrate"}
                    </button>
                </p>
            </div>
        </div>
    );
}