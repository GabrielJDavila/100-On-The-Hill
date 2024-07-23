import { ChevronDownIcon, XMarkIcon, PhoneIcon, ChatBubbleLeftEllipsisIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

export default function Contact() {
    const[showContact, setShowContact] = useState(false)

    function handleClick() {
        setShowContact(prev => !prev)
    }

    return (
        <div className={`fixed top-3/4 bottom-4 right-4 text-white font-bold flex flex-col justify-center pr-2 pb-4 gap-2 ${showContact ? "h-72 w-full" : "h-72"}`}>
            <div className={`absolute top-0 right-2 bg-blue-400 ${showContact ? "flex": "hidden"} flex-col justify-center text-right p-4 rounded-xl shadow-md`}>
                <div className="flex flex-row justify-center items-center text-center gap-4">
                    <EnvelopeIcon className="w-8 ml-auto" />
                    <a href="mailto:hank@h4-training.com" className="">hank@h4-training.com</a>
                </div>
                <div className="flex flex-row justify-center items-center text-center gap-4">
                    <PhoneIcon className="w-8 ml-auto" />
                    <a href="tel:+16302440536">630-244-0536</a>
                </div>
            </div>
            <div className="flex flex-row justify-center items-center bg-blue-400 ml-auto p-4 rounded-full shadow-md">
                {showContact ?
                <XMarkIcon className="text-white w-8 ml-auto" onClick={handleClick}/>
                :
                <ChatBubbleLeftEllipsisIcon onClick={handleClick} className="w-8 ml-auto"/>
                }
            </div>
        </div>
    )
}