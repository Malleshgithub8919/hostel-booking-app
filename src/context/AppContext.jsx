import { createContext, useContext, useState, useEffect } from 'react';
import {
    firebaseAuth,
    hotelService,
    roomService,
    bookingService,
    userService
} from '../firebase/services';
import { initializeFirebaseData } from '../firebase/initData';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [hotels, setHotels] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initialize Firebase data and listen to auth changes
    useEffect(() => {
        // Initialize Firebase with dummy data
        initializeFirebaseData();

        // Listen to auth state changes
        const unsubscribe = firebaseAuth.onAuthStateChanged((user) => {
            setCurrentUser(user);
            setLoading(false);

            if (user) {
                // Load all data when user is authenticated
                loadData();
            }
        });

        return () => unsubscribe();
    }, []);

    // Load all data from Firebase
    const loadData = async () => {
        try {
            const [hotelsData, roomsData, bookingsData, usersData] = await Promise.all([
                hotelService.getAll(),
                roomService.getAll(),
                bookingService.getAll(),
                userService.getAll()
            ]);

            setHotels(hotelsData);
            setRooms(roomsData);
            setBookings(bookingsData);
            setUsers(usersData);
        } catch (error) {
            console.error("Error loading data:", error);
        }
    };

    // Auth functions
    const login = async (email, password) => {
        const result = await firebaseAuth.login(email, password);

        if (result.success) {
            setCurrentUser(result.user);
            await loadData();
        }

        return result;
    };

    const signup = async (email, password, name, phone) => {
        const result = await firebaseAuth.signup(email, password, name, phone);

        if (result.success) {
            setCurrentUser(result.user);
            await loadData();
        }

        return result;
    };

    const logout = async () => {
        await firebaseAuth.logout();
        setCurrentUser(null);
        setHotels([]);
        setRooms([]);
        setBookings([]);
        setUsers([]);
    };

    // Hotel functions
    const addHotel = async (hotelData) => {
        try {
            const newHotel = await hotelService.add(hotelData);
            setHotels([...hotels, newHotel]);
            return newHotel;
        } catch (error) {
            console.error("Error adding hotel:", error);
            throw error;
        }
    };

    const updateHotel = async (hotelId, hotelData) => {
        try {
            await hotelService.update(hotelId, hotelData);
            const updatedHotels = hotels.map(h =>
                h.id === hotelId ? { ...h, ...hotelData } : h
            );
            setHotels(updatedHotels);
        } catch (error) {
            console.error("Error updating hotel:", error);
            throw error;
        }
    };

    const deleteHotel = async (hotelId) => {
        try {
            await hotelService.delete(hotelId);
            const updatedHotels = hotels.filter(h => h.id !== hotelId);
            setHotels(updatedHotels);

            // Also delete associated rooms
            const hotelRooms = rooms.filter(r => r.hotelId === hotelId);
            for (const room of hotelRooms) {
                await roomService.delete(room.id);
            }
            const updatedRooms = rooms.filter(r => r.hotelId !== hotelId);
            setRooms(updatedRooms);
        } catch (error) {
            console.error("Error deleting hotel:", error);
            throw error;
        }
    };

    // Room functions
    const addRoom = async (roomData) => {
        try {
            const newRoom = await roomService.add(roomData);
            setRooms([...rooms, newRoom]);
            return newRoom;
        } catch (error) {
            console.error("Error adding room:", error);
            throw error;
        }
    };

    const updateRoom = async (roomId, roomData) => {
        try {
            await roomService.update(roomId, roomData);
            const updatedRooms = rooms.map(r =>
                r.id === roomId ? { ...r, ...roomData } : r
            );
            setRooms(updatedRooms);
        } catch (error) {
            console.error("Error updating room:", error);
            throw error;
        }
    };

    const deleteRoom = async (roomId) => {
        try {
            await roomService.delete(roomId);
            const updatedRooms = rooms.filter(r => r.id !== roomId);
            setRooms(updatedRooms);
        } catch (error) {
            console.error("Error deleting room:", error);
            throw error;
        }
    };

    // Booking functions
    const createBooking = async (bookingData) => {
        try {
            const bookingWithUser = {
                ...bookingData,
                userId: currentUser.id
            };
            const newBooking = await bookingService.create(bookingWithUser);
            setBookings([...bookings, newBooking]);
            return newBooking;
        } catch (error) {
            console.error("Error creating booking:", error);
            throw error;
        }
    };

    const getUserBookings = () => {
        return bookings.filter(b => b.userId === currentUser?.id);
    };

    const getHotelRooms = (hotelId) => {
        return rooms.filter(r => r.hotelId === hotelId);
    };

    const value = {
        currentUser,
        hotels,
        rooms,
        bookings,
        users,
        loading,
        login,
        signup,
        logout,
        addHotel,
        updateHotel,
        deleteHotel,
        addRoom,
        updateRoom,
        deleteRoom,
        createBooking,
        getUserBookings,
        getHotelRooms,
        loadData
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
