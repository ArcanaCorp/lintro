import { IconArrowRight } from '@tabler/icons-react';
import styles from './Header.module.css';

export default function HeaderApp () {
    return (
        <header className={styles.topbar}>
            <div className={styles.breadcrumb}>
                <span>Panel</span>
                <IconArrowRight size={15} />
                <strong>Crear mi página</strong>
            </div>
        
            <div className={styles.topbarRight}>
                <span className={styles.statusBadge}>
                    <span />
                    Configuración inicial
                </span>
            </div>
        </header>
    )
}