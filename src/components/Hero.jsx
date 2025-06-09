import { useState, useEffect } from "react"

export default function Hero() {
     const[year, setYear] = useState(new Date().getFullYear())

    return (
        <div className="w-full h-full mt-24">
            <img
                src="/new100hilllogo.png"
                className="w-full h-full"
                // style={{ backgroundImage: `url("/new100hilllogo.png")` }}
            />
        </div>
    )
}