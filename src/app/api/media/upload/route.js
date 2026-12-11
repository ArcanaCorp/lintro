import { NextResponse } from "next/server";
import sharp from "sharp";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const BUCKET = "lintro-media";
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_FOLDERS = new Set(["avatar", "products"]);
const ALLOWED_INPUT_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
]);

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

        if (!ALLOWED_INPUT_TYPES.has(file.type)) {
            return NextResponse.json(
                { error: "Solo se permiten imágenes JPG, PNG o WebP." },
                { status: 415 }
            );
        }

        if (file.size === 0 || file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: "La imagen debe pesar menos de 10 MB." },
                { status: 413 }
            );
        }

        const inputBuffer = Buffer.from(await file.arrayBuffer());
        const outputBuffer = await sharp(inputBuffer, {
            limitInputPixels: 40000000,
            failOn: "error",
        })
            .rotate()
            .webp({
                quality: 92,
                effort: 5,
                smartSubsample: true,
            })
            .toBuffer();

        const filename = `${crypto.randomUUID()}_${Date.now()}.webp`;
        const path = `${user.id}/${folder}/${filename}`;
        const { error: uploadError } = await supabase.storage
            .from(BUCKET)
            .upload(path, outputBuffer, {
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
            size: outputBuffer.length,
        });
    } catch (error) {
        console.error("Media upload error:", error);

        return NextResponse.json(
            { error: "No se pudo procesar o guardar la imagen." },
            { status: 500 }
        );
    }
}
