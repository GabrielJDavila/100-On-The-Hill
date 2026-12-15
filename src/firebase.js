
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  setDoc,
  doc,
  query,
  updateDoc,
  where,
  serverTimestamp,
  orderBy,
  Timestamp,
  limit,
  QuerySnapshot
} from "firebase/firestore"

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAP9ka8usKQVb8QbNSj2xsY3X5hs_Dsisw",
  authDomain: "hoth-registration.firebaseapp.com",
  projectId: "hoth-registration",
  storageBucket: "hoth-registration.appspot.com",
  messagingSenderId: "288910596337",
  appId: "1:288910596337:web:9ef486d0d97fd0fdee7150"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

// Initialize firestore references
export const allTeamsCollection = collection(db, "teams")

export async function registerAttendeeWithNewTeam(firstname, lastname, email, teamName) {
  const newTeamName = teamName.toLowerCase()
  const teamCaptainName = `${firstname} ${lastname}`
  try {
    const newTeamDocRef = doc(allTeamsCollection, newTeamName)

    // check and see if team already exists
    const q = query(allTeamsCollection, where("teamName", "==", newTeamName))
    const TeamQuerySnapshot = await getDocs(q)

    if(!TeamQuerySnapshot.empty) {
      alert("team name already exists.")
      return
    }

    const q2 = query(allTeamsCollection, where("teamCaptainName", "==", teamCaptainName))
    const TeamQuerySnapshot2 = await getDocs(q2)

    if(!TeamQuerySnapshot2.empty) {
      alert("you already created a team.")
      return
    }

    // Add a new team document
    await setDoc(newTeamDocRef, {
      teamName: newTeamName,
      teamCaptainName: teamCaptainName,
      teamCaptain: true,
      email: email
    })
    
    // reference to the attendees subcollection
    const teamMatesCollection = collection(newTeamDocRef, "teamMates")

    // add member to team
    await addDoc(teamMatesCollection, {
      firstName: firstname,
      lastName: lastname,
      email: email,
      team: newTeamName,
      teamCaptain: true
    })

    return true
  } catch(error) {
    console.error("error registering with new team: ", error)
    return false
  }
}

function normalizeString(str) {
  return str.normalize('NFKC').replace(/’/g, "'");
}

export async function registerAttendeeWithExistingTeam(firstname, lastname, email, teamOrSearchedName) {
  try {
    const normalizedTeamName = normalizeString(teamOrSearchedName)

    const teamRef = doc(allTeamsCollection, teamOrSearchedName)
    const teamMatesCollectionRef = collection(teamRef, "teamMates")

    const q = query(allTeamsCollection, where("email", "==", email))
    const querySnapshot = await getDocs(q)

    if(!querySnapshot.empty) {
      alert("you are already assigned to a team.")
      return
    }

    const duplicateTeamMatesQuery = query(teamMatesCollectionRef, where("email", "==", email))
    const emailSnapshot = await getDocs(duplicateTeamMatesQuery)
    if(!emailSnapshot.empty) {
      alert("A team member with this email already exists.")
      return
    }

    const teamMatesQuery = query(teamMatesCollectionRef)
    const teamMatesSnapshot = await getDocs(teamMatesQuery)
    const teamMatesCount = teamMatesSnapshot.docs.length

    const maxTeamSize = normalizedTeamName === "megan's movers" ? 6 : 20

    if(teamMatesCount >= maxTeamSize) {
      alert("This team is already full.")
      return
    }

    await addDoc(teamMatesCollectionRef, {
      email: email,
      firstName: firstname,
      lastName: lastname,
      team: teamRef.id
    })

    return true
  } catch(error) {
    console.error("error adding to team: ", error)
    return false
  }
}

export const freeAgentsCollection = collection(db, "freeAgents")

export async function registerAsFreeAgent(firstname, lastname, email) {
  try {
    const q = query(freeAgentsCollection, where("email", "==", email))
    const querySnapshot = await getDocs(q)

    if(!querySnapshot.empty) {
      alert("you are already registered.")
      return
    }

    await addDoc(freeAgentsCollection, {
      firstName: firstname,
      lastName: lastname,
      email: email,
      team: "no assigned team"
    })
    return true
  } catch(error) {
    console.error("error adding free angent: ", error)
    return false
  }
}

export async function loadTeamsFromFirestore(teamsCollection) {
  try {
    const allTeamsQuerySnapshot = await getDocs(teamsCollection)
    const teams = allTeamsQuerySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return teams
  } catch(error) {
    console.error("error fetching teams: ", error)
  }
}

