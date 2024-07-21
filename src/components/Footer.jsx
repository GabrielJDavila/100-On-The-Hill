import { Bars3Icon, ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Footer() {

    return (
        <nav className="bg-sky-800 flex justify-between py-2 px-4 items-center hidden">
            <Link to="/">
                <img src="./1.png" className="w-28 mr-auto z-10"/>
            </Link>
            <a
                href="https://www.jacksonchance.org/h4training/"
                target="_blank"
                className="text-black bg-yellow-400 p-3 rounded-xl shadow-md hover:bg-yellow-300 text-center w-36 ml-auto"
            >
                Donate
            </a>

            <ul className="flex flex-row justify-center items-center text-center p-4 text-white ease-in-out duration-200">
                <li className="p-2"><a href="/">Home</a></li>
                <li className="p-2"><a href="/#about">About</a></li>
                <li className="p-2"><a href="/#faqs">FAQs</a></li>
                <li className="p-2"><a href="/#location">Location</a></li>
                <Link to="SignUp">
                    <li className="text-blue-300 border-2 rounded p-2 border-blue-300">Register</li>
                </Link>
            </ul>
        </nav>
    )
}