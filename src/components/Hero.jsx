
import Nav from "./Nav"
import { useState, useEffect } from "react"
"/img_fullgroup.JPG"
"/img_running1.jpg"
"/img_warmup.jpg"
"/img_running2.jpg"

const bgArray = [
    "/img_fullgroup.JPG",
    "/img_running1.jpg",
    "/img_warmup.jpg",
    "/img_running2.jpg"
]

export default function Hero() {
    const[year, setYear] = useState(new Date().getFullYear())
    const [arrIndex, setArrIndex] = useState(0)
    const [imagesLoaded, setImagesLoaded] = useState(false)

    useEffect(() => {
        const preloadImages = async () => {
            const promises = bgArray.map(image => {
                const img = new Image()
                img.src = image

                return new Promise((resolve, reject) => {
                    img.onload = resolve
                    img.onerror = reject
                })
            })

            try {
                await Promise.all(promises)
                setImagesLoaded(true)
            } catch(error) {
                console.error("error preloading images: ", error)
            }
        }

        preloadImages()
    }, [])

    useEffect(() => {
        if(imagesLoaded) {
            const interval = setInterval(() => {
                setArrIndex(prevIndex => (prevIndex + 1) % bgArray.length)
            }, 5000)
           
            return () => clearInterval(interval)
        }
        
    },[imagesLoaded])

    return (
        <div className="w-full h-96 lg:h-[40rem] mt-20">
            <div
                className={`bg-transition w-full h-full bg-center bg-cover flex justify-center`}
                style={{ backgroundImage: `url(${bgArray[arrIndex]})` }}
            >
                <div className="bg-blue-400 flex flex-col justify-center items-center text-center w-full h-22 lg:h-44 mt-auto">
                    <p className="p-2 rounded text-2xl text-white font-bold w-full text-center pt-4 lg:text-3xl">Help families fighting in the NICU.</p>
                    <p className="w-full text-white pb-4 font-bold text-xl lg:text-2xl">August 24th, 11:00 AM {year}</p>
                </div>
                
            </div>
        </div>
    )
}