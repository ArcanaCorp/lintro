"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function AuthCallbackPage() {
    const router = useRouter();
    const { loading, isAuthenticated } = useAuth();

    useEffect(() => {
        if (loading) return;

        router.replace(
            isAuthenticated ? "/dashboard" : "/login"
        );
    }, [loading, isAuthenticated, router]);

    return <p>Verificando tu sesión...</p>;
}