
import Nav from "./Nav"
import { useState, useEffect } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid"

const galleryArr = [
    "/ajrunning.png",
    "/groupstart.png",
    "/groupbottomhill.jpg",
    "/trainergroup.jpg",
    "/largegroupfinish.jpg",
    "/taylor.jpg",
    "/kellygroup.jpg",
    "img_warmup.jpg",
    "/IMG_20260615_144141.jpg",
    "/IMG_20260615_144144.jpg",
    "/IMG_20260615_144145.jpg",
    "/IMG_20260615_144150.jpg"
]

export default function Gallery() {
    const[year, setYear] = useState(new Date().getFullYear())
    const [arrIndex, setArrIndex] = useState(0)

    function nextSlide() {
        setArrIndex(prev => (prev + 1) % galleryArr.length)
    }

    function prevSlide() {
        setArrIndex(prev => (prev - 1 + galleryArr.length) % galleryArr.length)
    }

    return (
        <div className="relative w-full mt-20 mx-auto px-4 h-[40rem] lg:h-full py-8 overflow-hidden">

            <div
                className="flex transition-transform duration-500 ease-in-out h-full lg:hidden"
                style={{ transform: `translateX(-${arrIndex * 100}%)` }}
            >
                {galleryArr.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Slide ${index}`}
                        className="w-full flex-shrink-0 object-cover px-4 h-full"

                    />
                ))}
                
            </div>
            <ArrowLeftIcon onClick={prevSlide} className="absolute top-1/2 -translate-y-1/2 z-10 left-5 w-12 text-white bg-sky-400 p-2 rounded-lg h-24 opacity-75 lg:hidden"/>
            <ArrowRightIcon onClick={nextSlide} className="absolute top-1/2 -translate-y-1/2 z-10 right-5 w-12 text-white bg-sky-400 p-2 rounded-lg h-24 opacity-75 lg:hidden"/>

            <div className="hidden lg:flex w-full flex-row flex-wrap m-auto gap-6 justify-center">
                {galleryArr.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        className="w-96 h-96 object-cover rounded-xl shadow-xl rotate-[3deg] transition-transform duration-300 hover:scale-110"
                    />
                ))}
            </div>
        </div>
    )
}