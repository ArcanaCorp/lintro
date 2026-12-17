'use client';
import { useAuth } from '@/context/AuthContext';
import styles from './header.module.css'
import Link from 'next/link';

export default function Header ({ toggle }) {

    const { isAuthenticated } = useAuth();

    return (
        <header className="w-full bg-page h" style={{"--h": "60px"}}>
            <div className="w h-full m-auto flex items-center justify-between gap-md" style={{"--w": "90%"}}>
                <a href="/">
                    <img src="/logo.svg" className={`${styles.logo}`} alt="Lintro.link" />
                </a>
                <nav>
                    <ul className="flex gap-md">
                        <li><a href="/" className='btn'>Herramientas</a></li>
                        <li><a href="/" className='btn'>¿Cómo funciona?</a></li>
                        <li><a href="/" className='btn'>Acerca de</a></li>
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