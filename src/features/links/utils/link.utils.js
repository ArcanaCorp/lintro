const PUBLIC_LINK_BASE = "https://lintro.link/";

export const buildPublicLink = (value) => {
    const input = String(value ?? "").trim();

    if (!input) return "";

    // Repair previously generated values with the domain duplicated.
    const repaired = input.replace(
        /^(?:https?:\/\/)?(?:www\.)?lintro\.link\/(?:https?:\/\/)?(?:www\.)?lintro\.link\//i,
        PUBLIC_LINK_BASE
    );

    if (repaired !== input) return repaired;

    // Accept a complete public URL without adding the host a second time.
    if (/^https?:\/\//i.test(input)) {
        try {
            const parsed = new URL(input);
            if (parsed.hostname.toLowerCase().replace(/^www\./, "") === "lintro.link") {
                return PUBLIC_LINK_BASE + parsed.pathname.replace(/^\/+/, "") + parsed.search + parsed.hash;
            }
            return parsed.toString();
        } catch {
            return input;
        }
    }

    // Also accept the host without a protocol.
    if (/^(?:www\.)?lintro\.link(?:\/|$)/i.test(input)) {
        return PUBLIC_LINK_BASE + input.replace(/^(?:www\.)?lintro\.link\/?/i, "");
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
