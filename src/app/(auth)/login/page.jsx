import {Suspense} from "react";
import LoginView from "@/features/auth/views/LoginView";
export default function LoginPage(){return <Suspense fallback={<main aria-busy="true"/>}><LoginView/></Suspense>;}
