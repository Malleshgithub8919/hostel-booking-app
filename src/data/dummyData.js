// Dummy data for the hotel booking app

export const initialHotels = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'New York, USA',
    description: 'Experience luxury at its finest with breathtaking city views and world-class amenities. Located in the heart of Manhattan with easy access to all major attractions.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    rating: 4.8,
    amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Spa', 'Parking', 'Room Service', '24/7 Reception'],
    startingPrice: 199
  },
  {
    id: '2',
    name: 'Seaside Resort & Spa',
    location: 'Miami Beach, Florida',
    description: 'Relax in paradise with our beachfront resort featuring pristine white sand beaches and crystal-clear waters. Perfect for a tropical getaway.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    rating: 4.7,
    amenities: ['WiFi', 'Beach Access', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Water Sports'],
    startingPrice: 249
  },
  {
    id: '3',
    name: 'Mountain View Lodge',
    location: 'Aspen, Colorado',
    description: 'Cozy mountain retreat with stunning alpine views. Perfect for skiing in winter and hiking in summer. Enjoy rustic elegance and modern comfort.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    rating: 4.6,
    amenities: ['WiFi', 'Fireplace', 'Ski Storage', 'Restaurant', 'Bar', 'Parking'],
    startingPrice: 179
  },
  {
    id: '4',
    name: 'Urban Boutique Hotel',
    location: 'San Francisco, California',
    description: 'Modern boutique hotel in the heart of the city. Stylish rooms with contemporary design and all the amenities for business or leisure travelers.',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
    rating: 4.5,
    amenities: ['WiFi', 'Gym', 'Restaurant', 'Business Center', 'Rooftop Bar'],
    startingPrice: 159
  },
  {
    id: '5',
    name: 'Tropical Paradise Resort',
    location: 'Bali, Indonesia',
    description: 'Escape to our tropical oasis surrounded by lush gardens and infinity pools. Experience authentic Balinese hospitality and tranquility.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    rating: 4.9,
    amenities: ['WiFi', 'Pool', 'Spa', 'Yoga Studio', 'Restaurant', 'Beach Shuttle', 'Garden'],
    startingPrice: 129
  },
  {
    id: '6',
    name: 'Historic Downtown Inn',
    location: 'Boston, Massachusetts',
    description: 'Charming historic hotel with modern amenities. Walking distance to Freedom Trail and all major downtown attractions. Perfect blend of old and new.',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
    rating: 4.4,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Parking', 'Concierge'],
    startingPrice: 139
  }
];

export const initialRooms = [
  // Grand Plaza Hotel rooms
  {
    id: 'r1',
    hotelId: '1',
    type: 'Deluxe King Room',
    description: 'Spacious room with king-size bed, city view, and luxury amenities',
    price: 199,
    maxGuests: 2,
    size: '350 sq ft',
    bedType: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
  },
  {
    id: 'r2',
    hotelId: '1',
    type: 'Executive Suite',
    description: 'Premium suite with separate living area, panoramic views, and exclusive access to executive lounge',
    price: 349,
    maxGuests: 3,
    size: '600 sq ft',
    bedType: '1 King Bed + Sofa Bed',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'
  },
  {
    id: 'r3',
    hotelId: '1',
    type: 'Twin Standard Room',
    description: 'Comfortable room with two twin beds, perfect for friends or colleagues',
    price: 179,
    maxGuests: 2,
    size: '300 sq ft',
    bedType: '2 Twin Beds',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800'
  },
  // Seaside Resort rooms
  {
    id: 'r4',
    hotelId: '2',
    type: 'Ocean View Room',
    description: 'Beautiful room with direct ocean views and private balcony',
    price: 249,
    maxGuests: 2,
    size: '400 sq ft',
    bedType: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
  },
  {
    id: 'r5',
    hotelId: '2',
    type: 'Beach Villa',
    description: 'Luxury villa with direct beach access, private pool, and outdoor shower',
    price: 499,
    maxGuests: 4,
    size: '1200 sq ft',
    bedType: '2 King Beds',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'
  },
  // Mountain View Lodge rooms
  {
    id: 'r6',
    hotelId: '3',
    type: 'Mountain View Room',
    description: 'Cozy room with spectacular mountain views and fireplace',
    price: 179,
    maxGuests: 2,
    size: '350 sq ft',
    bedType: '1 Queen Bed',
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800'
  },
  {
    id: 'r7',
    hotelId: '3',
    type: 'Family Suite',
    description: 'Large suite perfect for families with separate sleeping areas',
    price: 279,
    maxGuests: 5,
    size: '700 sq ft',
    bedType: '1 King + 2 Twin Beds',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'
  },
  // Urban Boutique rooms
  {
    id: 'r8',
    hotelId: '4',
    type: 'Modern Studio',
    description: 'Contemporary studio with sleek design and city views',
    price: 159,
    maxGuests: 2,
    size: '320 sq ft',
    bedType: '1 Queen Bed',
    image: 'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=800'
  },
  {
    id: 'r9',
    hotelId: '4',
    type: 'Penthouse Suite',
    description: 'Luxurious penthouse with rooftop terrace and stunning skyline views',
    price: 399,
    maxGuests: 3,
    size: '800 sq ft',
    bedType: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800'
  },
  // Tropical Paradise rooms
  {
    id: 'r10',
    hotelId: '5',
    type: 'Garden View Room',
    description: 'Peaceful room overlooking tropical gardens with outdoor seating',
    price: 129,
    maxGuests: 2,
    size: '380 sq ft',
    bedType: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1631049552240-59c37f449fce?w=800'
  },
  {
    id: 'r11',
    hotelId: '5',
    type: 'Pool Villa',
    description: 'Private villa with infinity pool and gazebo, surrounded by nature',
    price: 299,
    maxGuests: 3,
    size: '900 sq ft',
    bedType: '1 King Bed + Day Bed',
    image: 'https://images.unsplash.com/photo-1570213489059-0aac6626cade?w=800'
  },
  // Historic Downtown Inn rooms
  {
    id: 'r12',
    hotelId: '6',
    type: 'Classic Room',
    description: 'Charming room with historic details and modern comforts',
    price: 139,
    maxGuests: 2,
    size: '280 sq ft',
    bedType: '1 Double Bed',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
  }
];

// Default admin credentials
export const defaultAdmin = {
  id: 'admin1',
  email: 'admin@hotel.com',
  password: 'admin123',
  name: 'Admin User',
  role: 'admin'
};

// Default test user
export const defaultUser = {
  id: 'user1',
  email: 'user@test.com',
  password: '123456',
  name: 'Test User',
  role: 'user'
};

// Initialize localStorage with default data
export const initializeData = () => {
  // Check if data already exists
  if (!localStorage.getItem('hotels')) {
    localStorage.setItem('hotels', JSON.stringify(initialHotels));
  }

  if (!localStorage.getItem('rooms')) {
    localStorage.setItem('rooms', JSON.stringify(initialRooms));
  }

  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([defaultAdmin, defaultUser]));
  }

  if (!localStorage.getItem('bookings')) {
    localStorage.setItem('bookings', JSON.stringify([]));
  }
};
