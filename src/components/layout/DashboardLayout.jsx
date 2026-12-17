'use client';

import Navbar from "@/components/layout/Navbar"
import styles from '@/components/layout/dashboard.module.css';
import { useState } from "react";

export default function DashboardComponent ({ children }) {

    const [ menu, setMenu ] = useState(false);

    const toggleMenu = () => setMenu(!menu);

    return (
        <div className={`${styles.dashboard} ${menu && styles.dashboardCollapse}`}>
            <Navbar menu={menu} toggle={toggleMenu}/>
            <main className={`${styles.main} ${menu && styles.mainCollapse}`}>
                <div className={`${styles.box} shadow-md`}>
                    {children}
                </div>
            </main>
        </div>
    )
}