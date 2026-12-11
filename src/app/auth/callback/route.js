import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function getSafeRedirectPath(value) {
    if (
        typeof value !== "string" ||
        !value.startsWith("/") ||
        value.startsWith("//") ||
        value.includes("\\")
    ) {
        return "/dashboard";
    }

    return value;
}

export async function GET(request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const next = getSafeRedirectPath(url.searchParams.get("next"));

    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!error) {
            return NextResponse.redirect(new URL(next, url.origin));
        }
    }

    return NextResponse.redirect(
        new URL("/login?error=auth_callback", url.origin)
    );
}
