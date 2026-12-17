import {
    ChartColumn,
    Code,
    FileText,
    LayoutGrid,
    Link,
    Settings,
    ShoppingBag,
    Waypoints,
} from "lucide-react";

export const dashboardLinks = [
    { url: "/dashboard", ico: <LayoutGrid strokeWidth={1.5} />, label: "Resumen", disabled: false },
    { url: "/dashboard/links", ico: <Link strokeWidth={1.5} />, label: "Mis enlaces", disabled: false },
    { url: "/dashboard/smart-links", ico: <Waypoints strokeWidth={1.5} />, label: "Enlaces inteligentes", disabled: false },
    { url: "/dashboard/forms", ico: <FileText strokeWidth={1.5} />, label: "Formularios", disabled: true },
    { url: "/dashboard/multilinks", ico: <ChartColumn strokeWidth={1.5} />, label: "Multilink", disabled: true },
    { url: "/dashboard/store", ico: <ShoppingBag strokeWidth={1.5} />, label: "Tienda", disabled: true },
    { url: "/dashboard/analytics", ico: <ChartColumn strokeWidth={1.5} />, label: "Analítica", disabled: true },
    { url: "/dashboard/api", ico: <Code strokeWidth={1.5} />, label: "API", disabled: true },
    { url: "/dashboard/billing", ico: <Settings strokeWidth={1.5} />, label: "Facturación", disabled: false },
];

export const products = [
    { title: "Crear enlace", text: "Genera un enlace de WhatsApp" },
    { title: "Mis enlaces", text: "Administra tus enlaces" },
];
