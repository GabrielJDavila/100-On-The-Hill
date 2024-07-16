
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
  limit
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
export const auth = getAuth()

// Initialize firestore references
export const existingCatsCollection = collection(db, "existingCategories")
export const categoriesCollection = collection(db, "categories")
export const currentWorkoutList = collection(db, "currentWorkoutList")
export const usersInDB = collection(db, "users")
export const currentUserLoggedIn = collection(db, "currentUser")

export async function registerAttendeeWithNewTeam(firstname, lastname, email, newTeamName) {

}

export async function registerAttendeeWithExistingTeam(firstname, lastname, email, teamOrSearchedName) {

}

export async function registerAsFreeAgent(firstname, lastname, email) {

}