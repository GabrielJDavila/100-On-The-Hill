
import Nav from "./Nav"
import { useState, useEffect } from "react"

const bgArray = [
    "bg-hero1",
    "bg-hero2",
    "bg-hero3",
    "bg-hero4"
]

export default function Hero() {
    const[year, setYear] = useState(new Date().getFullYear())
    const [arrIndex, setArrIndex] = useState(0)
    console.log(arrIndex)

    useEffect(() => {
        const interval = setInterval(() => {
            setArrIndex(prevIndex => (prevIndex + 1) % bgArray.length)
        }, 5000)
       
        return () => clearInterval(interval)
    },[])

    return (
        <div className="w-full h-96 lg:h-[40rem] mt-8">
            <div className={` ${bgArray[arrIndex]} bg-transition w-full h-full bg-center bg-cover flex justify-center ease-in-out duration-200`}>
                <div className="bg-blue-400 flex flex-col justify-center items-center text-center w-full h-22 mt-auto">
                    <p className="p-2 rounded text-2xl text-white font-bold mt-auto w-full text-center pt-4">Help families fighting in the NICU.</p>
                    <p className="w-full text-white pb-4 font-bold text-xl">August 24th, 11:00 AM {year}</p>
                </div>
                
            </div>
        </div>
    )
}