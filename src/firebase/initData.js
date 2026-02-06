import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "./config";
import { initialHotels, initialRooms } from "../data/dummyData";

export const initializeFirebaseData = async () => {
    try {
        // Check if hotels already exist
        const hotelsSnapshot = await getDocs(collection(db, "hotels"));

        if (hotelsSnapshot.empty) {
            console.log("Initializing hotels data...");

            // Add hotels
            const hotelPromises = initialHotels.map(hotel =>
                addDoc(collection(db, "hotels"), hotel)
            );
            await Promise.all(hotelPromises);
            console.log("Hotels initialized successfully");
        }

        // Check if rooms already exist
        const roomsSnapshot = await getDocs(collection(db, "rooms"));

        if (roomsSnapshot.empty) {
            console.log("Initializing rooms data...");

            // Add rooms
            const roomPromises = initialRooms.map(room =>
                addDoc(collection(db, "rooms"), room)
            );
            await Promise.all(roomPromises);
            console.log("Rooms initialized successfully");
        }

        console.log("Firebase data initialization complete");
    } catch (error) {
        console.error("Error initializing Firebase data:", error);
    }
};
