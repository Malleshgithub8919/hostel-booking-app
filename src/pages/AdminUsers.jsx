import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AdminUsers.css';

const AdminUsers = () => {
    const navigate = useNavigate();
    const { users } = useApp();

    const regularUsers = users.filter(u => u.role !== 'admin');

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/admin')}>←</button>
                <h1 className="page-title">All Users</h1>
            </div>

            <div className="content">
                {regularUsers.length > 0 ? (
                    <div className="users-list">
                        {regularUsers.map(user => (
                            <div key={user.id} className="user-card">
                                <div className="user-avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="user-info">
                                    <h3 className="user-name">{user.name}</h3>
                                    <p className="user-email">{user.email}</p>
                                    <span className="badge badge-info">{user.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-icon">👥</div>
                        <h3 className="empty-title">No Users Yet</h3>
                        <p className="empty-text">No users have registered yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
