export const mediaService = {
    async uploadImage(file, folder = "products") {
        if (!(file instanceof File) || !file.type.startsWith("image/")) {
            throw new TypeError("Selecciona un archivo de imagen válido.");
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const response = await fetch("/api/media/upload", {
            method: "POST",
            body: formData,
        });
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "No se pudo subir la imagen.");
        }

        return result;
    },
};
