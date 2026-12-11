import { createClient } from "@/lib/supabase/client";
export const profileService = {
 async getByUserId(userId) { const {data,error}=await createClient().from("profiles").select("*").eq("id",userId).maybeSingle(); if(error) throw error; return data; },
 async update(userId,updates) { const {data,error}=await createClient().from("profiles").update(updates).eq("id",userId).select("*").single(); if(error) throw error; return data; }
};
