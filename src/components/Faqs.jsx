import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react"
import { faqsdata } from "../faqsdata"

export default function Faqs() {
    const [toggle, setToggle] = useState(
        Array(faqsdata.length).fill(false)
    )

    function handleToggle(index) {
        setToggle(prev => {
            const newToggleState = [...prev]
            newToggleState[index] = !newToggleState[index]
            return newToggleState
        })
    }

    const renderedFAQs = faqsdata.map((obj, index) => {
        return (
            <div key={index} className="h-auto cursor-pointer">
                <div className="flex justify-between items-center gap-8 border-b-2 border-gray-300 rounded py-4 px-2 shadow-sm" onClick={() => handleToggle(index)}>
                    <p className="text-left">{obj.question}</p>
                    {!toggle[index] ?
                    <ChevronDownIcon className="w-8 text-sky-500"/> :
                    <ChevronUpIcon className="w-8 text-sky-500"/>
                    }
                </div>
                
                <p className={`${toggle[index] ? "h-auto" : "h-0"} ease-in-out duration-200 overflow-hidden text-left bg-sky-800 text-white ${toggle[index] ? "py-8" : "py-0"} px-2`}>{obj.answer}</p>
                
            </div>
        )
    })

    return (
        <section className="flex flex-col justify-center text-center">
            <div id="faqs" className="flex flex-col items-center py-14 lg:py-24 px-4 md:px-12 lg:px-24 gap-4 md:gap-24 m-auto">
                    <h2 className="text-xl md:text-3xl mb-8 after:border-b-2 after:border-blue-400">FAQs</h2>
                    <div className="flex flex-col gap-8">
                        {renderedFAQs}
                    </div>
            </div>
        </section>
    )
}