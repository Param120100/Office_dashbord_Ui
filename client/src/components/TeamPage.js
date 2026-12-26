import React, { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import TeamMembers from './TeamMembers';
import './TeamMembers.css'; // Reuse existing styles

function TeamPage() {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchTeam = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/dashboard/team', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setTeam(data);
                }
            } catch (error) {
                console.error('Error fetching team:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTeam();
    }, []);

    return (
        <DashboardLayout user={user} onLogout={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }}>
            <div className="page-container fade-in">
                <div className="page-header" style={{ borderLeft: '4px solid #10b981' }}>
                    <div className="page-icon" style={{ color: '#10b981', background: '#10b98115' }}>
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                            <path d="M13 6C13 7.66 11.66 9 10 9C8.34 9 7 7.66 7 6C7 4.34 8.34 3 10 3C11.66 3 13 4.34 13 6ZM5 10C5 11.66 3.66 13 2 13C0.34 13 -1 11.66 -1 10C-1 8.34 0.34 7 2 7C3.66 7 5 8.34 5 10ZM21 10C21 11.66 19.66 13 18 13C16.34 13 15 11.66 15 10C15 8.34 16.34 7 18 7C19.66 7 21 8.34 21 10ZM10 10C12.67 10 18 11.34 18 14V17H2V14C2 11.34 7.33 10 10 10Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="page-title">Team Directory</h1>
                </div>

                <div className="page-content">
                    {loading ? <p>Loading team...</p> : <TeamMembers team={team} />}
                </div>
            </div>
        </DashboardLayout>
    );
}

export default TeamPage;
