import { useState, useEffect } from "react";
import { loadAllAttendeesFromFirestore, allTeamsCollection, freeAgentsCollection } from "../firebase";

export default function CoachesDashboard() {
    const[allAttendees, setAllAttendees] = useState()

    console.log(allAttendees)

    async function loadUserData() {
        try {
            const data = await loadAllAttendeesFromFirestore(allTeamsCollection, freeAgentsCollection)
            setAllAttendees(data)
        } catch(error) {
            console.error("error retreiving data: ", error)
        }
    }

    useEffect(() => {
        loadUserData()
    }, [])
    
    return (
        <div>
            <p>Data goes here</p>
        </div>
    )
}