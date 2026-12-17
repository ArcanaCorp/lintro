'use client'
import AuthGuard from "@/components/auth/AuthGuard";
import CardStatics from "@/components/features/(dashboard)/CardStatics";
import { useAuth } from "@/context/AuthContext";
import { products } from "@/helpers/dashboard.helper";
import { ArrowRight, Link as LinkIco } from "lucide-react";
import Link from "next/link";

export default function Page () {

    const { profile } = useAuth();

    return (
        <AuthGuard>
            <h1 className="text-3xl font-medium">Bienvenido, <span className="text-accent italic">{profile?.full_name || "Usuario"}</span>👋</h1>
            <p className="text-sm text-muted mb-lg">Así es como han rendido tus enlaces de WhatsApp en los últimos 30 días</p>
            <div className="w-full grid gap-lg mb-lg" style={{gridTemplateColumns: 'repeat(5, 1fr)'}}>
                {Array.from({length: 5}).map((_, i) => (
                    <CardStatics key={i} ico={<LinkIco strokeWidth={1.5} />}/>
                ))}
            </div>
            <div className="w-full grid gap-lg mb-lg" style={{gridTemplateColumns: 'repeat(5, 1fr)'}}>
                <div className="w-full bg-page border p-md rounded" style={{gridColumn: 'span 3 / span 3'}}>
                    <h3 className="text-sm">Clics a lo largo del tiempo</h3>
                    <p className="text-xs">En todos los enlaces publicados · Últimos 30 días</p>
                </div>
                <div className="w-full bg-page border p-md rounded" style={{gridColumn: 'span 2 / span 2', gridColumnStart: '4'}}>
                    <h3 className="text-sm mb-md">Crear</h3>
                    <ul className="w-full flex flex-column gap-sm">
                        {products.map((product, i) => (
                            <li key={i} className="w-full bg-white rounded-sm border">
                                <Link href={'/'} className="w-full flex items-center justify-between p-sm">
                                    <div className="w-full flex items-center gap-sm">
                                        <span className="w h grid bg-page rounded-sm" style={{"--w": '40px', '--h': '40px',}}>{product.ico}</span>
                                        <div>
                                            <h4 className="text-sm">{product.title}</h4>
                                            <p className="text-xs">{product.text}</p>
                                        </div>
                                    </div>
                                    <ArrowRight size={18} strokeWidth={1.5} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="w-full bg-page border p-md rounded">
                <h2 className="text-sm">Los 5 enlaces con mejor rendimiento</h2>
                <p className="text-xs">Todos los productos por total de clics</p>
            </div>
        </AuthGuard>
    )
}