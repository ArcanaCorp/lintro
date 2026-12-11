import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "lintro-media";
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_FOLDERS = new Set(["avatar", "products"]);

function isWebP(buffer) {
    return (
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP"
    );
}

export async function POST(request) {
    try {
        const supabase = await createClient();
        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json(
                { error: "Debes iniciar sesión para subir imágenes." },
                { status: 401 }
            );
        }

        const formData = await request.formData();
        const file = formData.get("file");
        const folder = formData.get("folder");

        if (!(file instanceof File) || !ALLOWED_FOLDERS.has(folder)) {
            return NextResponse.json(
                { error: "El archivo o la carpeta no son válidos." },
                { status: 400 }
            );
        }

        if (file.size === 0 || file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: "La imagen debe pesar menos de 10 MB." },
                { status: 413 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        if (!isWebP(buffer)) {
            return NextResponse.json(
                { error: "La imagen debe convertirse a WebP antes de subirla." },
                { status: 415 }
            );
        }

        const filename = `${crypto.randomUUID()}_${Date.now()}.webp`;
        const path = `${user.id}/${folder}/${filename}`;
        const { error: uploadError } = await supabase.storage
            .from(BUCKET)
            .upload(path, buffer, {
                contentType: "image/webp",
                cacheControl: "31536000",
                upsert: false,
            });

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

        return NextResponse.json({
            path,
            publicUrl: data.publicUrl,
        });
    } catch (error) {
        console.error("Media upload error:", error);

        return NextResponse.json(
            { error: "No se pudo guardar la imagen." },
            { status: 500 }
        );
    }
}
