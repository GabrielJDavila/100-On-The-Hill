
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
      email: email
    })

    return true
  } catch(error) {
    console.error("error registering with new team: ", error)
    return false
  }
}

export async function registerAttendeeWithExistingTeam(firstname, lastname, email, teamOrSearchedName) {
  try {
    const teamRef = doc(allTeamsCollection, teamOrSearchedName)
    const teamMatesCollectionRef = collection(teamRef, "teamMates")

    const q = query(allTeamsCollection, where("email", "==", email))
    const querySnapshot = await getDocs(q)

    if(!querySnapshot.empty) {
      alert("you are already assigned to a team.")
      return
    }

    await addDoc(teamMatesCollectionRef, {
      email: email,
      firstName: firstname,
      lastName: lastname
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
      email: email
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