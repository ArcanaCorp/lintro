import { PanelsTopLeft, ShoppingBag, MessageCircle, ChartNoAxesCombined, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import styles from "./Features.module.css";

const features = [
    {
        id: "landing",
        icon: PanelsTopLeft,
        number: "01",
        title: "Tu propia página web",
        description:
            "Crea una página profesional para presentar tu negocio, mostrar tus servicios y compartir todo lo que ofreces.",
        label: "Landing pages"
    },
    {
        id: "catalog",
        icon: ShoppingBag,
        number: "02",
        title: "Tu catálogo digital",
        description:
            "Organiza tus productos con fotografías, precios y descripciones para que tus clientes encuentren fácilmente lo que buscan.",
        label: "Catálogo de productos"
    },
    {
        id: "whatsapp",
        icon: MessageCircle,
        number: "03",
        title: "Conecta con WhatsApp",
        description:
            "Permite que tus clientes consulten y realicen pedidos directamente contigo a través de WhatsApp.",
        label: "Pedidos y consultas"
    },
    {
        id: "analytics",
        icon: ChartNoAxesCombined,
        number: "04",
        title: "Mide tus resultados",
        description:
            "Consulta las visitas de tu página y conoce cómo interactúan tus clientes con tu negocio.",
        label: "Estadísticas"
    }
];

export default function Features() {
    return (
        <section
            id="caracteristicas"
            className={styles.features}
        >
            <Container>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>
                        TODO LO QUE NECESITAS
                    </span>

                    <h2 className={styles.title}>
                        Tu negocio, listo para
                        <span> crecer en internet.</span>
                    </h2>

                    <p className={styles.description}>
                        Todas las herramientas que necesitas para mostrar
                        tus productos, conectar con tus clientes y hacer
                        crecer tu negocio desde un solo lugar.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.id}
                                className={styles.card}
                            >
                                <div className={styles.cardTop}>
                                    <div className={styles.icon}>
                                        <Icon size={25} strokeWidth={1.8} />
                                    </div>

                                    <span className={styles.number}>
                                        {feature.number}
                                    </span>
                                </div>

                                <div className={styles.cardContent}>
                                    <span className={styles.label}>
                                        {feature.label}
                                    </span>

                                    <h3>{feature.title}</h3>

                                    <p>{feature.description}</p>
                                </div>

                                <div className={styles.cardFooter}>
                                    <span>Descubre más</span>
                                    <ArrowUpRight size={18} />
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}