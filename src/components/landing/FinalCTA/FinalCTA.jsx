import { ArrowRight, Sparkles, Globe, MessageCircle, ShoppingBag } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./FinalCTA.module.css";

const benefits = [
    {
        icon: Globe,
        label: "Tu propia página"
    },
    {
        icon: ShoppingBag,
        label: "Tu catálogo digital"
    },
    {
        icon: MessageCircle,
        label: "Conexión por WhatsApp"
    }
];

export default function FinalCTA() {
    return (
        <section className={styles.finalCTA}>
            <Container size="large">
                <div className={styles.content}>
                    <div className={styles.glow} />

                    <div className={styles.information}>
                        <span className={styles.eyebrow}>
                            <Sparkles size={15} />
                            ES TU MOMENTO DE CRECER
                        </span>

                        <h2 className={styles.title}>
                            Tu negocio merece
                            <span> estar en internet.</span>
                        </h2>

                        <p className={styles.description}>
                            Crea tu página, muestra lo que haces y comparte
                            tu marca con el mundo. Todo desde un solo lugar.
                        </p>

                        <div className={styles.actions}>
                            <Button
                                href="/login?mode=signup"
                                size="lg"
                                rightIcon={<ArrowRight size={18} />}
                            >
                                Crear mi página gratis
                            </Button>

                            <span className={styles.noPayment}>
                                Empieza gratis. Sin complicaciones.
                            </span>
                        </div>
                    </div>

                    <div className={styles.visual}>
                        <div className={styles.visualCircle} />

                        <div className={styles.floatingCard}>
                            <div className={styles.cardTop}>
                                <div className={styles.cardBrand}>
                                    <span className={styles.brandIcon}>L</span>
                                    <strong>lintro.link</strong>
                                </div>
                                <span className={styles.online}>
                                    <span />
                                    Online
                                </span>
                            </div>

                            <div className={styles.cardProfile}>
                                <div className={styles.profileAvatar}>M</div>
                                <strong>Tu marca</strong>
                                <span>Todo lo que necesitas, en un solo lugar.</span>
                            </div>

                            <div className={styles.cardLinks}>
                                {benefits.map(({ icon: Icon, label }) => (
                                    <div className={styles.cardLink} key={label}>
                                        <span>
                                            <Icon size={15} />
                                        </span>
                                        <strong>{label}</strong>
                                        <ArrowRight size={14} />
                                    </div>
                                ))}
                            </div>

                            <div className={styles.cardFooter}>
                                <Globe size={12} />
                                lintro.link/tumarca
                            </div>
                        </div>

                        <div className={styles.floatingTag}>
                            <Sparkles size={14} />
                            Tu marca, tu espacio.
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}