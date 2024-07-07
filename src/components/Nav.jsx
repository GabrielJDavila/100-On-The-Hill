import { Bars2Icon } from "@heroicons/react/24/solid"

export default function Nav() {
    return (
        <nav className="bg-sky-300 flex justify-between items-center px-6 py-2">
            <img src="../src/assets/100s_dark.png" className="w-20"/>
            <Bars2Icon className="w-8"/>
        </nav>
    )
}