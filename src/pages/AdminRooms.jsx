import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AdminHotels.css';

const AdminRooms = () => {
    const navigate = useNavigate();
    const { rooms, hotels, addRoom, updateRoom, deleteRoom } = useApp();
    const [showForm, setShowForm] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);
    const [formData, setFormData] = useState({
        hotelId: '',
        type: '',
        description: '',
        price: '',
        maxGuests: '2',
        size: '',
        bedType: '',
        image: ''
    });

    const resetForm = () => {
        setFormData({
            hotelId: '',
            type: '',
            description: '',
            price: '',
            maxGuests: '2',
            size: '',
            bedType: '',
            image: ''
        });
        setEditingRoom(null);
        setShowForm(false);
    };

    const handleEdit = (room) => {
        setEditingRoom(room);
        setFormData({
            hotelId: room.hotelId,
            type: room.type,
            description: room.description,
            price: room.price.toString(),
            maxGuests: room.maxGuests.toString(),
            size: room.size,
            bedType: room.bedType,
            image: room.image
        });
        setShowForm(true);
    };

    const handleDelete = (roomId) => {
        if (window.confirm('Are you sure you want to delete this room?')) {
            deleteRoom(roomId);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const roomData = {
            hotelId: formData.hotelId,
            type: formData.type,
            description: formData.description,
            price: parseFloat(formData.price),
            maxGuests: parseInt(formData.maxGuests),
            size: formData.size,
            bedType: formData.bedType,
            image: formData.image
        };

        if (editingRoom) {
            updateRoom(editingRoom.id, roomData);
        } else {
            addRoom(roomData);
        }

        resetForm();
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/admin')}>←</button>
                <h1 className="page-title">Manage Rooms</h1>
            </div>

            <div className="content">
                <button
                    className="btn btn-primary btn-full mb-lg"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Cancel' : '+ Add New Room'}
                </button>

                {showForm && (
                    <form className="admin-form" onSubmit={handleSubmit}>
                        <h3 className="form-section-title">
                            {editingRoom ? 'Edit Room' : 'Add New Room'}
                        </h3>

                        <div className="form-group">
                            <label className="form-label">Select Hotel</label>
                            <select
                                className="input"
                                value={formData.hotelId}
                                onChange={(e) => setFormData({ ...formData, hotelId: e.target.value })}
                                required
                            >
                                <option value="">Choose a hotel...</option>
                                {hotels.map(hotel => (
                                    <option key={hotel.id} value={hotel.id}>{hotel.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Room Type</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                placeholder="e.g., Deluxe King Room"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea
                                className="input"
                                rows="3"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Price per Night ($)</label>
                            <input
                                type="number"
                                className="input"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Max Guests</label>
                            <input
                                type="number"
                                className="input"
                                value={formData.maxGuests}
                                onChange={(e) => setFormData({ ...formData, maxGuests: e.target.value })}
                                min="1"
                                max="10"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Room Size</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.size}
                                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                                placeholder="e.g., 350 sq ft"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Bed Type</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.bedType}
                                onChange={(e) => setFormData({ ...formData, bedType: e.target.value })}
                                placeholder="e.g., 1 King Bed"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Image URL</label>
                            <input
                                type="url"
                                className="input"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-success btn-full">
                                {editingRoom ? 'Update Room' : 'Add Room'}
                            </button>
                            {editingRoom && (
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-full"
                                    onClick={resetForm}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                )}

                <div className="hotels-admin-list">
                    {rooms.map(room => {
                        const hotel = hotels.find(h => h.id === room.hotelId);
                        return (
                            <div key={room.id} className="hotel-admin-card">
                                <img src={room.image} alt={room.type} className="hotel-admin-image" />
                                <div className="hotel-admin-info">
                                    <h3 className="hotel-admin-name">{room.type}</h3>
                                    <p className="hotel-admin-location">
                                        🏨 {hotel ? hotel.name : 'Unknown Hotel'}
                                    </p>
                                    <p className="hotel-admin-price">${room.price}/night</p>
                                </div>
                                <div className="hotel-admin-actions">
                                    <button
                                        className="btn-icon btn-icon-edit"
                                        onClick={() => handleEdit(room)}
                                        title="Edit"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        className="btn-icon btn-icon-delete"
                                        onClick={() => handleDelete(room.id)}
                                        title="Delete"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AdminRooms;
