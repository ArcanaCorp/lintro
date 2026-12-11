"use client";
import {AuthProvider} from "@/features/auth/providers/AuthProvider";
export default function Providers({children}) { return <AuthProvider>{children}</AuthProvider>; }
