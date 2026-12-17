'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import styles from './header.module.css';

export default function Header ({ toggle }) {

    const { isAuthenticated } = useAuth();

    return (
        <header className="w-full bg-page h" style={{"--h": "60px"}}>
            <div className="w h-full m-auto flex items-center justify-between gap-md" style={{"--w": "90%"}}>
                <Link href="/">
                    <img src="/logo.svg" className={`${styles.logo}`} alt="Lintro.link" />
                </Link>
                <nav>
                    <ul className="flex gap-md">
                        <li><Link href="/" className='btn'>Herramientas</Link></li>
                        <li><Link href="/" className='btn'>¿Cómo funciona?</Link></li>
                        <li><Link href="/" className='btn'>Acerca de</Link></li>
                    </ul>
                </nav>
                {isAuthenticated ? (
                    <Link href={'/dashboard'} className='btn btn--primary'>Ir a mi panel</Link>
                ) : (
                    <button className='btn btn--primary' onClick={toggle}>Crea mi enlace gratuito</button>
                )}
            </div>
        </header>
    )
}