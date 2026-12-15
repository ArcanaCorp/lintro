import styles from './footer.module.css';

export default function Footer () {
    return (
        <footer>
            <div className={`${styles.rowA}`}>
                <div className='w m-auto py-5xl flex flex-column gap-lg items-center' style={{"--w": "40%"}}>
                    <h2 className='text-center text-4xl text-white'>Haz que tu próxima conexión sea más sencilla.</h2>
                    <p className='text-center text-accent'>Crea tu enlace de WhatsApp gratis. Solo toma unos segundos.</p>
                    <a href="/" className="btn btn--primary">Crea mi enlace gratuito →</a>
                </div>
            </div>
            <div className={`${styles.rowB}`}>
                <div className={`${styles.content} py-3xl`}>
                    <div className='flex items-center justify-between'>
                        <div className='flex flex-column gap-sm items-start'>
                            <img src="/logo.svg" className={`${styles.logo}`} alt="Lintro.link" />
                            <p className='text-sm text-muted'>Herramientas sencillas para conectar, compartir y crecer.</p>
                            <p className='text-sm text-muted'>© 2026 Lintro.link — ARCANA CORP.</p>
                        </div>
                        <ul className='flex items-center gap-sm'>
                            <li><a href="/" className='btn'>Herramientas</a></li>
                            <li><a href="/" className='btn'>Nosotros</a></li>
                            <li><a href="/" className='btn'>Política de Privacidad</a></li>
                            <li><a href="/" className='btn'>Términos del servicio</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}