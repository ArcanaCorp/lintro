import styles from './header.module.css'

export default function Header () {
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
                <a href="/" className='btn btn--primary'>Create my free link</a>
            </div>
        </header>
    )
}