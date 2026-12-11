import { ArrowRight, ArrowUpRight, MessageCircle, Globe, ShoppingBag, Link as LinkIcon } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./Templates.module.css";

function LandingPreview() {
    return (
        <div className={`${styles.preview} ${styles.landingPreview}`}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots}>
                    <span />
                    <span />
                    <span />
                </div>
                <div className={styles.browserUrl}>
                    <Globe size={11} />
                    lintro.link/marca
                </div>
            </div>

            <div className={styles.landingContent}>
                <div className={styles.previewNav}>
                    <div className={styles.previewBrand}>
                        <span className={styles.brandMark}>M</span>
                        <strong>marca.</strong>
                    </div>
                    <div className={styles.previewNavLinks}>
                        <span>Inicio</span>
                        <span>Nosotros</span>
                        <span>Contacto</span>
                    </div>
                </div>

                <div className={styles.landingHero}>
                    <div className={styles.landingText}>
                        <span className={styles.previewEyebrow}>
                            CONOCE NUESTRA MARCA
                        </span>
                        <h3>
                            Ideas que
                            <span> conectan.</span>
                        </h3>
                        <p>
                            Creamos experiencias para hacer crecer tu negocio.
                        </p>
                        <div className={styles.previewButton}>
                            Conócenos <ArrowRight size={12} />
                        </div>
                    </div>

                    <div className={styles.landingArtwork}>
                        <div className={styles.artworkCircle} />
                        <div className={styles.artworkCard}>
                            <span>CREATIVIDAD</span>
                            <strong>Tu marca, tu esencia.</strong>
                            <div className={styles.artworkLine} />
                        </div>
                    </div>
                </div>

                <div className={styles.landingFooter}>
                    <span><Globe size={12} /> @tumarca</span>
                    <span><MessageCircle size={12} /> Escríbenos</span>
                </div>
            </div>
        </div>
    );
}

function CatalogPreview() {
    const products = [
        { name: "Producto esencial", price: "S/ 49.90", shape: "productOne" },
        { name: "Producto favorito", price: "S/ 69.90", shape: "productTwo" },
        { name: "Nuevo lanzamiento", price: "S/ 39.90", shape: "productThree" }
    ];

    return (
        <div className={`${styles.preview} ${styles.catalogPreview}`}>
            <div className={styles.browserBar}>
                <div className={styles.browserDots}>
                    <span />
                    <span />
                    <span />
                </div>
                <div className={styles.browserUrl}>
                    <Globe size={11} />
                    lintro.link/tienda
                </div>
            </div>

            <div className={styles.catalogContent}>
                <div className={styles.catalogHeader}>
                    <div className={styles.catalogBrand}>
                        <span className={styles.brandMark}>T</span>
                        <div>
                            <strong>Tu tienda</strong>
                            <span>Productos seleccionados</span>
                        </div>
                    </div>
                    <div className={styles.cartIcon}>
                        <ShoppingBag size={16} />
                    </div>
                </div>

                <div className={styles.catalogIntro}>
                    <span className={styles.previewEyebrow}>NUEVA COLECCIÓN</span>
                    <h3>Encuentra tus favoritos.</h3>
                    <p>Descubre todo lo que tenemos para ti.</p>
                </div>

                <div className={styles.productGrid}>
                    {products.map((product) => (
                        <div className={styles.product} key={product.name}>
                            <div className={`${styles.productImage} ${styles[product.shape]}`}>
                                <div className={styles.productShape} />
                            </div>
                            <strong>{product.name}</strong>
                            <span>{product.price}</span>
                            <div className={styles.productAction}>
                                <MessageCircle size={10} />
                                Consultar
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const templates = [
    {
        id: "landing",
        number: "01",
        type: "LANDING PAGE",
        title: "Una página para contar tu historia.",
        description:
            "Presenta tu marca, comparte tus servicios y conecta con tus clientes desde un solo enlace.",
        tags: ["Presentación", "Servicios", "Redes sociales"],
        component: LandingPreview
    },
    {
        id: "catalog",
        number: "02",
        type: "CATÁLOGO DIGITAL",
        title: "Tus productos, siempre a la vista.",
        description:
            "Muestra tus productos con fotos y precios. Recibe consultas y pedidos directamente por WhatsApp.",
        tags: ["Productos", "Precios", "WhatsApp"],
        component: CatalogPreview
    }
];

export default function Templates() {
    return (
        <section id="plantillas" className={styles.templates}>
            <Container>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>UN ESPACIO PARA TU MARCA</span>
                    <h2 className={styles.title}>
                        Una página que se adapta
                        <span> a lo que necesitas.</span>
                    </h2>
                    <p className={styles.description}>
                        Ya sea que quieras presentar tu negocio o mostrar tus
                        productos, en Lintro tienes una forma sencilla de hacerlo.
                    </p>
                </div>

                <div className={styles.grid}>
                    {templates.map((template) => {
                        const Preview = template.component;

                        return (
                            <article className={styles.card} key={template.id}>
                                <div className={styles.cardVisual}>
                                    <Preview />
                                    <span className={styles.previewNumber}>
                                        {template.number}
                                    </span>
                                </div>

                                <div className={styles.cardContent}>
                                    <div className={styles.cardMeta}>
                                        <span>{template.type}</span>
                                        <ArrowUpRight size={17} />
                                    </div>

                                    <h3>{template.title}</h3>
                                    <p>{template.description}</p>

                                    <div className={styles.tags}>
                                        {template.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottom}>
                    <div className={styles.bottomIcon}>
                        <LinkIcon size={21} />
                    </div>
                    <div className={styles.bottomText}>
                        <strong>Tu marca merece su propio espacio.</strong>
                        <span>Crea tu página y comparte tu enlace con el mundo.</span>
                    </div>
                    <Button
                        href="/login?mode=signup"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        Crear mi página
                    </Button>
                </div>
            </Container>
        </section>
    );
}