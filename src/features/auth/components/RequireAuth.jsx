"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function RequireAuth({ children }) {
    const supabase = await createClient();
    const {
        data: { claims },
        error,
    } = await supabase.auth.getClaims();

    if (error || !claims?.sub) {
        redirect("/login");
    }

    return children;
}
