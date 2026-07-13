import { useState, useEffect } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid"
import { registerAttendeeWithExistingTeam, registerAttendeeWithNewTeam, loadTeamsFromFirestore, allTeamsCollection, freeAgentsCollection, registerAsFreeAgent, loadAttendeesFromFirestore } from "../firebase"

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
    const [searchedData, setSearchedData] = useState()
    const donationURL = "https://events.handbid.com/lp/create-your-own-fundraiser/pages/h4training"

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

    async function loadSearchQuery() {
        try {
            const data = await loadAttendeesFromFirestore(allTeamsCollection, formData.searchQuery)
            setSearchedData(data)
        } catch(error) {
            console.error("error retreiving query: ", error)
        }
    }

    useEffect(() => {
        loadTeamsData()
    }, [])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    useEffect(() => {
        if (formData.searchQuery) {
            loadSearchQuery(formData.searchQuery)
        } else {
            setSearchedData([])
            setFormData(prev => ({
                ...prev,
                chosenTeam: ""
            }))
        }
    }, [formData.searchQuery])

    useEffect(() => {
        if (!signUpSuccess) return

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        const timer = setTimeout(() => {
            window.location.assign(donationURL)
        }, 3000)
    }, [signUpSuccess])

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

    const getGoogleCalendarUrl = () => {
        const eventTitle = "100 On The Hill"
        const startDate = "20260829T150000Z" // UTC time for 11:00 AM CDT
        const endDate = "20260829T163000Z" // UTC time for 12:30 PM CDT
        const eventDetails = "Run the hill to help the Jackson Chance Foundation!"
        const eventLocation = "1300 N West St, Wheaton, IL 60187"
    
        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(eventDetails)}&location=${encodeURIComponent(eventLocation)}`;
    };

    const successMessage =
        <div className="text-green-500 flex flex-col justify-center text-center items-center mt-8">
            <p className="text-xl font-bold">Registration Complete!</p>
            <p className="text-xl font-bold">* The next step is completing your donation. *</p>
            <p className="text-xl font-bold text-black mt-4">You will be taken to the secure donation page in a few seconds...</p>
            <a
                href="https://events.handbid.com/lp/create-your-own-fundraiser/pages/h4training"
                target="_blank"
                className="text-black font-bold text-xl bg-yellow-400 p-3 rounded-xl shadow-md hover:bg-yellow-300 text-center w-32 mt-8"
            >Continue Now</a>
            {/* <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-400 text-white p-2 mt-4 inline-block rounded shadow-md hover:bg-blue-600"
            >
                Add to Calendar
            </a> */}
        </div>

    const failedMessage =
    <div className="text-red-500">
        <p>Failed to sign up. Please try again.</p>
    </div>

    const renderedTeams = teams.map(team => {
        return (
            <option key={team.id} value={team.teamName}>{team.teamName}</option>
        )
    })

    const renderedParticipants = searchedData && searchedData.map((person, index) => (
        <li key={index} onClick={() => handleChange("chosenTeam", person.team)} className="cursor-pointer p-2 hover:bg-gray-200">
            {person.firstName} {person.lastName} | <strong>{person.team}</strong>
        </li>
    ))

    return (
        <div className="my-32 p-4 text-center max-w-3/4">
            <h1>100 on The Hill Sign Up Form</h1>
            {signUpSuccess && successMessage}
            {failedSignup && failedMessage}
            <form onSubmit={handleSubmit} className={`${signUpSuccess ? "hidden" : ""} border-2 flex flex-col p-4 gap-12 mt-12`}>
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
                            <option value="random">Assign me to any team</option>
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
                        {searchedData.length > 0 && (
                            <ul className="border-2 rounded p-2 max-h-40 overflow-y-auto">
                                {renderedParticipants}
                            </ul>
                        )}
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
                {formData.selectOption === "random" &&
                <div>
                    <p className="font-bold text-green-500 text-xl">* NOTE: Your team will be assigned to you on the event day. *</p>
                </div>
                }
                <button className="bg-blue-400 text-white p-2 w-20 m-auto rounded shadow-md active:shadow-inner active:bg-blue-600">Submit</button>
            </form>
        </div>
    )
}