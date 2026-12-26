import React from 'react';
import './TeamMembers.css';

function TeamMembers({ team, onMemberAdded }) {
    const [showModal, setShowModal] = React.useState(false);
    const [formData, setFormData] = React.useState({
        name: '',
        role: '',
        email: '',
        department: ''
    });
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    const getStatusColor = (status) => {
        switch (status) {
            case 'online': return '#10b981';
            case 'away': return '#f59e0b';
            case 'offline': return '#6b7280';
            default: return '#6b7280';
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError(''); // Clear error when user types
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');

            if (!token) {
                setError('You are not logged in. Please refresh the page and try again.');
                setLoading(false);
                return;
            }

            const response = await fetch('/api/dashboard/team', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setShowModal(false);
                setFormData({ name: '', role: '', email: '', department: '' });
                if (onMemberAdded) onMemberAdded();
            } else {
                if (response.status === 401) {
                    setError('Session expired. Please refresh the page and login again.');
                } else {
                    setError(data.message || 'Failed to add member. Please try again.');
                }
            }
        } catch (error) {
            console.error('Error adding member:', error);
            setError('Network error. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="team-members">
            <div className="team-header">
                <h2 className="team-title">Team Members</h2>
                <button className="add-member-btn" onClick={() => setShowModal(true)}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    Add
                </button>
            </div>
            <div className="team-list">
                {Array.isArray(team) && team.map((member) => (
                    <div key={member.id} className="team-member">
                        <div className="member-avatar-container">
                            <div className="member-avatar">
                                {member.avatar}
                            </div>
                            <div
                                className="member-status"
                                style={{ background: getStatusColor(member.status) }}
                            ></div>
                        </div>
                        <div className="member-info">
                            <h4 className="member-name">{member.name}</h4>
                            <p className="member-role">{member.role}</p>
                        </div>
                        <button className="member-action">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M4 10C4 10.55 4.45 11 5 11C5.55 11 6 10.55 6 10C6 9.45 5.55 9 5 9C4.45 9 4 9.45 4 10ZM9 10C9 10.55 9.45 11 10 11C10.55 11 11 10.55 11 10C11 9.45 10.55 9 10 9C9.45 9 9 9.45 9 10ZM14 10C14 10.55 14.45 11 15 11C15.55 11 16 10.55 16 10C16 9.45 15.55 9 15 9C14.45 9 14 9.45 14 10Z" fill="currentColor" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Add New Team Member</h3>
                            <button className="close-modal-btn" onClick={() => setShowModal(false)}>×</button>
                        </div>
                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <input
                                    type="text"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Department</label>
                                <input
                                    type="text"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="submit-btn" disabled={loading}>
                                    {loading ? 'Adding...' : 'Add Member'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TeamMembers;
