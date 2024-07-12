import hothvid from "../assets/hothvid.MOV"
import Nav from "./Nav"
import { useState, useEffect } from "react"

export default function Hero() {
    const[year, setYear] = useState(new Date().getFullYear())

    return (
        <div className="w-full h-96">
            <div className="bg-hero-background w-full h-full bg-center bg-cover flex justify-center">
                <div className="bg-gradient-to-t from-blue-800 to-blue-400 flex flex-col justify-center items-center text-center w-full h-22 mt-auto">
                    <p className="p-2 rounded text-2xl text-white font-bold mt-auto w-full text-center pt-4">Help families fighting in the NICU.</p>
                    <p className="w-full text-white pb-4 font-bold text-xl">August 24th, {year}</p>
                </div>
                
            </div>
        </div>
    )
}