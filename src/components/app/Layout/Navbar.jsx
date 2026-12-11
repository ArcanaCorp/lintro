import { IconChartBar, IconLayoutDashboard, IconPackage, IconSettings, IconWorld } from "@tabler/icons-react";
import styles from './Navbar.module.css'
import Image from "next/image";
import Button from "@/components/ui/Button/Button";

export default function Navbar () {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.sidebarLogo}>
                <Image src="/logo.svg" alt="Lintro" width={112} height={36} priority/>
            </div>

            <div className={styles.sidebarNav}>
                <span className={styles.navLabel}>MENÚ PRINCIPAL</span>

                <div className={`${styles.navItem} ${styles.navActive}`}>
                    <IconLayoutDashboard size={20} />
                    <span>Inicio</span>
                </div>

                <div className={styles.navItem}>
                    <IconWorld size={20} />
                    <span>Mi página</span>
                </div>

                <div className={styles.navItem}>
                    <IconPackage size={20} />
                    <span>Productos</span>
                </div>

                <div className={styles.navItem}>
                    <IconChartBar size={20} />
                    <span>Estadísticas</span>
                </div>

                <span className={styles.navLabel}>PREFERENCIAS</span>

                <div className={styles.navItem}>
                    <IconSettings size={20} />
                    <span>Configuración</span>
                </div>
            </div>

            <div className={styles.sidebarBottom}>
                <div className={styles.planCard}>
                    <div className={styles.planCardHeader}>
                        <span>Tu plan actual</span>
                        <span className={styles.planBadge}>FREE</span>
                    </div>

                    <strong>Plan gratuito</strong>
                    <p>Comienza a construir tu presencia online.</p>
                    <Button size="xs">Actualizar plan</Button>
                </div>

                <div className={styles.userProfile}>
                    <div className={styles.userAvatar}>L</div>
                    <div>
                        <strong>Mi cuenta</strong>
                        <span>Plan gratuito</span>
                    </div>
                </div>
            </div>
        </aside>
    )
}