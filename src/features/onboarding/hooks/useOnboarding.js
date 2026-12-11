"use client";

import { useState } from "react";
import { getSteps } from "../utils/onboardingUtils";

const INITIAL_FORM = {
    pageType: "landing",
    brandName: "",
    slug: "",
    description: "",
    logoFile: null,
    whatsapp: "",
    email: "",
    instagram: "",
    website: "",
    primaryColor: "#06f988",
    title: "",
    subtitle: "",
    buttonText: "Contáctanos",
    buttonUrl: "",
};

export function useOnboarding() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState(INITIAL_FORM);
    const steps = getSteps(formData.pageType);

    function onChoosePage(value) {
        setFormData((previous) => ({
            ...previous,
            pageType: value,
        }));
    }

    function updateField(event) {
        const { name, value, files } = event.target;
        let nextValue = value;

        if (name === "logoFile") {
            nextValue = files?.[0] ?? null;
        }

        if (name === "slug") {
            nextValue = value
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9-]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "");
        }

        setFormData((previous) => ({
            ...previous,
            [name]: nextValue,
        }));
    }

    function nextStep() {
        setCurrentStep((value) => Math.min(value + 1, steps.length - 1));
    }

    function previousStep() {
        setCurrentStep((value) => Math.max(value - 1, 0));
    }

    return {
        currentStep,
        formData,
        steps,
        onChoosePage,
        updateField,
        nextStep,
        previousStep,
    };
}
