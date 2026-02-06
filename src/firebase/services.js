import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import {
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    serverTimestamp
} from "firebase/firestore";
import { auth, db } from "./config";

// Authentication Services
export const firebaseAuth = {
    // Sign up new user
    signup: async (email, password, name, phone) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Create user document in Firestore
            await setDoc(doc(db, "users", user.uid), {
                id: user.uid,
                email,
                name,
                phone: phone || '',
                role: 'user',
                createdAt: serverTimestamp()
            });

            return { success: true, user: { id: user.uid, email, name, phone: phone || '', role: 'user' } };
        } catch (error) {
            console.error("Signup error:", error);
            let errorMessage = "Failed to create account";
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'Email already registered';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password should be at least 6 characters';
            }
            return { success: false, error: errorMessage };
        }
    },

    // Sign in existing user
    login: async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Get user data from Firestore
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                return {
                    success: true,
                    user: {
                        id: user.uid,
                        email: userData.email,
                        name: userData.name,
                        phone: userData.phone || '',
                        role: userData.role
                    }
                };
            } else {
                return { success: false, error: 'User data not found' };
            }
        } catch (error) {
            console.error("Login error:", error);
            let errorMessage = "Invalid email or password";
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                errorMessage = 'Invalid email or password';
            }
            return { success: false, error: errorMessage };
        }
    },

    // Sign out
    logout: async () => {
        try {
            await signOut(auth);
            return { success: true };
        } catch (error) {
            console.error("Logout error:", error);
            return { success: false, error: error.message };
        }
    },

    // Listen to auth state changes
    onAuthStateChanged: (callback) => {
        return onAuthStateChanged(auth, async (user) => {
            if (user) {
                const userDoc = await getDoc(doc(db, "users", user.uid));
                if (userDoc.exists()) {
                    const userData = userDoc.data();
                    callback({
                        id: user.uid,
                        email: userData.email,
                        name: userData.name,
                        phone: userData.phone || '',
                        role: userData.role
                    });
                } else {
                    callback(null);
                }
            } else {
                callback(null);
            }
        });
    }
};

// Hotel Services
export const hotelService = {
    // Get all hotels
    getAll: async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "hotels"));
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting hotels:", error);
            return [];
        }
    },

    // Add hotel
    add: async (hotelData) => {
        try {
            const docRef = await addDoc(collection(db, "hotels"), {
                ...hotelData,
                createdAt: serverTimestamp()
            });
            return { id: docRef.id, ...hotelData };
        } catch (error) {
            console.error("Error adding hotel:", error);
            throw error;
        }
    },

    // Update hotel
    update: async (hotelId, hotelData) => {
        try {
            await updateDoc(doc(db, "hotels", hotelId), {
                ...hotelData,
                updatedAt: serverTimestamp()
            });
        } catch (error) {
            console.error("Error updating hotel:", error);
            throw error;
        }
    },

    // Delete hotel
    delete: async (hotelId) => {
        try {
            await deleteDoc(doc(db, "hotels", hotelId));
        } catch (error) {
            console.error("Error deleting hotel:", error);
            throw error;
        }
    }
};

// Room Services
export const roomService = {
    // Get all rooms
    getAll: async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "rooms"));
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting rooms:", error);
            return [];
        }
    },

    // Get rooms by hotel
    getByHotel: async (hotelId) => {
        try {
            const q = query(collection(db, "rooms"), where("hotelId", "==", hotelId));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting hotel rooms:", error);
            return [];
        }
    },

    // Add room
    add: async (roomData) => {
        try {
            const docRef = await addDoc(collection(db, "rooms"), {
                ...roomData,
                createdAt: serverTimestamp()
            });
            return { id: docRef.id, ...roomData };
        } catch (error) {
            console.error("Error adding room:", error);
            throw error;
        }
    },

    // Update room
    update: async (roomId, roomData) => {
        try {
            await updateDoc(doc(db, "rooms", roomId), {
                ...roomData,
                updatedAt: serverTimestamp()
            });
        } catch (error) {
            console.error("Error updating room:", error);
            throw error;
        }
    },

    // Delete room
    delete: async (roomId) => {
        try {
            await deleteDoc(doc(db, "rooms", roomId));
        } catch (error) {
            console.error("Error deleting room:", error);
            throw error;
        }
    }
};

// Booking Services
export const bookingService = {
    // Get all bookings
    getAll: async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "bookings"));
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting bookings:", error);
            return [];
        }
    },

    // Get bookings by user
    getByUser: async (userId) => {
        try {
            const q = query(collection(db, "bookings"), where("userId", "==", userId));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting user bookings:", error);
            return [];
        }
    },

    // Create booking
    create: async (bookingData) => {
        try {
            const docRef = await addDoc(collection(db, "bookings"), {
                ...bookingData,
                bookingDate: serverTimestamp(),
                status: 'confirmed'
            });
            return { id: docRef.id, ...bookingData, status: 'confirmed' };
        } catch (error) {
            console.error("Error creating booking:", error);
            throw error;
        }
    }
};

// User Services
export const userService = {
    // Get all users
    getAll: async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "users"));
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Error getting users:", error);
            return [];
        }
    }
};
