"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {IconArrowRight,IconMail,IconLock,IconBrandGoogleFilled} from "@tabler/icons-react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import {authService} from "../services/authService";
import styles from "./LoginView.module.css";
export default function LoginView(){
 const router=useRouter();const params=useSearchParams();const [mode,setMode]=useState(params.get("mode")==="signup"?"signup":"login");const [loading,setLoading]=useState(false);const [error,setError]=useState("");const signup=mode==="signup";
 async function submit(event){event.preventDefault();setLoading(true);setError("");const form=new FormData(event.currentTarget);const email=String(form.get("email")||"").trim();const password=String(form.get("password")||"");try{if(signup){const {session}=await authService.signUp({email,password});if(session)router.replace("/dashboard");else setError("Revisa tu correo para confirmar tu cuenta.");}else{await authService.signIn({email,password});router.replace("/dashboard");}router.refresh();}catch(err){setError(err.message||"No se pudo completar la solicitud.");}finally{setLoading(false);}}
 async function google(){setLoading(true);setError("");try{await authService.signInWithGoogle();}catch(err){setError(err.message||"No se pudo conectar con Google.");setLoading(false);}}
 return <main className={styles.loginPage}><section className={styles.formPanel}><div className={styles.formContainer}>
 <Link href="/" className={styles.logo}><Image src="/logo.svg" alt="Lintro" width={120} height={40} priority/></Link>
 <div className={styles.heading}><span className={styles.eyebrow}>{signup?"COMIENZA CON LINTRO":"BIENVENIDO A LINTRO"}</span><h1>{signup?"Crea tu cuenta.":"Qué bueno tenerte de vuelta."}</h1><p>{signup?"Regístrate y crea la página de tu marca en minutos.":"Inicia sesión para administrar tu página y seguir haciendo crecer tu negocio."}</p></div>
 <form className={styles.form} onSubmit={submit}><Input id="email" name="email" label="Correo electrónico" type="email" placeholder="nombre@correo.com" autoComplete="email" required/><div className={styles.field}><div className={styles.labelRow}><label htmlFor="password">Contraseña</label>{!signup&&<Link href="/forgot-password">¿Olvidaste tu contraseña?</Link>}</div><Input id="password" name="password" type="password" placeholder="Ingresa tu contraseña" autoComplete={signup?"new-password":"current-password"} minLength={8} required/></div>{error&&<p role="alert">{error}</p>}<Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading} rightIcon={<IconArrowRight size={18}/>}>{signup?"Crear cuenta":"Iniciar sesión"}</Button></form>
 <div className={styles.separator}><span/><p>O continúa con</p><span/></div><Button type="button" variant="outline" size="lg" fullWidth disabled={loading} onClick={google} leftIcon={<IconBrandGoogleFilled size={19}/>}>Continuar con Google</Button>
 <p className={styles.terms}>{signup?"¿Ya tienes una cuenta?":"¿Todavía no tienes una cuenta?"} <button type="button" onClick={()=>{setMode(signup?"login":"signup");setError("");}}>{signup?"Inicia sesión":"Crear cuenta"}</button></p><p className={styles.terms}>Al continuar, aceptas nuestros <Link href="/terminos">Términos y condiciones</Link> y nuestra <Link href="/privacidad">Política de privacidad</Link>.</p>
 </div></section><aside className={styles.visualPanel} aria-label="Conoce Lintro"><div className={styles.visualGlow}/><div className={styles.visualContent}><div className={styles.visualBadge}><span/> TU NEGOCIO, EN UN SOLO LUGAR</div><h2>Todo lo que eres.<span> En un solo link.</span></h2><p>Tu página, tus productos y tus conexiones. Comparte tu marca con el mundo.</p><div className={styles.visualArtwork}><div className={styles.artworkBack}/><Image src="/login_banner.png" alt="Vista previa de una página creada con Lintro" width={1200} height={900} priority className={styles.artworkImage}/></div></div><span className={styles.visualFooter}>Tu marca en un link.</span></aside></main>;
}
