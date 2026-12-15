export const copyToClipboard = async (text) => {
    try {
        const url = `https://lintro.link/${text}`
        await navigator.clipboard.writeText(url);
        return true;
    } catch (error) {
        console.error("Error al copiar al portapapeles:", error);
        return false;
    }
}