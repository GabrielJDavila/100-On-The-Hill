import Hero from "./Hero";
import About from "./About";
import Sponsors from "./Sponors";
import EventLocation from "./Map";

export default function HomePage() {
    return (
        <main>
            <Hero/>
            <About/>
            <Sponsors />
            <EventLocation />
        </main>
    )
}