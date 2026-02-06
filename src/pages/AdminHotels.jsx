import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AdminHotels.css';

const AdminHotels = () => {
    const navigate = useNavigate();
    const { hotels, addHotel, updateHotel, deleteHotel } = useApp();
    const [showForm, setShowForm] = useState(false);
    const [editingHotel, setEditingHotel] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: '',
        image: '',
        rating: '4.5',
        amenities: '',
        startingPrice: ''
    });

    const resetForm = () => {
        setFormData({
            name: '',
            location: '',
            description: '',
            image: '',
            rating: '4.5',
            amenities: '',
            startingPrice: ''
        });
        setEditingHotel(null);
        setShowForm(false);
    };

    const handleEdit = (hotel) => {
        setEditingHotel(hotel);
        setFormData({
            name: hotel.name,
            location: hotel.location,
            description: hotel.description,
            image: hotel.image,
            rating: hotel.rating.toString(),
            amenities: hotel.amenities.join(', '),
            startingPrice: hotel.startingPrice.toString()
        });
        setShowForm(true);
    };

    const handleDelete = (hotelId) => {
        if (window.confirm('Are you sure you want to delete this hotel? This will also delete all associated rooms.')) {
            deleteHotel(hotelId);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const hotelData = {
            name: formData.name,
            location: formData.location,
            description: formData.description,
            image: formData.image,
            rating: parseFloat(formData.rating),
            amenities: formData.amenities.split(',').map(a => a.trim()),
            startingPrice: parseFloat(formData.startingPrice)
        };

        if (editingHotel) {
            updateHotel(editingHotel.id, hotelData);
        } else {
            addHotel(hotelData);
        }

        resetForm();
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate('/admin')}>←</button>
                <h1 className="page-title">Manage Hotels</h1>
            </div>

            <div className="content">
                <button
                    className="btn btn-primary btn-full mb-lg"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Cancel' : '+ Add New Hotel'}
                </button>

                {showForm && (
                    <form className="admin-form" onSubmit={handleSubmit}>
                        <h3 className="form-section-title">
                            {editingHotel ? 'Edit Hotel' : 'Add New Hotel'}
                        </h3>

                        <div className="form-group">
                            <label className="form-label">Hotel Name</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea
                                className="input"
                                rows="4"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                                placeholder="https://example.com/image.jpg"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Rating (1-5)</label>
                            <input
                                type="number"
                                className="input"
                                value={formData.rating}
                                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                                min="1"
                                max="5"
                                step="0.1"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Amenities (comma separated)</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.amenities}
                                onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                                placeholder="WiFi, Pool, Gym, Restaurant"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Starting Price ($)</label>
                            <input
                                type="number"
                                className="input"
                                value={formData.startingPrice}
                                onChange={(e) => setFormData({ ...formData, startingPrice: e.target.value })}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-success btn-full">
                                {editingHotel ? 'Update Hotel' : 'Add Hotel'}
                            </button>
                            {editingHotel && (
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
                    {hotels.map(hotel => (
                        <div key={hotel.id} className="hotel-admin-card">
                            <img src={hotel.image} alt={hotel.name} className="hotel-admin-image" />
                            <div className="hotel-admin-info">
                                <h3 className="hotel-admin-name">{hotel.name}</h3>
                                <p className="hotel-admin-location">📍 {hotel.location}</p>
                                <p className="hotel-admin-price">From ${hotel.startingPrice}/night</p>
                            </div>
                            <div className="hotel-admin-actions">
                                <button
                                    className="btn-icon btn-icon-edit"
                                    onClick={() => handleEdit(hotel)}
                                    title="Edit"
                                >
                                    ✏️
                                </button>
                                <button
                                    className="btn-icon btn-icon-delete"
                                    onClick={() => handleDelete(hotel.id)}
                                    title="Delete"
                                >
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminHotels;
