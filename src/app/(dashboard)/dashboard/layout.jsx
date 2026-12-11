import styles from '@/components/app/Layout/Dashboard.module.css';
import HeaderApp from '@/components/app/Layout/Header';
import Navbar from '@/components/app/Layout/Navbar';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Container from '@/components/ui/Container/Container';

export default function AppLayout ({ children }) {
    return (
        <ProtectedRoute>
            <div className={styles.appLayout}>
                <Navbar/>
                <main className={styles.mainContent}>
                    <HeaderApp/>
                    <Container>
                        <div className={styles.content}>
                            {children}
                        </div>
                    </Container>
                </main>
            </div>
        </ProtectedRoute>
    )
}