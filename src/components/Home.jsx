import Gallery from "./Gallery";
import About from "./About";
import Sponsors from "./Sponors";
import EventLocation from "./Map";
import Nav from "./Nav";
import Faqs from "./Faqs";
import Contact from "./Contact";
import { useEffect } from "react";
import Hero from "./Hero";

export default function HomePage() {

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    
    return (
        <main className="h-vh">
            <Hero />
            <About />
            <EventLocation />
            <Gallery />
            <Faqs />
            <Sponsors />
        </main>
    )
}