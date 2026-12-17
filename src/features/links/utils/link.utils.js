export const buildPublicLink = (slug) => \`https://lintro.link/\${slug}\`;

export const normalizeWhatsAppPhone = (value, countryCode = "51") => {
    const digits = String(value ?? "").replace(/\D/g, "");
    if (!digits) return "";
    return digits.startsWith(countryCode) ? digits : \`\${countryCode}\${digits}\`;
};

export const copyToClipboard = async (slug) => {
    try {
        await navigator.clipboard.writeText(buildPublicLink(slug));
        return true;
    } catch (error) {
        console.error("Error al copiar al portapapeles:", error);
        return false;
    }
};
