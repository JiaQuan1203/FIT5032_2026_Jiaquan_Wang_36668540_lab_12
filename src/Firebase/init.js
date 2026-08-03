import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDZgbb4mtJZwTnjOTueRdbVGXjfqPC-jHw',
  authDomain: 'lab7-7bcec.firebaseapp.com',
  projectId: 'lab7-7bcec',
  storageBucket: 'lab7-7bcec.firebasestorage.app',
  messagingSenderId: '109172798453',
  appId: '1:109172798453:web:70de986ee7f10d79a326bc'
}

initializeApp(firebaseConfig)

const db = getFirestore()

export default db
