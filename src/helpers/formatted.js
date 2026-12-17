export function formatDate(date) {
    return new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    })
        .format(new Date(date))
        .replace(".", "")
        .replace(/^./, (char) => char.toUpperCase());
}