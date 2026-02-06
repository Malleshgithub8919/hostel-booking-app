import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { currentUser, hotels, rooms, bookings, users, logout } = useApp();

    if (!currentUser || currentUser.role !== 'admin') {
        navigate('/login');
        return null;
    }

    const stats = [
        {
            icon: '🏨',
            label: 'Total Hotels',
            value: hotels.length,
            color: '#2563eb'
        },
        {
            icon: '🛏️',
            label: 'Total Rooms',
            value: rooms.length,
            color: '#10b981'
        },
        {
            icon: '📋',
            label: 'Total Bookings',
            value: bookings.length,
            color: '#f59e0b'
        },
        {
            icon: '👥',
            label: 'Total Users',
            value: users.filter(u => u.role !== 'admin').length,
            color: '#ef4444'
        }
    ];

    const menuItems = [
        {
            icon: '🏨',
            label: 'Manage Hotels',
            path: '/admin/hotels',
            color: '#2563eb'
        },
        {
            icon: '🛏️',
            label: 'Manage Rooms',
            path: '/admin/rooms',
            color: '#10b981'
        },
        {
            icon: '📋',
            label: 'View Bookings',
            path: '/admin/bookings',
            color: '#f59e0b'
        },
        {
            icon: '👥',
            label: 'View Users',
            path: '/admin/users',
            color: '#ef4444'
        }
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="page-wrapper admin-page">
            <div className="admin-header">
                <div className="admin-header-content">
                    <h1 className="admin-title">Admin Dashboard</h1>
                    <p className="admin-subtitle">Welcome back, {currentUser.name}</p>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    🚪
                </button>
            </div>

            <div className="content">
                {/* Stats Grid */}
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-card"
                            style={{ borderLeftColor: stat.color }}
                        >
                            <div className="stat-icon" style={{ color: stat.color }}>
                                {stat.icon}
                            </div>
                            <div className="stat-content">
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="admin-menu">
                    <h2 className="section-title">Management</h2>
                    <div className="menu-grid">
                        {menuItems.map((item, index) => (
                            <div
                                key={index}
                                className="menu-card"
                                onClick={() => navigate(item.path)}
                            >
                                <div className="menu-icon" style={{ backgroundColor: item.color }}>
                                    {item.icon}
                                </div>
                                <div className="menu-label">{item.label}</div>
                                <div className="menu-arrow">→</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Bookings */}
                {bookings.length > 0 && (
                    <div className="admin-section">
                        <h2 className="section-title">Recent Bookings</h2>
                        <div className="recent-bookings">
                            {bookings.slice(-5).reverse().map(booking => (
                                <div key={booking.id} className="recent-booking-item">
                                    <div className="recent-booking-info">
                                        <div className="recent-booking-hotel">{booking.hotelName}</div>
                                        <div className="recent-booking-guest">{booking.guestName}</div>
                                    </div>
                                    <div className="badge badge-success">{booking.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
