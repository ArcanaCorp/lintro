export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://lintro.link").replace(/\/+$/, "");

export const SITE_NAME = "Lintro";

export const SITE_TITLE = "Lintro | Tu marca en un link";

export const SITE_DESCRIPTION = "Crea una página web para tu negocio con Lintro. Comparte tus productos, enlaces y contacto por WhatsApp desde un solo link.";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og_image.png`;

export function getPublicUrl(slug) {
    return `${SITE_URL}/${encodeURIComponent(slug)}`;
}

export function cleanDescription(value, fallback = SITE_DESCRIPTION) {
    if (typeof value !== "string" || !value.trim()) {
        return fallback;
    }

    return value
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160);
}

export function serializeJsonLd(data) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
};

export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "es",
    publisher: {
        "@id": `${SITE_URL}/#organization`,
    },
};

export function createBrandSchema({ slug, name, description, image }) {
    const url = getPublicUrl(slug);

    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "es",
        ...(image ? { image } : {}),
        isPartOf: {
            "@id": `${SITE_URL}/#website`,
        },
    };
}