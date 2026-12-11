import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import Navbar from "@/components/app/Layout/Navbar";
import HeaderApp from "@/components/app/Layout/Header";
import Container from "@/components/ui/Container/Container";
import styles from "@/components/app/Layout/Dashboard.module.css";
export default async function DashboardLayout({children}){const supabase=await createClient();const {data:{user},error}=await supabase.auth.getUser();if(error||!user)redirect("/login");return <div className={styles.appLayout}><Navbar/><main className={styles.mainContent}><HeaderApp/><Container><div className={styles.content}>{children}</div></Container></main></div>;}
