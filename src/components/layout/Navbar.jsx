import { dashboardLinks } from "@/helpers/dashboard.helper";
import Link from "next/link";
import styles from './navbar.module.css';
import { PanelLeftClose, PanelRightClose, User } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar ({ menu, toggle }) {

    const pathname = usePathname();

    console.log(pathname);

    return (
        <aside className={`${styles.navbar} ${menu && styles.navbarCollapse}`}>
            <div className={`${styles.navbarHead}`}>
                {!menu && (
                    <img src="/logo.svg" alt="Logo Lintro.link" className={`${styles.logo}`} />
                )}
                <button className="btn--icon" onClick={toggle}>{menu ? <PanelRightClose strokeWidth={1.5}/> : <PanelLeftClose strokeWidth={1.5}/>}</button>
            </div>
            <nav className={`${styles.nav}`}>
                <ul className={`${styles.items}`}>
                    {dashboardLinks.map((item, i) => (
                        <li key={i} className={`${styles.item}`}>
                            {item.disabled ? (
                                <span className={`${styles.link} ${styles.linkDisabled}`} aria-disabled="true" aria-label={item.label}>
                                    <span className={styles.linkIco} aria-hidden="true">
                                        {item.ico}
                                    </span>
                                    {!menu && item.label}
                                    {!menu && (
                                        <span className={`badge badge--neutral badge--sm ${styles.linkBadge}`}>Muy pronto</span>
                                    )}
                                </span>
                            ) : (
                                <Link href={item.url} className={`${styles.link} ${pathname === item.url && styles.linkActive}`} aria-label={item.label}><span className={`${styles.linkIco}`} aria-hidden='true'>{item.ico}</span> {!menu && item.label}</Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>
            <div>
                <button className="btn btn--full btn--outline"><User/> {!menu && 'Perfil'}</button>
            </div>
        </aside>
    )
}