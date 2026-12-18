import { Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import "@/styles/global.css";
import Providers from "@/providers";
import { DEFAULT_OG_IMAGE, organizationSchema, serializeJsonLd, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, websiteSchema } from "@/libs/seo";

const montserrat = Montserrat({
    variable: "--font-family",
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap",
});

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: "%s | Lintro",
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    alternates: {
        canonical: "/",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "es_PE",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,

        images: [
            {
                url: DEFAULT_OG_IMAGE,
                width: 1200,
                height: 630,
                alt: "Lintro: tu marca en un link",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [DEFAULT_OG_IMAGE],
    },

    category: "technology",
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#06f988",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es" className={`${montserrat.className} ${montserrat.variable}`}>
            <body className="relative">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: serializeJsonLd(organizationSchema),
                    }}
                />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: serializeJsonLd(websiteSchema),
                    }}
                />
                <Providers>
                    {children}
                </Providers>
                <Toaster position="top-center" duration={5000} closeButton />
            </body>
        </html>
    );
}
