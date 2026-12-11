function convertImageToWebP(file, quality = 0.92) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);

        image.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;

            const context = canvas.getContext("2d");

            if (!context) {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("No se pudo procesar la imagen."));
                return;
            }

            context.drawImage(image, 0, 0);
            URL.revokeObjectURL(objectUrl);

            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        reject(new Error("No se pudo convertir la imagen a WebP."));
                        return;
                    }

                    resolve(
                        new File(
                            [blob],
                            file.name.replace(/\.[^.]+$/, "") + ".webp",
                            { type: "image/webp" }
                        )
                    );
                },
                "image/webp",
                quality
            );
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error("El archivo seleccionado no es una imagen válida."));
        };

        image.src = objectUrl;
    });
}

export const mediaService = {
    async uploadImage(file, folder = "products") {
        if (!(file instanceof File) || !file.type.startsWith("image/")) {
            throw new TypeError("Selecciona un archivo de imagen válido.");
        }

        const webpFile = await convertImageToWebP(file);
        const formData = new FormData();

        formData.append("file", webpFile);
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
