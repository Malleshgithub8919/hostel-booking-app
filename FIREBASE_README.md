# Hotel Booking App - Firebase Integration

## 🔥 Firebase Configuration

This application now uses **Firebase** for:
- **Authentication**: User signup and login
- **Firestore Database**: Hotels, rooms, bookings, and user data
- **Real-time Data**: Automatic syncing across devices

## 📋 Firebase Setup Instructions

### 1. Firebase Console Setup

The app is already configured with your Firebase project:
- **Project**: hotel-booking-d400e
- **Project ID**: hotel-booking-d400e

### 2. Enable Firebase Services

Go to [Firebase Console](https://console.firebase.google.com/project/hotel-booking-d400e) and enable:

#### **Authentication**
1. Go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. **Save**

#### **Firestore Database**
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select your preferred location
5. Click **Enable**

### 3. Firestore Security Rules (Important!)

After creating the database, update security rules:

Go to **Firestore Database** → **Rules** and replace with:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Hotels collection
    match /hotels/{hotelId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Rooms collection
    match /rooms/{roomId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
\`\`\`

### 4. Create Admin User

To create an admin user:

1. **Sign up** through the app with a new account
2. Go to **Firestore Database** in Firebase Console
3. Find the `users` collection
4. Locate your user document
5. Edit the document and change `role: "user"` to `role: "admin"`
6. **Save**

Now when you log in, you'll have admin access!

## 🚀 Running the Application

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open application**:
   - Navigate to `http://localhost:5173`
   - **Create a new account** to get started
   - The app will automatically initialize with sample hotels and rooms

## 📱 Features

### User Features:
- ✅ Sign up / Login with email and password
- ✅ Browse hotels
- ✅ View hotel details and available rooms
- ✅ Book rooms with date selection
- ✅ Dummy payment flow
- ✅ View booking history
- ✅ User profile

### Admin Features:
- ✅ Admin dashboard with statistics
- ✅ Add / Edit / Delete hotels
- ✅ Add / Edit / Delete rooms
- ✅ View all bookings
- ✅ View all users

## 🔒 Data Structure

### Collections in Firestore:

#### `users`
\`\`\`javascript
{
  id: string (auto-generated),
  email: string,
  name: string,
  role: 'user' | 'admin',
  createdAt: timestamp
}
\`\`\`

#### `hotels`
\`\`\`javascript
{
  id: string (auto-generated),
  name: string,
  location: string,
  description: string,
  image: string (URL),
  rating: number,
  amenities: string[],
  startingPrice: number,
  createdAt: timestamp
}
\`\`\`

#### `rooms`
\`\`\`javascript
{
  id: string (auto-generated),
  hotelId: string,
  type: string,
  description: string,
  price: number,
  maxGuests: number,
  size: string,
  bedType: string,
  image: string (URL),
  createdAt: timestamp
}
\`\`\`

#### `bookings`
\`\`\`javascript
{
  id: string (auto-generated),
  userId: string,
  hotelId: string,
  hotelName: string,
  roomId: string,
  roomType: string,
  checkIn: string (date),
  checkOut: string (date),
  nights: number,
  guests: number,
  totalPrice: number,
  guestName: string,
  guestEmail: string,
  guestPhone: string,
  status: 'confirmed',
  bookingDate: timestamp
}
\`\`\`

## ⚠️ Important Notes

1. **Internet Connection Required**: The app now requires an active internet connection to work
2. **Test Mode**: Firestore is in test mode - update security rules for production
3. **Initial Data**: Sample hotels and rooms are automatically added on first run
4. **Admin Access**: Manually set user role to 'admin' in Firestore to access admin features

## 🛠️ Troubleshooting

### "Permission Denied" Errors
- Make sure you've enabled Firestore in test mode
- Check that authentication is enabled
- Verify security rules are set correctly

### "No Hotels Showing"
- Check browser console for errors
- Verify Firestore initialization
- Refresh the page to trigger data initialization

### "Can't Access Admin Panel"
- Make sure you've set your user's role to 'admin' in Firestore
- Log out and log back in after changing the role

## 📞 Support

If you encounter any issues, check:
1. Firebase Console for error logs
2. Browser console for JavaScript errors
3. Network tab for failed requests

---

Built with ❤️ using React + Firebase
