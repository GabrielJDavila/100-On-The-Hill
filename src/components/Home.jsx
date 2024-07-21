import Hero from "./Hero";
import About from "./About";
import Sponsors from "./Sponors";
import EventLocation from "./Map";
import Nav from "./Nav";
import Faqs from "./Faqs";
import Footer from "./Footer";

export default function HomePage() {
    return (
        <main>
            <Hero />
            <About />
            <EventLocation />
            <Faqs />
            <Sponsors />
            <Footer />
        </main>
    )
}