import { NextResponse } from "next/server";
import { resolvePublicSmartLink } from "@/features/smart-links/services/smart-link.server";
import { db } from "@/libs/supabase";

export async function GET(request, { params }) {
    try {
        const { slug } = await params;

        // 1. Validar formato del slug
        if (!/^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/.test(slug)) {
            return new Response("Link no encontrado", {
                status: 404,
            });
        }

        // Smart Links use a separate server-side resolver.
        const smartUrl = await resolvePublicSmartLink(slug, request);
        if (smartUrl) {
            return NextResponse.redirect(smartUrl, { status: 307, headers: { "Cache-Control": "no-store" } });
        }

        // 2. Buscar link mediante RPC pública
        const { data: link, error } = await db
            .rpc("get_public_link_by_slug", {
                p_slug: slug,
            })
            .maybeSingle();

        if (error) {
            console.error("[LINK_LOOKUP]", error);

            return new Response("Error interno", {
                status: 500,
            });
        }

        if (!link) {
            return new Response("Link no encontrado", {
                status: 404,
            });
        }

        // 3. Preparar teléfono de WhatsApp
        const rawPhone = String(link.phone_number || "")
            .replace(/\D/g, "");

        if (!rawPhone) {
            return new Response("Número no válido", {
                status: 400,
            });
        }

        // Agregar código de país de Perú si no está incluido
        const phone = rawPhone.startsWith("51")
            ? rawPhone
            : `51${rawPhone}`;

        // 4. Construir URL de WhatsApp
        const whatsappUrl = new URL(`https://wa.me/${phone}`);

        if (link.message) {
            whatsappUrl.searchParams.set("text", link.message);
        }

        // 5. Registrar analítica mediante RPC
        const { error: eventError } = await db
            .rpc("register_public_link_events", {
                p_link_id: link.id,
                p_referrer: request.headers.get("referer"),
                p_user_agent: request.headers.get("user-agent"),
            });

        if (eventError) {
            // La analítica nunca debe impedir la redirección
            console.error("[LINK_ANALYTICS]", eventError);
        }

        // 6. Redireccionar a WhatsApp
        return NextResponse.redirect(whatsappUrl, {
            status: 307,
            headers: {
                "Cache-Control": "no-store",
            },
        });

    } catch (error) {
        console.error("[LINK_REDIRECT]", error);

        return new Response("Error interno", {
            status: 500,
        });
    }
}