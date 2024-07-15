import Hero from "./Hero";
import About from "./About";
import Sponsors from "./Sponors";
import EventLocation from "./Map";
import Nav from "./Nav";

export default function HomePage() {
    return (
        <main>
            <Hero/>
            <About/>
            <EventLocation />
            <Sponsors />
        </main>
    )
}