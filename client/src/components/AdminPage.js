import React, { useState, useEffect } from 'react';
import './AdminPage.css';

function AdminPage() {
    const [users, setUsers] = useState([]);
    const [images, setImages] = useState([]);
    const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'user', department: '' });
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchUsers();
        fetchImages();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/users', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            }
        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchImages = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/images', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setImages(data);
            }
        } catch (err) {
            console.error('Error fetching images:', err);
        }
    };

    const handleUserSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newUser)
            });

            const data = await response.json();
            if (response.ok) {
                setSuccess('User created successfully');
                setNewUser({ username: '', email: '', password: '', role: 'user', department: '' });
                fetchUsers();
            } else {
                setError(data.message || 'Failed to create user');
            }
        } catch (err) {
            setError('Server error');
        }
    };

    const handleImageUpload = async (e) => {
        e.preventDefault();
        if (!selectedImage) return;

        const formData = new FormData();
        formData.append('image', selectedImage);

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/images', {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
                body: formData
            });

            if (response.ok) {
                setSuccess('Image uploaded successfully');
                setSelectedImage(null);
                // Reset file input
                document.getElementById('imageInput').value = '';
                fetchImages();
            } else {
                setError('Failed to upload image');
            }
        } catch (err) {
            setError('Server error during upload');
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                fetchUsers();
            }
        } catch (err) {
            console.error('Error deleting user:', err);
        }
    };

    if (loading) return <div className="loading">Loading Admin Panel...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Admin Dashboard</h1>
                <p>Manage users and content</p>
            </div>

            {error && <div className="alert error">{error}</div>}
            {success && <div className="alert success">{success}</div>}

            <div className="admin-grid">
                {/* User Management Section */}
                <div className="admin-section">
                    <h2>User Management</h2>
                    <div className="table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Department</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td><span className={`role-badge ${user.role}`}>{user.role}</span></td>
                                        <td>{user.department}</td>
                                        <td>
                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDeleteUser(user._id)}
                                                disabled={user.role === 'admin'} // Prevent deleting admins for safety
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h3>Add New User</h3>
                    <form onSubmit={handleUserSubmit} className="admin-form">
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="Username"
                                value={newUser.username}
                                onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                placeholder="Email"
                                value={newUser.email}
                                onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="password"
                                placeholder="Password"
                                value={newUser.password}
                                onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <select
                                value={newUser.role}
                                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="Department"
                                value={newUser.department}
                                onChange={e => setNewUser({ ...newUser, department: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn-primary">Create User</button>
                    </form>
                </div>

                {/* Content/Image Management Section */}
                <div className="admin-section">
                    <h2>Image Management</h2>
                    <form onSubmit={handleImageUpload} className="admin-form">
                        <div className="form-group">
                            <label htmlFor="imageInput" className="file-upload-label">
                                Choose Image
                            </label>
                            <input
                                id="imageInput"
                                type="file"
                                accept="image/*"
                                onChange={e => setSelectedImage(e.target.files[0])}
                            />
                            {selectedImage && <span className="file-name">{selectedImage.name}</span>}
                        </div>
                        <button type="submit" className="btn-primary" disabled={!selectedImage}>
                            Upload Image
                        </button>
                    </form>

                    <div className="image-list">
                        <h3>Uploaded Images</h3>
                        {images.length === 0 ? <p>No images uploaded.</p> : (
                            <ul className="file-list">
                                {images.map(img => (
                                    <li key={img._id}>
                                        <span className="file-icon">🖼️</span>
                                        <span className="file-info">{img.name}</span>
                                        <span className="file-date">{new Date(img.createdAt).toLocaleDateString()}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPage;
