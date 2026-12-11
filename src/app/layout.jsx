import { Montserrat } from "next/font/google";
import "@/styles/global.css";
import Providers from "@/providers";
import { Toaster } from "sonner";

const montserrat = Montserrat({
    variable: "--font-family",
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap"
});

export const metadata = {
    title: "Lintro | Tu marca en un link",
    description: "Crea tu página web, muestra tus productos y conecta con tus clientes desde un solo enlace."
};

export default function RootLayout({ children }) {
    return (
        <html lang="es" className={`${montserrat.className} ${montserrat.variable}`}>
            <body>
                <Providers>
                    {children}
                </Providers>
                <Toaster position="top-center" duration={5000} closeButton />
            </body>
        </html>
    );
}