import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatPrice, calculateNights, getTodayDate, getTomorrowDate } from '../utils/helpers';
import './Booking.css';

const Booking = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const { rooms, hotels, currentUser, createBooking } = useApp();

    const room = rooms.find(r => r.id === roomId);
    const hotel = room ? hotels.find(h => h.id === room.hotelId) : null;

    const [bookingData, setBookingData] = useState({
        checkIn: getTodayDate(),
        checkOut: getTomorrowDate(),
        guests: 1,
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: ''
    });

    const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success

    if (!room || !hotel) {
        return (
            <div className="page-wrapper">
                <div className="page-header">
                    <button className="back-btn" onClick={() => navigate(-1)}>←</button>
                    <h1 className="page-title">Room Not Found</h1>
                </div>
            </div>
        );
    }

    const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
    const totalPrice = nights * room.price;

    const handleChange = (e) => {
        setBookingData({
            ...bookingData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmitDetails = (e) => {
        e.preventDefault();
        if (nights < 1) {
            alert('Please select valid check-in and check-out dates');
            return;
        }
        setStep(2);
    };

    const handlePayment = (e) => {
        e.preventDefault();
        const paymentAmount = parseFloat(e.target.amount.value);

        if (paymentAmount === totalPrice) {
            // Create booking
            const booking = {
                hotelId: hotel.id,
                hotelName: hotel.name,
                roomId: room.id,
                roomType: room.type,
                checkIn: bookingData.checkIn,
                checkOut: bookingData.checkOut,
                nights,
                guests: bookingData.guests,
                totalPrice,
                guestName: bookingData.name,
                guestEmail: bookingData.email,
                guestPhone: bookingData.phone
            };

            createBooking(booking);
            setStep(3);
        } else {
            alert(`Payment amount must be exactly ${formatPrice(totalPrice)}`);
        }
    };

    if (step === 3) {
        return (
            <div className="page-wrapper success-page">
                <div className="success-container">
                    <div className="success-icon">✓</div>
                    <h1 className="success-title">Booking Confirmed!</h1>
                    <p className="success-message">
                        Your booking has been successfully confirmed. We've sent a confirmation email to {bookingData.email}
                    </p>

                    <div className="booking-summary-card">
                        <h3 className="summary-title">Booking Summary</h3>
                        <div className="summary-row">
                            <span>Hotel:</span>
                            <span>{hotel.name}</span>
                        </div>
                        <div className="summary-row">
                            <span>Room:</span>
                            <span>{room.type}</span>
                        </div>
                        <div className="summary-row">
                            <span>Check-in:</span>
                            <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Check-out:</span>
                            <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Nights:</span>
                            <span>{nights}</span>
                        </div>
                        <div className="summary-row summary-total">
                            <span>Total:</span>
                            <span>{formatPrice(totalPrice)}</span>
                        </div>
                    </div>

                    <button
                        className="btn btn-primary btn-full"
                        onClick={() => navigate('/my-bookings')}
                    >
                        View My Bookings
                    </button>

                    <button
                        className="btn btn-secondary btn-full mt-md"
                        onClick={() => navigate('/')}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    if (step === 2) {
        return (
            <div className="page-wrapper">
                <div className="page-header">
                    <button className="back-btn" onClick={() => setStep(1)}>←</button>
                    <h1 className="page-title">Payment</h1>
                </div>

                <div className="content">
                    <div className="payment-summary">
                        <h3 className="payment-summary-title">Payment Summary</h3>
                        <div className="payment-summary-row">
                            <span>{room.type} × {nights} nights</span>
                            <span>{formatPrice(room.price * nights)}</span>
                        </div>
                        <div className="payment-summary-total">
                            <span>Total Amount</span>
                            <span>{formatPrice(totalPrice)}</span>
                        </div>
                    </div>

                    <form className="payment-form" onSubmit={handlePayment}>
                        <div className="payment-info">
                            <p className="payment-instruction">
                                This is a dummy payment. Please enter the exact amount shown above to confirm your booking.
                            </p>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Enter Payment Amount</label>
                            <input
                                type="number"
                                name="amount"
                                className="input"
                                placeholder="0.00"
                                step="0.01"
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-success btn-full">
                            Confirm Payment
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate(-1)}>←</button>
                <h1 className="page-title">Booking Details</h1>
            </div>

            <div className="content">
                {/* Room Summary */}
                <div className="booking-room-card">
                    <img src={room.image} alt={room.type} className="booking-room-image" />
                    <div className="booking-room-info">
                        <h3 className="booking-room-name">{room.type}</h3>
                        <p className="booking-hotel-name">{hotel.name}</p>
                        <p className="booking-room-price">{formatPrice(room.price)}/night</p>
                    </div>
                </div>

                {/* Booking Form */}
                <form className="booking-form" onSubmit={handleSubmitDetails}>
                    <div className="form-section">
                        <h3 className="form-section-title">Stay Details</h3>

                        <div className="date-inputs">
                            <div className="form-group">
                                <label className="form-label">Check-in</label>
                                <input
                                    type="date"
                                    name="checkIn"
                                    className="input"
                                    value={bookingData.checkIn}
                                    onChange={handleChange}
                                    min={getTodayDate()}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Check-out</label>
                                <input
                                    type="date"
                                    name="checkOut"
                                    className="input"
                                    value={bookingData.checkOut}
                                    onChange={handleChange}
                                    min={bookingData.checkIn}
                                    required
                                />
                            </div>
                        </div>

                        <div className="stay-summary">
                            <span>{nights} {nights === 1 ? 'night' : 'nights'}</span>
                            <span className="stay-total">{formatPrice(totalPrice)}</span>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Number of Guests</label>
                            <input
                                type="number"
                                name="guests"
                                className="input"
                                value={bookingData.guests}
                                onChange={handleChange}
                                min="1"
                                max={room.maxGuests}
                                required
                            />
                            <span className="form-hint">Maximum {room.maxGuests} guests</span>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Guest Information</h3>

                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="input"
                                value={bookingData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="input"
                                value={bookingData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                className="input"
                                value={bookingData.phone}
                                onChange={handleChange}
                                placeholder="+1 234 567 8900"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full">
                        Continue to Payment
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Booking;
