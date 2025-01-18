import { useState, useEffect } from "react";
import { loadAllAttendeesFromFirestore, allTeamsCollection, freeAgentsCollection, loadAllTeams } from "../firebase";
import axios from "axios";

export default function CoachesDashboard() {
    const[allAttendees, setAllAttendees] = useState()
    const[allTeams, setAllTeams] = useState()
    const [sqlDBData, setSqlDBData] = useState()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    async function loadUserData() {
        try {
            const data = await loadAllAttendeesFromFirestore(allTeamsCollection, freeAgentsCollection)
            setAllAttendees(data)
            const teamData = await loadAllTeams(allTeamsCollection)
            setAllTeams(teamData)
            const mysqlData = await axios.get('http://localhost:3000/api/data')
            console.log(mysqlData.data)
            setSqlDBData(mysqlData.data)
            // .then((response) => {
                // console.log(response.data)
                // setSqlDBData(response.data)
            // })
            // .catch(err => {
            //     console.error('Error fetching data: ', err)
            // })
        } catch(error) {
            console.error("error retreiving data: ", error)
        }
    }

    useEffect(() => {
        loadUserData()
    }, [])

    // useEffect(() => {
    //     axios.get('http://localhost:3000/api/data')
    //         .then((response) => {
    //             console.log(response.data)
    //             setSqlDBData(response.data)
    //         })
    //         .catch(err => {
    //             console.error('Error fetching data: ', err)
    //         })
    // }, [])

    const renderedData = allAttendees ? allAttendees.map((person, index) => {
        return (
            <tr key={index} className="border-b">
                <td className="text-left border-x-2 p-2">{person.firstName} {person.lastName}</td>
                <td className="text-right border-r-2 p-2">{person.team}</td>
            </tr>
        )
    }) : ""

    const renderedTeamData = allTeams ? allTeams.map((team, index) => {
        return (
            <tr key={index} className="border-b">
                <td className="text-left border-x-2 p-2">{team.teamName}</td>
                <td className="text-right border-r-2 p-2">{team.teamCaptainName}</td>
                <td className="text-right border-r-2 p-2">{team.teamCount}</td>
            </tr>
        )
    }) : ""
    
    return (
        <div className="my-32 flex flex-col justify-center text-center items-center p-4 gap-12">
            <div>
                <h2>All Participants</h2>
                <table className="min-w-full border-collapse">
                    <thead className="border-2">
                        <tr>
                            <th className="border-b border-x-2 p-2 text-left">Name</th>
                            <th className="border-b border-r-2 p-2 text-right">Team</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allAttendees && renderedData}
                    </tbody>
                </table>
            </div>

            <div>
                <h2>All Teams</h2>
                <table className="min-w-full border-collapse">
                    <thead className="border-2">
                        <tr>
                            <th className="border-b border-x-2 p-2 text-left">Team</th>
                            <th className="border-b border-r-2 p-2 text-right">Captain</th>
                            <th className="border-b border-r-2 p-2 text-right">Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allTeams && renderedTeamData}
                    </tbody>
                </table>
            </div>
        </div>
    )
}