import { Suspense } from "react";
import RequireAuth from "@/features/auth/components/RequireAuth";
import Navbar from "@/components/app/Layout/Navbar";
import HeaderApp from "@/components/app/Layout/Header";
import Container from "@/components/ui/Container/Container";
import styles from "@/components/app/Layout/Dashboard.module.css";

function DashboardFallback() {
    return (
        <div className={styles.appLayout} aria-busy="true" aria-live="polite">
            <div className={styles.mainContent}>
                <Container>
                    <div className={styles.content}>
                        <p role="status">Cargando tu espacio de trabajo…</p>
                    </div>
                </Container>
            </div>
        </div>
    );
}

function DashboardShell({ children }) {
    return (
        <div className={styles.appLayout}>
            <Navbar />
            <main className={styles.mainContent}>
                <HeaderApp />
                <Container>
                    <div className={styles.content}>{children}</div>
                </Container>
            </main>
        </div>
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
