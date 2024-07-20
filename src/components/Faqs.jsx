import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react"
import { faqsdata } from "../faqsdata"

export default function Faqs() {
    const [toggle, setToggle] = useState(
        Array(faqsdata.length).fill(false)
    )

    useEffect(() => {
        window.scrollTo(0, 0)
    })

    function handleToggle(index) {
        setToggle(prev => {
            const newToggleState = [...prev]
            newToggleState[index] = !newToggleState[index]
            return newToggleState
        })
    }

    const renderedFAQs = faqsdata.map((obj, index) => {
        return (
            <div key={index} className="h-auto">
                <div className="flex justify-between items-center gap-8 bg-blue-400 rounded py-8 px-2" onClick={() => handleToggle(index)}>
                    <p className="text-left text-white">{obj.question}</p>
                    {!toggle[index] ?
                    <ChevronDownIcon className="w-8 text-white"/> :
                    <ChevronUpIcon className="w-8 text-white"/>
                    }
                </div>
                
                <p className={`${toggle[index] ? "h-auto" : "h-0"} overflow-hidden text-left bg-blue-500 text-white ${toggle[index] ? "py-8" : "py-0"} px-2`}>{obj.answer}</p>
                
            </div>
        )
    })

    return (
        <section className="flex flex-col justify-center text-center">
            <div className="flex flex-col items-center py-14 lg:py-24 px-4 md:px-12 lg:px-24 gap-4 md:gap-24 m-auto">
                    <h2 className="text-xl md:text-3xl mb-12 after:border-b-2 after:border-blue-400">FAQs</h2>
                    <div className="flex flex-col gap-8">
                        {renderedFAQs}
                    </div>
            </div>
        </section>
    )
}