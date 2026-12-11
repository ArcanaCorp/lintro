import Features from "@/components/landing/Features/Features";
import FinalCTA from "@/components/landing/FinalCTA/FinalCTA";
import Footer from "@/components/landing/Footer/Footer";
import Header from "@/components/landing/Header/Header";
import Hero from "@/components/landing/Hero/Hero";
import HowItWorks from "@/components/landing/HowItWorks/HowItWorks";
import Pricing from "@/components/landing/Pricing/Pricing";
import Templates from "@/components/landing/Templates/Templates";

export default function LandingPage () {
    return (
        <>
            <Header />

            <main>
                <Hero />
                <Features />
                <HowItWorks />
                <Templates />
                <Pricing />
                <FinalCTA />
            </main>
            
            <Footer />
        </>
    )
}