import React, { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import './GenericPage.css';

function ReportsPage() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/dashboard/activities', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setActivities(data);
                }
            } catch (error) {
                console.error('Error fetching activities:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    return (
        <DashboardLayout user={user} onLogout={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }}>
            <div className="page-container fade-in">
                <div className="page-header" style={{ borderLeft: '4px solid #0abfed' }}>
                    <div className="page-icon" style={{ color: '#0abfed', background: '#0abfed15' }}>
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                            <path d="M14 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H14C15.1 16 16 15.1 16 14V2C16 0.9 15.1 0 14 0ZM5 12H3V7H5V12ZM9 12H7V4H9V12ZM13 12H11V9H13V12Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="page-title">Report Centre</h1>
                </div>

                <div className="page-content">
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Recent System Activities</h3>
                        {loading ? <p>Loading reports...</p> : (
                            <div className="activity-list">
                                {activities.map(activity => (
                                    <div key={activity.id} style={{
                                        display: 'flex',
                                        gap: '1rem',
                                        padding: '1rem',
                                        borderBottom: '1px solid #f3f4f6',
                                        alignItems: 'flex-start'
                                    }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: `${activity.color}15`,
                                            color: activity.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            <span style={{ fontSize: '1.2rem' }}>•</span>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ margin: '0 0 0.25rem 0', color: '#111827', fontSize: '1rem' }}>{activity.title}</h4>
                                            <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>{activity.description}</p>
                                            <span style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem', display: 'block' }}>
                                                {new Date(activity.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        <div style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '9999px',
                                            background: '#f3f4f6',
                                            color: '#4b5563',
                                            fontSize: '0.75rem',
                                            fontWeight: '500',
                                            textTransform: 'uppercase'
                                        }}>
                                            {activity.type}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

export default ReportsPage;
