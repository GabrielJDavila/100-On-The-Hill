import Hero from "./Hero";
import About from "./About";
import Sponsors from "./Sponors";
import EventLocation from "./Map";
import Nav from "./Nav";
import Faqs from "./Faqs";
import Contact from "./Contact";
import { useEffect } from "react";

export default function HomePage() {

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    
    return (
        <main>
            <Hero />
            <About />
            <EventLocation />
            <Faqs />
            <Sponsors />
        </main>
    )
}