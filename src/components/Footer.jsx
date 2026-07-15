import { Bars3Icon, ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Footer() {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth)

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth)
        window.addEventListener('resize', handleResize)
        // Cleanup event listener on component unmount
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <footer className="flex flex-col justify-items items-center text center bg-sky-800 flex justify-between py-2 px-4 items-center mt-auto">
            <Link to="/">
                <img src="./1.png" alt="100 on The Hill logo" className="w-28 mr-auto z-10 cursor-pointer"/>
            </Link>
            
            <ul className="flex flex-col md:flex-row flex-wrap justify-center items-center text-center p-4 text-white ease-in-out duration-200">
                <li className="p-2"><a href="https://events.handbid.com/lp/create-your-own-fundraiser/pages/h4training" target="_blank">Donate</a></li>
                <li className="p-2"><a href="/">Home</a></li>
                <li className="p-2"><a href="/#about">About</a></li>
                <li className="p-2"><a href="/#faqs">FAQs</a></li>
                <li className="p-2"><a href="/#location">Location</a></li>
                <Link to="SignUp">
                    <li className="p-2">Register</li>
                </Link>
            </ul>

            <Link to="/CoachesDashboard" className="hidden" >Coaches Dashboard</Link>
            
            <small><p className="text-white">&copy; 2023 100 on The Hill</p></small>
            <a href="https://thewebartificer.com/" target="_blank" className="text-white"><small>Made with ❤️ by The Web Artificer</small></a>
        </footer>
    )
}
