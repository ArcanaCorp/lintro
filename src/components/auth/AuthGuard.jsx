"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AuthGuard({ children }) {
    const router = useRouter();
    const { isAuthenticated, authLoading } = useAuth();

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.replace("/");
        }
    }, [authLoading, isAuthenticated, router]);

    if (authLoading) {
        return (
            <div className="w-full h grid-center" style={{ "--h": "350px" }}>
                <p className="text-sm text-muted">
                    Verificando tu sesión...
                </p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="w-full h grid-center" style={{ "--h": "350px" }}>
                <p className="text-sm text-muted">
                    Redirigiendo...
                </p>
            </div>
        );
    }

    return children;
}