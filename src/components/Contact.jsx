import { ChevronDownIcon, PhoneIcon, ChatBubbleLeftEllipsisIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

export default function Contact() {
    const[showContact, setShowContact] = useState(false)
    const [lastScrollY, setLastScrollY] = useState(0)

    function handleClick() {
        setShowContact(prev => !prev)
    }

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

    return (
        <div className="fixed top-3/4 bottom-0 right-0 mt-10 text-white font-bold flex flex-col justify-center pr-2 pb-4 gap-2 h-72 w-full">
            <div className={`absolute top-0 right-2 bg-blue-400 ${showContact ? "flex": "hidden"} flex-col justify-center text-right p-4 rounded-xl shadow-md`}>
                <div className="flex flex-row justify-center items-center text-center gap-4">
                    <EnvelopeIcon className="w-8 ml-auto" />
                    <a href="mailto:hank@h4-training.com">hank@h4-training.com</a>
                </div>
                <div className="flex flex-row justify-center items-center text-center gap-4">
                    <PhoneIcon className="w-8 ml-auto" />
                    <a href="tel:+6302440536" className="">630-244-0536</a>
                </div>
            </div>
            <div className="flex flex-row justify-center items-center bg-blue-400 ml-auto p-4 rounded-full shadow-md">
                <ChatBubbleLeftEllipsisIcon onClick={handleClick} className="w-8 ml-auto"/>
            </div>
        </div>
    )
}