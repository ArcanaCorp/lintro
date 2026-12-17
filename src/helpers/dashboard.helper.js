import { ChartColumn, Code, Form, GraphHub, GraphPath, LayoutGrid, Link, Store } from "lucide-react";

export const dashboardLinks = [
    {
        url: '/dashboard',
        ico: <LayoutGrid strokeWidth={1.5}/>,
        label: 'Dashboard',
        disabled: false,
    },
    {
        url: '/dashboard/links',
        ico: <Link strokeWidth={1.5}/>,
        label: 'Links',
        disabled: false,
    },
    {
        url: '/dashboard/smart-links',
        ico: <GraphPath strokeWidth={1.5}/>,
        label: 'Links Inteligentes',
        disabled: true,
    },
    {
        url: '/dashboard/forms',
        ico: <Form strokeWidth={1.5}/>,
        label: 'Formularios',
        disabled: true,
    },
    {
        url: '/dashboard/multilinks',
        ico: <GraphHub strokeWidth={1.5}/>,
        label: 'Multilink',
        disabled: true,
    },
    {
        url: '/dashboard/store',
        ico: <Store strokeWidth={1.5}/>,
        label: 'Tienda',
        disabled: true,
    },
    {
        url: '/dashboard/analytics',
        ico: <ChartColumn strokeWidth={1.5}/>,
        label: 'Análisis',
        disabled: true,
    },
    {
        url: '/dashboard/api',
        ico: <Code strokeWidth={1.5}/>,
        label: 'API',
        disabled: true,
    }
]

export const products = [
    {
        ico: '',
        title: 'WhatsApp link',
        text: 'Branded lintro.link with analytics & QR'
    },
    {
        ico: '',
        title: 'Smart link',
        text: 'Route clicks by hours, country & source'
    },
    {
        ico: '',
        title: 'Form',
        text: 'Collect answers before the chat starts'
    },
    {
        ico: '',
        title: 'Multilink page',
        text: 'All your links on one bio page'
    },
    {
        ico: '',
        title: 'Shop',
        text: 'Sell products, get orders on WhatsApp'
    },
    {
        ico: '',
        title: 'Basic link',
        text: 'Random lintro.link, no subscription'
    },
]