export async function loadAttendeesFromFirestore(teamsCollection, searchQuery) {
  try {
    const allTeamsQuery = query(teamsCollection)
    const teamsSnapshot = await getDocs(allTeamsQuery)
    const attendees = []

    for(const teamDoc of teamsSnapshot.docs) {
      const teamDocRef = doc(teamsCollection, teamDoc.id)
      const teamMatesRef = collection(teamDocRef, "teamMates")
      const teamMatesQuery = query(teamMatesRef)
      const teamMatesSnapshot = await getDocs(teamMatesQuery)

      for(const userDoc of teamMatesSnapshot.docs) {
       
        if(
          userDoc.data().firstName.toLowerCase().includes(searchQuery.toLowerCase()) | 
          userDoc.data().lastName.toLowerCase().includes(searchQuery.toLowerCase())) {
            
            const userData = {
                id: userDoc.id,
                firstName: userDoc.data().firstName,
                lastName: userDoc.data().lastName,
                team: userDoc.data().team
            }

            attendees.push(userData)
        }
      }
    }
    return attendees
  } catch(error) {
    console.error("error fetching teams: ", error)
  }
}

export async function loadAllAttendeesFromFirestore(teamsCollection, freeAgentsCollection) {
  try {
      const allTeamsQuery = query(teamsCollection)
      const teamsSnapshot = await getDocs(allTeamsQuery)
      const freeAgentsQuery = query(freeAgentsCollection)
      const freeAgentsSnapshot = await getDocs(freeAgentsQuery)
      const attendees = []
  
      for(const teamDoc of teamsSnapshot.docs) {
        const teamDocRef = doc(teamsCollection, teamDoc.id)
        const teamMatesRef = collection(teamDocRef, "teamMates")
        const teamMatesQuery = query(teamMatesRef)
        const teamMatesSnapshot = await getDocs(teamMatesQuery)
  
        for(const userDoc of teamMatesSnapshot.docs) {
          const userData = {
            id: userDoc.id,
            firstName: userDoc.data().firstName,
            lastName: userDoc.data().lastName,
            team: userDoc.data().team,
            email: userDoc.data().email
          }
          attendees.push(userData)
        }
      }

      for(const freeAgentDoc of freeAgentsSnapshot.docs) {
        const userData = {
          id: freeAgentDoc.id,
          firstName: freeAgentDoc.data().firstName,
          lastName: freeAgentDoc.data().lastName,
          team: freeAgentDoc.data().team,
          email: freeAgentDoc.data().email
        }
        attendees.push(userData)
      }
      return attendees   
  } catch(error) {
    console.error("error loading all attendees: ", error)
  }
}

export async function loadAllTeams(teamsCollection) {
  try {
    const allTeamsQuerySnapshot = await getDocs(teamsCollection)
    // let teams = allTeamsQuerySnapshot.docs.map(doc => ({
    //   id: doc.id,
    //   ...doc.data(),
    //   teamCount: 0
    // }))
    let teams = []
    for(const doc of allTeamsQuerySnapshot.docs) {
      const teamData = doc.data()

      const memberCollectionRef = collection(doc.ref, "teamMates")
      const memberSnapshot = await getDocs(memberCollectionRef)

      const teamCount = memberSnapshot.docs.length
      
      teams.push({
        id: doc.id,
        ...teamData,
        teamCount: teamCount
      })
    }
    return teams
  } catch(error) {
    console.error("error fetching teams: ", error)
  }
}

export async function removeDuplicates() {
  const teamsSnapshot = await getDocs(collection(db, "teams"))
    
  for(const teamDoc of teamsSnapshot.docs) {
    const teammatesRef = collection(db, "teams", teamDoc.id, "teamMates")

    const teammatesSnapshot = await getDocs(teammatesRef)

    const seen = new Set()

    for(const teammateDoc of teammatesSnapshot.docs) {
      const data = teammateDoc.data()
      const email = data.email?.trim().toLowerCase()

      if(!email) {
        console.log("no email: ", teammateDoc.id)
        continue
      }
      if(seen.has(email)) {
        console.log("Deleting dupe ${teammateDoc.id} from team ${teamDoc.id}")
        await deleteDoc(teammateDoc.ref)
      } else {
        seen.add(email)
      }
    }
  }
}
removeDuplicates()
