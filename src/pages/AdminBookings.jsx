import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatPrice, formatDate } from '../utils/helpers';
import './AdminBookings.css';

const AdminBookings = () => {
    const navigate = useNavigate();
    const { bookings, users } = useApp();

    const getUserName = (userId) => {
        const user = users.find(u => u.id === userId);
        return user ? user.name : 'Unknown User';
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/admin')}>←</button>
                <h1 className="page-title">All Bookings</h1>
            </div>

            <div className="content">
                {bookings.length > 0 ? (
                    <div className="admin-bookings-list">
                        {bookings.map(booking => (
                            <div key={booking.id} className="admin-booking-card">
                                <div className="admin-booking-header">
                                    <span className="badge badge-success">{booking.status}</span>
                                    <span className="admin-booking-id">#{booking.id.slice(-8)}</span>
                                </div>

                                <h3 className="admin-booking-hotel">{booking.hotelName}</h3>
                                <p className="admin-booking-room">{booking.roomType}</p>

                                <div className="admin-booking-details">
                                    <div className="admin-booking-row">
                                        <span className="label">Guest:</span>
                                        <span className="value">{booking.guestName}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Email:</span>
                                        <span className="value">{booking.guestEmail}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Phone:</span>
                                        <span className="value">{booking.guestPhone}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Check-in:</span>
                                        <span className="value">{formatDate(booking.checkIn)}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Check-out:</span>
                                        <span className="value">{formatDate(booking.checkOut)}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Nights:</span>
                                        <span className="value">{booking.nights}</span>
                                    </div>
                                    <div className="admin-booking-row">
                                        <span className="label">Guests:</span>
                                        <span className="value">{booking.guests}</span>
                                    </div>
                                    <div className="admin-booking-row admin-booking-total">
                                        <span className="label">Total:</span>
                                        <span className="value">{formatPrice(booking.totalPrice)}</span>
                                    </div>
                                </div>

                                <div className="admin-booking-footer">
                                    <span className="booking-date-small">
                                        Booked on {formatDate(booking.bookingDate)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">📋</div>
                        <h3 className="empty-title">No Bookings Yet</h3>
                        <p className="empty-text">There are no bookings in the system.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminBookings;
