import { Outlet } from "react-router-dom";
import Nav from "./Nav"
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import Contact from "./Contact";

export default function Layout() {

    const useScrollToHash = () => {
        const location = useLocation();

        useEffect(() => {
            const hash = location.hash;
            if (hash) {
                const element = document.querySelector(hash);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }
        }, [location]);
    };

    useScrollToHash()

    return (
        <div>
            <Nav />
            <Outlet />
            <Contact />
            <Footer />
        </div>
    )
}