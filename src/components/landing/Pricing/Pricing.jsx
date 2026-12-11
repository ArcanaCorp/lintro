import { ArrowRight, Check, Sparkles, Zap } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./Pricing.module.css";

const freeFeatures = [
    "Crea tu landing o catálogo digital",
    "Enlace personalizado para tu marca",
    "Hasta 15 productos en tu catálogo",
    "Pedidos y consultas por WhatsApp",
    "Estadísticas de visitas e interacciones"
];

export default function Pricing() {
    return (
        <section id="planes" className={styles.pricing}>
            <Container>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>PLANES PARA TU NEGOCIO</span>

                    <h2 className={styles.title}>
                        Empieza gratis.
                        <span> Crece con Lintro.</span>
                    </h2>

                    <p className={styles.description}>
                        Crea tu espacio digital y lleva tu negocio a internet.
                        Comienza sin pagar y descubre nuevas posibilidades a medida
                        que creces.
                    </p>
                </div>

                <div className={styles.plans}>
                    <article className={styles.planCard}>
                        <div className={styles.planHeader}>
                            <div className={styles.planIcon}>
                                <Zap size={22} />
                            </div>

                            <span className={styles.planLabel}>PARA COMENZAR</span>

                            <h3>Gratis</h3>

                            <p>
                                Todo lo esencial para tener tu negocio en internet.
                            </p>

                            <div className={styles.price}>
                                <strong>S/ 0</strong>
                                <span>para siempre</span>
                            </div>

                            <Button
                                href="/login?mode=signup"
                                block
                                size="lg"
                                variant="outline"
                                rightIcon={<ArrowRight size={17} />}
                            >
                                Crear mi página gratis
                            </Button>
                        </div>

                        <div className={styles.divider} />

                        <div className={styles.features}>
                            <span className={styles.featuresTitle}>
                                Incluye:
                            </span>

                            <ul>
                                {freeFeatures.map((feature) => (
                                    <li key={feature}>
                                        <span className={styles.checkIcon}>
                                            <Check size={14} />
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>

                    <article className={`${styles.planCard} ${styles.proCard}`}>
                        <div className={styles.proBadge}>
                            <Sparkles size={14} />
                            PRÓXIMAMENTE
                        </div>

                        <div className={styles.planHeader}>
                            <div className={`${styles.planIcon} ${styles.proIcon}`}>
                                <Sparkles size={22} />
                            </div>

                            <span className={styles.planLabel}>PARA SEGUIR CRECIENDO</span>

                            <h3>Pro</h3>

                            <p>
                                Más posibilidades para llevar tu presencia digital
                                al siguiente nivel.
                            </p>

                            <div className={styles.price}>
                                <strong>Próximamente</strong>
                            </div>

                            <Button
                                block
                                size="lg"
                                disabled
                                rightIcon={<Sparkles size={17} />}
                            >
                                Muy pronto
                            </Button>
                        </div>

                        <div className={styles.divider} />

                        <div className={styles.proMessage}>
                            <div className={styles.proMessageIcon}>
                                <Sparkles size={20} />
                            </div>

                            <strong>Estamos preparando algo especial.</strong>

                            <p>
                                Nuevas herramientas y más posibilidades para
                                acompañar el crecimiento de tu negocio.
                            </p>
                        </div>
                    </article>
                </div>

                <p className={styles.note}>
                    Puedes comenzar gratis y crear tu página cuando quieras.
                    Sin complicaciones.
                </p>
            </Container>
        </section>
    );
}