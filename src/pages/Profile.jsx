import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Profile.css';

const Profile = () => {
    const navigate = useNavigate();
    const { currentUser, logout, getUserBookings } = useApp();
    const bookings = getUserBookings();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/')}>←</button>
                <h1 className="page-title">Profile</h1>
            </div>

            <div className="content">
                {/* Profile Card */}
                <div className="profile-card">
                    <div className="profile-avatar">
                        {currentUser?.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <h2 className="profile-name">{currentUser?.name || 'User'}</h2>
                    <p className="profile-email">{currentUser?.email || ''}</p>
                    {currentUser?.phone && (
                        <p className="profile-phone">📱 {currentUser.phone}</p>
                    )}
                    <span className="badge badge-info">{currentUser?.role || 'user'}</span>
                </div>

                {/* Stats */}
                <div className="profile-stats">
                    <div className="stat-item">
                        <div className="stat-icon">📋</div>
                        <div className="stat-content">
                            <div className="stat-number">{bookings.length}</div>
                            <div className="stat-label">Total Bookings</div>
                        </div>
                    </div>
                </div>

                {/* Menu Options */}
                <div className="profile-menu">
                    <div className="menu-item" onClick={() => navigate('/my-bookings')}>
                        <span className="menu-item-icon">📋</span>
                        <span className="menu-item-label">My Bookings</span>
                        <span className="menu-item-arrow">→</span>
                    </div>

                    {currentUser?.role === 'admin' && (
                        <div className="menu-item" onClick={() => navigate('/admin')}>
                            <span className="menu-item-icon">⚙️</span>
                            <span className="menu-item-label">Admin Dashboard</span>
                            <span className="menu-item-arrow">→</span>
                        </div>
                    )}

                    <div className="menu-item menu-item-danger" onClick={handleLogout}>
                        <span className="menu-item-icon">🚪</span>
                        <span className="menu-item-label">Logout</span>
                        <span className="menu-item-arrow">→</span>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="bottom-nav">
                <div className="nav-item" onClick={() => navigate('/')}>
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
                <div className="nav-item active">
                    <span className="nav-icon">👤</span>
                    <span>Profile</span>
                </div>
            </div>
        </div>
    );
};

export default Profile;
