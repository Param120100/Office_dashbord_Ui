import React from 'react';
import DashboardLayout from './DashboardLayout';

function GenericPage({ title, icon, color, children, onLogout }) {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <DashboardLayout user={user} onLogout={onLogout}>
            <div className="page-container fade-in">
                <div className="page-header" style={{ borderLeft: `4px solid ${color || '#0070f3'}` }}>
                    <div className="page-icon" style={{ color: color || '#0070f3', background: `${color}15` || '#0070f315' }}>
                        {icon}
                    </div>
                    <h1 className="page-title">{title}</h1>
                </div>
                <div className="page-content">
                    {children || (
                        <div className="placeholder-content">
                            <div className="placeholder-illustration">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke={color || '#0070f3'} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="3" y1="9" x2="21" y2="9"></line>
                                    <line x1="9" y1="21" x2="9" y2="9"></line>
                                </svg>
                            </div>
                            <h2>{title}</h2>
                            <p>This module is currently under development. Check back soon for updates!</p>
                            <button className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                Return to Dashboard
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}

export default GenericPage;
