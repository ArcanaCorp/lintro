import { LayoutTemplate, Palette, Share2, ArrowRight, Check } from "lucide-react";

import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import styles from "./HowItWorks.module.css";

const steps = [
    {
        number: "01",
        icon: LayoutTemplate,
        title: "Elige tu tipo de página",
        description:
            "Selecciona cómo quieres presentar tu negocio. Puedes crear una landing page o un catálogo digital de productos.",
        details: [
            "Landing page",
            "Catálogo de productos"
        ]
    },
    {
        number: "02",
        icon: Palette,
        title: "Personaliza tu espacio",
        description:
            "Agrega el nombre de tu marca, imágenes, información y los productos o servicios que quieres mostrar.",
        details: [
            "Tu identidad visual",
            "Tu contenido y productos"
        ]
    },
    {
        number: "03",
        icon: Share2,
        title: "Publica y comparte",
        description:
            "Publica tu página y obtén un enlace personalizado para compartirlo en tus redes sociales y con tus clientes.",
        details: [
            "Tu propio enlace",
            "Estadísticas de visitas"
        ]
    }
];

export default function HowItWorks() {
    return (
        <section
            id="como-funciona"
            className={styles.howItWorks}
        >
            <Container>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>
                        ASÍ DE FÁCIL ES COMENZAR
                    </span>

                    <h2 className={styles.title}>
                        Tu página online en
                        <span> tres simples pasos.</span>
                    </h2>

                    <p className={styles.description}>
                        Olvídate de procesos complicados. Con Lintro puedes
                        crear y publicar tu espacio digital de manera
                        sencilla y rápida.
                    </p>
                </div>

                <div className={styles.steps}>
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className={styles.step}
                            >
                                <div className={styles.stepTop}>
                                    <div className={styles.stepIcon}>
                                        <Icon size={28} strokeWidth={1.8} />
                                    </div>

                                    <span className={styles.stepNumber}>
                                        {step.number}
                                    </span>
                                </div>

                                <div className={styles.stepContent}>
                                    <h3>{step.title}</h3>

                                    <p>{step.description}</p>

                                    <ul>
                                        {step.details.map((detail) => (
                                            <li key={detail}>
                                                <Check size={15} />
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {index !== steps.length - 1 && (
                                    <div className={styles.connector}>
                                        <ArrowRight size={20} />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                <div className={styles.bottom}>
                    <p>
                        Tu negocio merece tener su propio espacio en internet.
                    </p>

                    <Button
                        href="/login?mode=signup"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        Comenzar gratis
                    </Button>
                </div>
            </Container>
        </section>
    );
}