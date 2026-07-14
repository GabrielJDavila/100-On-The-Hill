import { Bars3Icon, ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/solid"
import { useState, useEffect, useRef, useCallback } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Nav() {
    const [showNavbarBG, setShowNavbarBG] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    const [showMenu, setShowMenu] = useState(false)
    const location = useLocation()
    const menuRef = useRef()
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    
    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        // Cleanup event listener on component unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleScroll = () => {
        const currentScrollY = window.scrollY
        if(currentScrollY > lastScrollY && currentScrollY > 150) {
            setShowNavbarBG(false)
            setShowMenu(false)
        } else {
            setShowNavbarBG(true)
        }
        setLastScrollY(currentScrollY)
    }

    const handleClick = () => {
        setShowMenu(prev => !prev)
    }

    function closeMobileNav() {
        setShowMenu(false)
    }

    useEffect(() => {
        window.addEventListener("scroll", handleScroll)
        
        return(() => {
            window.removeEventListener("scroll", handleScroll)
        })
    }, [lastScrollY])
    

    return (
        <nav className={`fixed top-0 z-30 w-full ${showNavbarBG ? "bg-sky-800" : ""} ${!showNavbarBG ? "opacity-0" : "opacity-100"} ease-in-out duration-200 flex justify-between py-2 px-4 items-center`}>
            <Link to="/">
                <img src="./1.png" alt="100 on The Hill logo" className="w-20 mr-auto z-10 cursor-pointer"/>
            </Link>
            <a
                href="https://events.handbid.com/lp/create-your-own-fundraiser/pages/h4training"
                target="_blank"
                className="text-black bg-yellow-400 p-3 rounded-xl shadow-md hover:bg-yellow-300 text-center w-20 ml-auto"
            >
                Donate
            </a>
            <Link to="SignUp" onClick={closeMobileNav} className="text-white bg-sky-400 p-3 rounded-xl shadow-md hover:bg-sky-300 text-center w-20 ml-4">Register</Link>
            <div className={`flex items-center gap-2 rounded-full text-white ${!showNavbarBG ? "bg-blue-400" : ""} ease-in-out duration-200 py-2 pl-4 pr-0 z-10 md:hidden`}>
                {
                showMenu ?
                <XMarkIcon onClick={handleClick} className="w-8 ml-left" />
                :
                <Bars3Icon onClick={handleClick} className="w-8 ml-left"/>
                }
            </div>
            {
            showMenu && windowWidth < 768 &&
            <ul className="absolute top-24 left-0 right-0 bg-sky-900 w-full text-center p-4 text-white ease-in-out duration-200">
                <li className="p-2"><a href="/" onClick={closeMobileNav}>Home</a></li>
                <li className="p-2"><a href="/#about" onClick={closeMobileNav}>About</a></li>
                <li className="p-2"><a href="/#faqs" onClick={closeMobileNav}>FAQs</a></li>
                <li className="p-2"><a href="/#location" onClick={closeMobileNav}>Location</a></li>
                <Link to="SignUp" onClick={closeMobileNav}>
                    <li className="text-blue-300 border-2 rounded p-2 border-blue-300">Register</li>
                </Link>
            </ul>
            }
            {windowWidth >= 768 &&
            <ul className="flex flex-row justify-center items-center text-center p-4 text-white ease-in-out duration-200">
                <li className="p-2"><a href="/">Home</a></li>
                <li className="p-2"><a href="/#about">About</a></li>
                <li className="p-2"><a href="/#faqs">FAQs</a></li>
                <li className="p-2"><a href="/#location">Location</a></li>
                {/* <Link to="CoachesDashboard">
                    <li className="text-blue-300 border-2 rounded p-2 border-blue-300">Dash</li>
                </Link> */}
            </ul>
            }
        </nav>
    )
}
