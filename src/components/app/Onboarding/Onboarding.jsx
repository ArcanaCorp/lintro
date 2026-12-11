"use client";

import { useState } from "react";
import { IconPackage, IconArrowLeft, IconArrowRight, IconCheck, IconBuildingStore, IconLink, IconPlus, IconTrash, IconSparkles, IconBrandWhatsapp, IconPalette, IconExternalLink } from "@tabler/icons-react";

import Button from "@/components/ui/Button/Button";
import Input from "@/components/ui/Input/Input";

import styles from "./Onboarding.module.css";
import { useAuth } from "@/hooks/useAuth";
import SkeletonApp from "@/components/ui/Skeleton/Skeleton";
import { getSteps } from "./helpers/onboarding.helper";
import Steps from "./Steps";
import { useOnboarding } from "@/hooks/useOnboarding";
import { useProducts } from "@/hooks/useProducts";

export default function Onboarding() {

    const { profile, profileLoading } = useAuth();
    const { currentStep, formData, updateField, onChoosePage, updateSlug, nextStep, previousStep } = useOnboarding();
    const { products, productForm, addProduct, removeProduct } = useProducts();

    const steps = getSteps(formData.pageType);

    const handleSubmit = (event) => {
        event.preventDefault();

        // Próximo paso: guardar profiles, pages y products en Supabase.
        console.log({
            pageType,
            formData,
            products,
            plan: profile?.plan,
        });
    };

    return (
        <>
            <div className={styles.welcome}>
                {profileLoading ? (
                    <SkeletonApp/>
                ) : (
                    <span className={styles.eyebrow}><IconSparkles size={16} /> BIENVENIDO {profile?.full_name}</span>
                )}
                <h1>Vamos a crear tu página.</h1>
                <p>Completa estos pasos y empieza a compartir tu negocio con el mundo.</p>
            </div>

            <div className={styles.onboardingLayout}>
                <aside className={styles.stepsSidebar}>
                    <div className={styles.stepsHeading}>
                        <strong>Configuración</strong>
                        <span>Paso {currentStep + 1} de {steps.length}</span>
                    </div>

                    <div className={styles.progressTrack}>
                        <span style={{width: `${((currentStep + 1) / steps.length) * 100}%`}}/>
                    </div>

                    <div className={styles.stepsList}>
                        {steps.map((step, index) => (
                            <div key={step.label} className={`${styles.stepItem} ${currentStep === index ? styles.stepActive : ""} ${currentStep > index ? styles.stepCompleted : ""}`}>
                                <p className={styles.stepNumber}>{currentStep > index ? ( <IconCheck size={16} /> ) : ( index + 1)}</p>
                                <div>
                                    <strong>{step.label}</strong>
                                    <span>{currentStep > index ? "Completado" : currentStep === index ? "En progreso" : "Pendiente"}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                <section className={styles.formCard}>
                    <div className={styles.formHeading}>
                        <span className={styles.stepCounter}>PASO {currentStep + 1}</span>
                        <h2>{steps[currentStep].title}</h2>
                        <p>{steps[currentStep].description}</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className={styles.stepContent}>
                            <Steps 
                                step={currentStep} 
                                formData={formData} 
                                pageType={formData.pageType} 
                                onChoosePage={onChoosePage} 
                                onChangeInput={updateField} 
                                updateSlug={updateSlug}
                                addProduct={addProduct}
                                productForm={productForm}
                                removeProduct={removeProduct}
                                products={products} 
                            />
                        </div>

                        <div className={styles.formFooter}>
                            {currentStep > 0 ? (
                                <Button type="button" variant="outline" size="lg" leftIcon={<IconArrowLeft size={18} />} onClick={previousStep}>Anterior</Button>
                            ) : (
                                <span />
                            )}

                            {currentStep < steps.length - 1 ? (
                                <Button type="button" variant="primary" size="lg" rightIcon={<IconArrowRight size={18} />} onClick={nextStep}>Continuar</Button>
                            ) : (
                                <Button type="submit" variant="primary" size="lg" rightIcon={<IconExternalLink size={18} />}>Crear mi página</Button>
                            )}
                        </div>
                    </form>
                </section>
            </div>

            <div className={styles.bottomNote}>
                <IconCheck size={17} />
                Tu progreso se guardará cuando conectemos tu cuenta.
            </div>
        </>
    );
}