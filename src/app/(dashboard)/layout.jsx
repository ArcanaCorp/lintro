import { Suspense } from "react";
import RequireAuth from "@/features/auth/components/RequireAuth";
import Providers from "@/providers";
import Navbar from "@/components/app/Layout/Navbar";
import HeaderApp from "@/components/app/Layout/Header";
import Container from "@/components/ui/Container/Container";
import styles from "@/components/app/Layout/Dashboard.module.css";

function DashboardFallback() {
    return (
        <main className={styles.mainContent} aria-busy="true" aria-live="polite">
            <Container>
                <div className={styles.content}>
                    <p role="status">Cargando tu espacio de trabajo…</p>
                </div>
            </Container>
        </main>
    );
}

function DashboardShell({ children }) {
    return (
        <Providers>
            <div className={styles.appLayout}>
                <Navbar />
                <main className={styles.mainContent}>
                    <HeaderApp />
                    <Container>
                        <div className={styles.content}>{children}</div>
                    </Container>
                </main>
            </div>
        </Providers>
    );
}

export default function DashboardLayout({ children }) {
    return (
        <Suspense fallback={<DashboardFallback />}>
            <RequireAuth>
                <DashboardShell>{children}</DashboardShell>
            </RequireAuth>
        </Suspense>
    );
}
