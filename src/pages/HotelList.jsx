import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/helpers';
import './HotelList.css';

const HotelList = () => {
    const navigate = useNavigate();
    const { hotels, currentUser, logout } = useApp();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="page-wrapper">
            {/* Header */}
            <div className="hotel-list-header">
                <div className="header-top">
                    <div>
                        <h1 className="header-title">Discover Hotels</h1>
                        <p className="header-subtitle">Find your perfect stay</p>
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>
                        🚪
                    </button>
                </div>

                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search hotels, locations..."
                        className="search-input"
                    />
                </div>
            </div>

            {/* Hotels Grid */}
            <div className="content">
                <div className="hotels-grid">
                    {hotels.map(hotel => (
                        <div
                            key={hotel.id}
                            className="hotel-card"
                            onClick={() => navigate(`/hotel/${hotel.id}`)}
                        >
                            <div className="hotel-image-container">
                                <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    className="hotel-image"
                                />
                                <div className="hotel-rating">
                                    ⭐ {hotel.rating}
                                </div>
                            </div>

                            <div className="hotel-info">
                                <h3 className="hotel-name">{hotel.name}</h3>
                                <p className="hotel-location">📍 {hotel.location}</p>

                                <div className="hotel-amenities">
                                    {hotel.amenities.slice(0, 3).map((amenity, index) => (
                                        <span key={index} className="amenity-tag">
                                            {amenity}
                                        </span>
                                    ))}
                                    {hotel.amenities.length > 3 && (
                                        <span className="amenity-tag">+{hotel.amenities.length - 3}</span>
                                    )}
                                </div>

                                <div className="hotel-footer">
                                    <div className="hotel-price">
                                        <span className="price-label">From</span>
                                        <span className="price-value">{formatPrice(hotel.startingPrice)}</span>
                                        <span className="price-label">/night</span>
                                    </div>
                                    <button className="view-btn">View →</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="bottom-nav">
                <div className="nav-item active">
                    <span className="nav-icon">🏠</span>
                    <span>Home</span>
                </div>
                <div className="nav-item" onClick={() => navigate('/my-bookings')}>
                    <span className="nav-icon">📋</span>
                    <span>Bookings</span>
                </div>
                <div className="nav-item">
                    <span className="nav-icon">💖</span>
                    <span>Saved</span>
                </div>
                <div className="nav-item" onClick={() => navigate('/profile')}>
                    <span className="nav-icon">👤</span>
                    <span>Profile</span>
                </div>
            </div>
        </div>
    );
};

export default HotelList;
