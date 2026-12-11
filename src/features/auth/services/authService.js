import { createClient } from "@/lib/supabase/client";
export const authService = {
  async getSession() { const {data,error}=await createClient().auth.getSession(); if(error) throw error; return data.session; },
  async getUser() { const {data,error}=await createClient().auth.getUser(); if(error) throw error; return data.user; },
  onAuthStateChange(callback) { return createClient().auth.onAuthStateChange(callback); },
  async signIn({email,password}) { const {data,error}=await createClient().auth.signInWithPassword({email,password}); if(error) throw error; return data; },
  async signUp({email,password}) { const {data,error}=await createClient().auth.signUp({email,password}); if(error) throw error; return data; },
  async signInWithGoogle() { const redirectTo=window.location.origin+"/auth/callback"; const {data,error}=await createClient().auth.signInWithOAuth({provider:"google",options:{redirectTo}}); if(error) throw error; return data; },
  async signOut() { const {error}=await createClient().auth.signOut(); if(error) throw error; },
  async requestPasswordReset(email) { const {error}=await createClient().auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+"/login?mode=recovery"}); if(error) throw error; },
  async updatePassword(password) { const {data,error}=await createClient().auth.updateUser({password}); if(error) throw error; return data; }
};
