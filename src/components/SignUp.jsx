import { useState, useEffect } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid"
import { registerAttendeeWithExistingTeam, registerAttendeeWithNewTeam, loadTeamsFromFirestore, allTeamsCollection, freeAgentsCollection, registerAsFreeAgent } from "../firebase"
export default function SignUp() {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        selectOption: "",
        newTeamName: "",
        chosenTeam: "",
        searchQuery: "",
        freeAgent: false
    })
    const [signUpSuccess, setSignUpSuccess] = useState(false)
    const [failedSignup, setFailedSignup] = useState(false)
    const [teams, setTeams] = useState([])

    console.log(teams)
    console.log(formData)
    function handleChange(name, value) {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    async function loadTeamsData() {
        try {
            const data = await loadTeamsFromFirestore(allTeamsCollection)
            setTeams(data)
        } catch(error) {
            console.error("error adding new data: ", error)
        }
    }

    useEffect(() => {
        loadTeamsData()
    }, [])

    function handleSubmit(e) {
        e.preventDefault()
        if(formData.selectOption === "create") {
            registerAttendeeWithNewTeam(formData.firstname, formData.lastname, formData.email, formData.newTeamName)
                .then((success) => {
                    if(success) {
                        setSignUpSuccess(true)
                        setFailedSignup(false)
                        loadTeamsData()
                    }else {
                        setFailedSignup(true)
                        setSignUpSuccess(false)
                    }
                })
                .catch((error) => {
                    console.error("error registering: ", error)
                })
        } else (
            console.log("create new team not selected")
        )
        if(formData.selectOption === "join") {
            registerAttendeeWithExistingTeam(formData.firstname, formData.lastname, formData.email, formData.chosenTeam)
            .then((success) => {
                if(success) {
                    setSignUpSuccess(true)
                    setFailedSignup(false)
                    loadTeamsData()
                }else {
                    setFailedSignup(true)
                    setSignUpSuccess(false)
                }
            })
            .catch((error) => {
                console.error("error registering: ", error)
            })
        }
        if(formData.selectOption === "random") {
            registerAsFreeAgent(formData.firstname, formData.lastname, formData.email)
            .then((success) => {
                if(success) {
                    setSignUpSuccess(true)
                    setFailedSignup(false)
                    loadTeamsData()
                }else {
                    setFailedSignup(true)
                    setSignUpSuccess(false)
                }
            })
        }
    }

    const successMessage =
        <div className="text-green-500">
            <p>Successfully Signed Up! You'll recieve an email shortly.</p>
        </div>

    const failedMessage =
    <div className="text-red-500">
        <p>Failed to sign up. Please try again later.</p>
    </div>

    const renderedTeams = teams.map(team => {
        return (
            <option key={team.id} value={team.teamName}>{team.teamName}</option>
        )
    })

    return (
        <div className="mt-32 p-4 text-center">
            {signUpSuccess && successMessage}
            {failedSignup && failedMessage }
            <h1>100 on The Hill Sign Up Form</h1>
            <form onSubmit={handleSubmit} className="border-2 flex flex-col p-4 gap-12 mt-12">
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
                            required
                        />
                        <input
                            type="text"
                            name="lastname"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            value={formData.lastname}
                            placeholder="last name"
                            className="border-2 rounded p-2 focus:shadow-inner"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            value={formData.email}
                            placeholder="email"
                            className="border-2 rounded p-2 focus:shadow-inner"
                            required
                        />

                        <select
                            name="selectOption"
                            onChange={e => handleChange(e.target.name, e.target.value)}
                            className="border-2 rounded p-2 focus:shadow-inner"
                            required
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
                    <legend className="text-left">Join a Team</legend>
                    <select
                        name="chosenTeam"
                        onChange={e => handleChange(e.target.name, e.target.value)}
                        className="border-2 rounded p-2 focus:shadow-inner"
                    >
                        <option>-- select --</option>
                        {renderedTeams}
                    </select>
                    <p>Or</p>
                    <div className="flex flex-col gap-4">
                        <label className="text-left">Search by team member name</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="searchQuery"
                                onChange={e => handleChange(e.target.name, e.target.value)}
                                value={formData.searchQuery}
                                className="border-2 rounded p-2 focus:shadow-inner w-full"
                            />
                            <MagnifyingGlassIcon className="w-6 absolute top-3 right-3 text-neutral-400"/>
                        </div>
                    </div>
                    
                </div>
                }
                {formData.selectOption === "create" &&
                <div className="flex flex-col gap-8 w-3/4 m-auto">
                    <legend>Create a Team</legend>
                    <input
                        type="text"
                        name="newTeamName"
                        onChange={e => handleChange(e.target.name, e.target.value)}
                        value={formData.newTeamName}
                        className="border-2 rounded p-2 focus:shadow-inner"
                        placeholder="team name"
                        required
                    />
                </div>
                }
                <button className="bg-blue-400 text-white p-2 w-20 m-auto rounded shadow-md active:shadow-inner active:bg-blue-600">Submit</button>
            </form>
        </div>
    )
}