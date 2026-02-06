import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatPrice, formatDate } from '../utils/helpers';
import './MyBookings.css';

const MyBookings = () => {
    const navigate = useNavigate();
    const { getUserBookings } = useApp();
    const bookings = getUserBookings();

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/')}>←</button>
                <h1 className="page-title">My Bookings</h1>
            </div>

            <div className="content">
                {bookings.length > 0 ? (
                    <div className="bookings-list">
                        {bookings.map(booking => (
                            <div key={booking.id} className="booking-card">
                                <div className="booking-status">
                                    <span className="badge badge-success">{booking.status}</span>
                                    <span className="booking-date-label">
                                        Booked on {formatDate(booking.bookingDate)}
                                    </span>
                                </div>

                                <h3 className="booking-hotel">{booking.hotelName}</h3>
                                <p className="booking-room-type">{booking.roomType}</p>

                                <div className="booking-details-grid">
                                    <div className="booking-detail">
                                        <span className="detail-icon">📅</span>
                                        <div className="detail-content">
                                            <span className="detail-label">Check-in</span>
                                            <span className="detail-value">{formatDate(booking.checkIn)}</span>
                                        </div>
                                    </div>

                                    <div className="booking-detail">
                                        <span className="detail-icon">📅</span>
                                        <div className="detail-content">
                                            <span className="detail-label">Check-out</span>
                                            <span className="detail-value">{formatDate(booking.checkOut)}</span>
                                        </div>
                                    </div>

                                    <div className="booking-detail">
                                        <span className="detail-icon">🌙</span>
                                        <div className="detail-content">
                                            <span className="detail-label">Nights</span>
                                            <span className="detail-value">{booking.nights}</span>
                                        </div>
                                    </div>

                                    <div className="booking-detail">
                                        <span className="detail-icon">👥</span>
                                        <div className="detail-content">
                                            <span className="detail-label">Guests</span>
                                            <span className="detail-value">{booking.guests}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="booking-footer">
                                    <div className="booking-total">
                                        <span className="total-label">Total Paid</span>
                                        <span className="total-value">{formatPrice(booking.totalPrice)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">📋</div>
                        <h3 className="empty-title">No Bookings Yet</h3>
                        <p className="empty-text">
                            You haven't made any bookings yet. Start exploring hotels and book your perfect stay!
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/')}
                        >
                            Browse Hotels
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
