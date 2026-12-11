"use client";

import { getSteps } from "@/components/app/Onboarding/helpers/onboarding.helper";
import { useState } from "react";

export const useOnboarding = () => {

    const [currentStep, setCurrentStep] = useState(0);

    const [formData, setFormData] = useState({
        pageType: "landing",
        brandName: "",
        slug: "",
        description: "",
        logoUrl: "",
        coverUrl: "",
        whatsapp: "",
        email: "",
        instagram: "",
        website: "",
        primaryColor: "#06f988",
        title: "",
        subtitle: "",
        buttonText: "Contáctanos",
        buttonUrl: "",
    });

    const steps = getSteps(formData.pageType)

    const onChoosePage = (value) => setFormData(prev => ({...prev, pageType: value}))

    const updateField = (e) => {
        const { name, value } = e.target;

        if (name === "slug") {
            const slug = value
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9-]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "");

            setFormData((prev) => ({...prev, slug: slug}))
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const nextStep = () => {
        setCurrentStep((previous) =>
            Math.min(previous + 1, steps.length - 1)
        );
    };

    const previousStep = () => {
        setCurrentStep((previous) =>
            Math.max(previous - 1, 0)
        );
    };

    return {
        currentStep,
        formData,
        onChoosePage,
        updateField,
        nextStep,
        previousStep
    }

}