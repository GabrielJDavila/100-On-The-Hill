
import Nav from "./Nav"
import { useState, useEffect } from "react"

export default function Hero() {
    const[year, setYear] = useState(new Date().getFullYear())

    return (
        <div className="w-full h-96 lg:h-[40rem] mt-8">
            <div className="bg-hero-background w-full h-full bg-center bg-cover flex justify-center">
                <div className="bg-blue-400 flex flex-col justify-center items-center text-center w-full h-22 mt-auto">
                    <p className="p-2 rounded text-2xl text-white font-bold mt-auto w-full text-center pt-4">Help families fighting in the NICU.</p>
                    <p className="w-full text-white pb-4 font-bold text-xl">August 24th, 11:00 AM {year}</p>
                </div>
                
            </div>
        </div>
    )
}