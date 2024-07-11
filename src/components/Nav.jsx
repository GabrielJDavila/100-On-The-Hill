import { Bars2Icon } from "@heroicons/react/24/solid"

export default function Nav() {
    return (
        <nav className="bg-blue-400 flex justify-between items-center px-6 py-2">
            <img src="../src/assets/New H4 Logo.png" className="w-12"/>
            <Bars2Icon className="w-8 text-white"/>
        </nav>
    )
}