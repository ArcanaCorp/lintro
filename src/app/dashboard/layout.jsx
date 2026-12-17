import DashboardComponent from "@/components/layout/DashboardLayout";

export const metadata = {
    title: 'Panel de administración | Lintro | Tu marca en un link'
}

export default function DashboardLayout ({ children }) {
    return (
        <DashboardComponent>{children}</DashboardComponent>
    )
}