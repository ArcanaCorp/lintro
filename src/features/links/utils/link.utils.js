const PUBLIC_LINK_BASE = "https://lintro.link/";

export const buildPublicLink = (value) => {
    const input = String(value ?? "").trim();

    if (!input) return "";

    // Si ya recibimos una URL completa, no volvemos a anteponer el dominio.
    if (/^https?:\/\//i.test(input)) {
        try {
            const parsed = new URL(input);

            // Repara enlaces antiguos que quedaron con el dominio duplicado.
            const duplicatedPrefix = /^(?:https?:\/\/)?(?:www\.)?lintro\.link\/(?:https?:\/\/)?(?:www\.)?lintro\.link\//i;
            const repaired = input.replace(duplicatedPrefix, PUBLIC_LINK_BASE);

            if (repaired !== input) return repaired;
            return parsed.toString().replace(/\/$/, parsed.pathname === "/" ? "/" : "");
        } catch {
            return input;
        }
    }

    return PUBLIC_LINK_BASE + input.replace(/^\/+/, "");
};

export const normalizeWhatsAppPhone = (value, countryCode = "51") => {
    const digits = String(value ?? "").replace(/\D/g, "");
    if (!digits) return "";
    return digits.startsWith(countryCode) ? digits : countryCode + digits;
};

export const copyToClipboard = async (value) => {
    const publicLink = buildPublicLink(value);

    if (!publicLink) return false;

    try {
        await navigator.clipboard.writeText(publicLink);
        return true;
    } catch (error) {
        console.error("Error al copiar al portapapeles:", error);
        return false;
    }
};
