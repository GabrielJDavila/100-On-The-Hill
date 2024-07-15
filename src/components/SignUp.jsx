import { useState, useEffect } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid"

export default function SignUp() {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        selectOption: ""
    })

    const [searchQuery, setSearchQuery] = useState({
        query: ""
    })

    console.log(searchQuery)
    function handleChange(name, value) {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function handleSearchChange(name, value) {
        setSearchQuery(prev => ({
            ...prev,
            [name]: value
        }))
    }
    return (
        <div className="mt-32 p-4 text-center">
            <h1>100 on The Hill Sign Up Form</h1>
            <form className="border-2 flex flex-col p-4 gap-12">
                <div className="flex flex-col gap-8">
                    <legend>Personal Info</legend>
                    <div className="flex flex-col gap-4 w-3/4 m-auto">
                        <input 
                            type="text"
                            name="firstname"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            value={formData.firstname}
                            placeholder="first name"
                            className="border-2 rounded p-2 focus:shadow-inner"
                        />
                        <input
                            type="text"
                            name="lastname"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            value={formData.lastname}
                            placeholder="last name"
                            className="border-2 rounded p-2 focus:shadow-inner"
                        />
                        <input
                            type="email"
                            name="email"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            value={formData.email}
                            placeholder="email"
                            className="border-2 rounded p-2 focus:shadow-inner"
                        />

                        <select
                            name="selectOption"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            className="border-2 rounded p-2 focus:shadow-inner"
                        >
                            <option>--- Select ---</option>
                            <option value="create">Create a team</option>
                            <option value="join">Join a team</option>
                            <option value="random">Pick for me</option>
                        </select>
                    </div>
                </div>

                {formData.selectOption === "join" &&
                <div className="flex flex-col gap-8 w-3/4 m-auto">
                    <legend>Join a Team</legend>
                    <select className="border-2 rounded p-2 focus:shadow-inner">
                        <option></option>
                    </select>
                    <p>Or</p>
                    <div className="flex flex-row relative">
                        <input
                            type="text"
                            name="query"
                            onChange={e => handleSearchChange(e.target.name, e.target.value)}
                            value={searchQuery.query}
                            className="border-2 rounded p-2 focus:shadow-inner w-full"
                        ></input>
                        <MagnifyingGlassIcon className="w-6 absolute top-3 right-3 text-neutral-400"/>
                    </div>
                    
                </div>
                }
                {formData.selectOption === "create" &&
                <div className="flex flex-col gap-8 w-3/4 m-auto">
                    <legend></legend>
                </div>
                }
            </form>
        </div>
    )
}