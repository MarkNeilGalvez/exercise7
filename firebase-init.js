// firebase-init.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyDku1bK-4d-kj8zRyDwJKLZhM_PFOdccZo",
authDomain: "login-project-exercise8.firebaseapp.com",
projectId: "login-project-exercise8",
storageBucket: "login-project-exercise8.firebasestorage.app",
messagingSenderId: "977395551042",
appId: "1:977395551042:web:b361d0a5e089efceb216db"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export for use in other files
export { auth, db };