"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button/Button";
import SkeletonApp from "@/components/ui/Skeleton/Skeleton";
import {
    IconArrowLeft,
    IconArrowRight,
    IconCheck,
    IconExternalLink,
    IconSparkles,
} from "@tabler/icons-react";
import { onboardingService } from "../services/onboardingService";
import { useOnboarding } from "../hooks/useOnboarding";
import { useProducts } from "../hooks/useProducts";
import Steps from "./Steps";
import styles from "./Onboarding.module.css";

export default function Onboarding() {
    const router = useRouter();
    const { user, profile, profileLoading } = useAuth();
    const {
        currentStep,
        formData,
        steps,
        onChoosePage,
        updateField,
        nextStep,
        previousStep,
    } = useOnboarding();
    const productProps = useProducts();
    const [saving, setSaving] = useState(false);

    async function submit(event) {
        event.preventDefault();

        if (!formData.brandName.trim() || !formData.slug.trim()) {
            toast.error("Completa el nombre de tu marca y el enlace personalizado.");
            return;
        }

        if (
            formData.pageType === "ecommerce" &&
            productProps.products.length > productProps.productLimit
        ) {
            toast.error("Has superado el límite de productos de tu plan.");
            return;
        }

        setSaving(true);

        try {
            const page = await onboardingService.createPage({
                userId: user?.id,
                formData,
                products: productProps.products,
            });

            toast.success("Tu página se creó correctamente.");
            router.push("/dashboard");
            router.refresh();
        } catch (error) {
            console.error("Error creating page:", error);
            toast.error(
                error.message?.includes("duplicate key")
                    ? "Ese enlace ya está en uso o ya tienes una página creada."
                    : error.message || "No se pudo crear tu página."
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            <div className={styles.welcome}>
                {profileLoading ? (
                    <SkeletonApp />
                ) : (
                    <span className={styles.eyebrow}>
                        <IconSparkles size={16} />
                        BIENVENIDO {profile?.full_name}
                    </span>
                )}
                <h1>Vamos a crear tu página.</h1>
                <p>
                    Completa estos pasos y empieza a compartir tu negocio con el mundo.
                </p>
            </div>

            <div className={styles.onboardingLayout}>
                <aside className={styles.stepsSidebar}>
                    <div className={styles.stepsHeading}>
                        <strong>Configuración</strong>
                        <span>
                            Paso {currentStep + 1} de {steps.length}
                        </span>
                    </div>

                    <div className={styles.progressTrack}>
                        <span
                            style={{
                                width: `${((currentStep + 1) / steps.length) * 100}%`,
                            }}
                        />
                    </div>

                    <div className={styles.stepsList}>
                        {steps.map((step, index) => (
                            <div
                                key={step.label}
                                className={`${styles.stepItem} ${currentStep === index ? styles.stepActive : ""} ${currentStep > index ? styles.stepCompleted : ""}`}
                            >
                                <p className={styles.stepNumber}>
                                    {currentStep > index
                                        ? <IconCheck size={16} />
                                        : index + 1}
                                </p>
                                <div>
                                    <strong>{step.label}</strong>
                                    <span>
                                        {currentStep > index
                                            ? "Completado"
                                            : currentStep === index
                                                ? "En progreso"
                                                : "Pendiente"}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                <section className={styles.formCard}>
                    <div className={styles.formHeading}>
                        <span className={styles.stepCounter}>
                            PASO {currentStep + 1}
                        </span>
                        <h2>{steps[currentStep].title}</h2>
                        <p>{steps[currentStep].description}</p>
                    </div>

                    <form onSubmit={submit}>
                        <div className={styles.stepContent}>
                            <Steps
                                step={currentStep}
                                formData={formData}
                                pageType={formData.pageType}
                                onChoosePage={onChoosePage}
                                onChangeInput={updateField}
                                productProps={productProps}
                            />
                        </div>

                        <div className={styles.formFooter}>
                            {currentStep > 0 ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="lg"
                                    leftIcon={<IconArrowLeft size={18} />}
                                    onClick={previousStep}
                                    disabled={saving}
                                >
                                    Anterior
                                </Button>
                            ) : (
                                <span />
                            )}

                            {currentStep < steps.length - 1 ? (
                                <Button
                                    type="button"
                                    variant="primary"
                                    size="lg"
                                    rightIcon={<IconArrowRight size={18} />}
                                    onClick={nextStep}
                                >
                                    Continuar
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    rightIcon={<IconExternalLink size={18} />}
                                    loading={saving}
                                    loadingText="Creando página..."
                                >
                                    Crear mi página
                                </Button>
                            )}
                        </div>
                    </form>
                </section>
            </div>

            <div className={styles.bottomNote}>
                <IconCheck size={17} />
                Tu página se guardará como borrador. Podrás publicarla después.
            </div>
        </>
    );
}
