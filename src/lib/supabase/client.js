import { createClient as createBrowserSupabaseClient } from "@supabase/ssr";
let client;
export function createClient(){ if(!client){ const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_KEY; if(!url||!key) throw new Error("Faltan las variables públicas de Supabase."); client=createBrowserSupabaseClient(url,key); } return client; }
