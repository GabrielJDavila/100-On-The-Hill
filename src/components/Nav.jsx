import { Bars3Icon, ChevronDownIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react"

export default function Nav() {
    const [showNavbarBG, setShowNavbarBG] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    const handleScroll = () => {
        const currentScrollY = window.scrollY
        if(currentScrollY > lastScrollY && currentScrollY > 50) {
            setShowNavbarBG(false)
        } else {
            setShowNavbarBG(true)
        }
        setLastScrollY(currentScrollY)
    }

    useEffect(() => {
        window.addEventListener("scroll", handleScroll)

        return(() => {
            window.removeEventListener("scroll", handleScroll)
        })
    }, [lastScrollY])

    console.log(showNavbarBG, lastScrollY)
    return (
        <nav className={`fixed top-0 z-30 w-full ${showNavbarBG ? "bg-blue-400" : ""} ${!showNavbarBG ? "opacity-0" : "opacity-100"} ease-in-out duration-200 flex justify-between p-4 items-center`}>
            {/* <div className={`absolute w-full h-full bg-black top-0 right-0 left-0 ease-in-out duration-200`}></div> */}
            {/* <img src="../src/assets/New H4 Logo.png" className="w-12"/> */}
            <img src="../src/assets/1.png" className="w-20 mr-auto z-10"/>
            {/* <img src="../src/assets/100sOnTheHillLogo.png" className="w-24 mr-auto"/> */}
            <div className={`flex items-center gap-2 rounded-full text-white ${!showNavbarBG ? "bg-blue-400" : ""} ease-in-out duration-200 py-2 px-4 z-10`}>
            {/* <p className="">Menu</p> */}
            <Bars3Icon className="w-8 ml-left"/>
            
            </div>
        </nav>
    )
}