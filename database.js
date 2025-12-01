// database.js
import { db } from "./firebase-init.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// POST - Add new data
export async function addData(data) {
    try {
        const docRef = await addDoc(collection(db, "items"), {
            ...data,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// GET - Retrieve all records
export async function getAllData() {
    try {
        const querySnapshot = await getDocs(collection(db, "items"));
        const data = [];
        querySnapshot.forEach((doc) => {
            data.push({ id: doc.id, ...doc.data() });
        });
        return { success: true, data: data };
    } catch (error) {
        return { success: false, error: error.message };
    }
}