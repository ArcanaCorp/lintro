import DashboardComponent from "@/components/layout/DashboardLayout";

export const metadata = {
    title: 'Panel de administración | Lintro | Tu marca en un link',
    robots: {
        index: false,
        follow: false,

        googleBot: {
            index: false,
            follow: false,
        },
    },
}

export default function DashboardLayout ({ children }) {
    return (
        <DashboardComponent>{children}</DashboardComponent>
    )
}