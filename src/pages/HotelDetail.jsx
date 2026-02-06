import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/helpers';
import './HotelDetail.css';

const HotelDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { hotels, getHotelRooms } = useApp();

    const hotel = hotels.find(h => h.id === id);
    const rooms = getHotelRooms(id);

    if (!hotel) {
        return (
            <div className="page-wrapper">
                <div className="page-header">
                    <button className="back-btn" onClick={() => navigate(-1)}>←</button>
                    <h1 className="page-title">Hotel Not Found</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper hotel-detail-page">
            {/* Hotel Image */}
            <div className="detail-image-container">
                <img src={hotel.image} alt={hotel.name} className="detail-image" />
                <button className="back-btn-float" onClick={() => navigate(-1)}>
                    ←
                </button>
                <div className="detail-rating-float">
                    ⭐ {hotel.rating}
                </div>
            </div>

            {/* Hotel Info */}
            <div className="detail-content">
                <div className="detail-header">
                    <h1 className="detail-title">{hotel.name}</h1>
                    <p className="detail-location">📍 {hotel.location}</p>
                </div>

                {/* Description */}
                <div className="detail-section">
                    <h2 className="section-title">About</h2>
                    <p className="detail-description">{hotel.description}</p>
                </div>

                {/* Amenities */}
                <div className="detail-section">
                    <h2 className="section-title">Amenities</h2>
                    <div className="amenities-grid">
                        {hotel.amenities.map((amenity, index) => (
                            <div key={index} className="amenity-item">
                                <span className="amenity-icon">✓</span>
                                <span>{amenity}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Rooms */}
                <div className="detail-section">
                    <h2 className="section-title">Available Rooms</h2>
                    <div className="rooms-list">
                        {rooms.length > 0 ? (
                            rooms.map(room => (
                                <div key={room.id} className="room-card">
                                    <img src={room.image} alt={room.type} className="room-image" />
                                    <div className="room-info">
                                        <h3 className="room-type">{room.type}</h3>
                                        <p className="room-description">{room.description}</p>

                                        <div className="room-details">
                                            <span className="room-detail-item">
                                                🛏️ {room.bedType}
                                            </span>
                                            <span className="room-detail-item">
                                                📐 {room.size}
                                            </span>
                                            <span className="room-detail-item">
                                                👥 Up to {room.maxGuests} guests
                                            </span>
                                        </div>

                                        <div className="room-footer">
                                            <div className="room-price">
                                                <span className="room-price-value">{formatPrice(room.price)}</span>
                                                <span className="room-price-label">/night</span>
                                            </div>
                                            <button
                                                className="btn btn-primary btn-small"
                                                onClick={() => navigate(`/booking/${room.id}`)}
                                            >
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-muted text-center">No rooms available</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetail;
