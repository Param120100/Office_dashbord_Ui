import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css'; // We'll reuse the dashboard styles

function DashboardLayout({ children, user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            onLogout();
        }
    };

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
        { path: '/analytics', label: 'Analytics', icon: 'analytics' },
        { path: '/reports', label: 'Reports', icon: 'reports' },
        { path: '/team', label: 'Team', icon: 'team' },
        { path: '/settings', label: 'Settings', icon: 'settings' },
        { path: '/admin', label: 'Admin', icon: 'admin' },
        { path: '/team-absences', label: 'Team Absences', icon: 'calendar-users' },
        { path: '/delegate-workflows', label: 'Delegate Workflows', icon: 'workflow' },
        { path: '/manage-leave', label: 'Manage Leave', icon: 'calendar-check' },
        { path: '/pay-statement', label: 'Pay Statement', icon: 'money' },
        { path: '/request-feedback', label: 'Request Feedback', icon: 'feedback' },
        { path: '/give-feedback', label: 'Give Feedback', icon: 'message' },
        { path: '/create-activity', label: 'Create Activity', icon: 'plus-square' },
        { path: '/profile', label: 'Profile', icon: 'profile' },
        { path: '/org-chart', label: 'Org Chart', icon: 'org-chart' },
        { path: '/timesheet', label: 'Time Sheet', icon: 'timesheet' },
        { path: '/pending-workflows', label: 'Pending Workflows', icon: 'pending' },
        { path: '/objectives', label: 'Objectives', icon: 'target' },
        { path: '/learning', label: 'Learning', icon: 'learning' },
        { path: '/reminders', label: 'Reminders', icon: 'reminder' },
        { path: '/favourites', label: 'Favourites', icon: 'star' },
    ];

    const getIcon = (iconType) => {
        const iconProps = { width: "20", height: "20", fill: "currentColor" };
        const iconMap = {
            'dashboard': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M8 18V12H12V18H17V10H20L10 0L0 10H3V18H8Z" />
                </svg>
            ),
            'analytics': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M16 0H4C2.9 0 2 0.9 2 2V18C2 19.1 2.9 20 4 20H16C17.1 20 18 19.1 18 18V2C18 0.9 17.1 0 16 0ZM6 16H4V8H6V16ZM11 16H9V4H11V16ZM16 16H14V11H16V16Z" />
                </svg>
            ),
            'reports': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M14 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H14C15.1 16 16 15.1 16 14V2C16 0.9 15.1 0 14 0ZM5 12H3V7H5V12ZM9 12H7V4H9V12ZM13 12H11V9H13V12Z" />
                </svg>
            ),
            'team': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M13 6C13 7.66 11.66 9 10 9C8.34 9 7 7.66 7 6C7 4.34 8.34 3 10 3C11.66 3 13 4.34 13 6ZM5 10C5 11.66 3.66 13 2 13C0.34 13 -1 11.66 -1 10C-1 8.34 0.34 7 2 7C3.66 7 5 8.34 5 10ZM21 10C21 11.66 19.66 13 18 13C16.34 13 15 11.66 15 10C15 8.34 16.34 7 18 7C19.66 7 21 8.34 21 10ZM10 10C12.67 10 18 11.34 18 14V17H2V14C2 11.34 7.33 10 10 10Z" />
                </svg>
            ),
            'settings': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M17.43 10.98C17.47 10.66 17.5 10.34 17.5 10C17.5 9.66 17.47 9.34 17.43 9.02L19.54 7.37C19.73 7.22 19.78 6.95 19.66 6.73L17.66 3.27C17.54 3.05 17.27 2.97 17.05 3.05L14.56 4.05C14.04 3.65 13.48 3.32 12.87 3.07L12.49 0.42C12.46 0.18 12.25 0 12 0H8C7.75 0 7.54 0.18 7.51 0.42L7.13 3.07C6.52 3.32 5.96 3.66 5.44 4.05L2.95 3.05C2.72 2.96 2.46 3.05 2.34 3.27L0.34 6.73C0.21 6.95 0.27 7.22 0.46 7.37L2.57 9.02C2.53 9.34 2.5 9.67 2.5 10C2.5 10.33 2.53 10.66 2.57 10.98L0.46 12.63C0.27 12.78 0.22 13.05 0.34 13.27L2.34 16.73C2.46 16.95 2.73 17.03 2.95 16.95L5.44 15.95C5.96 16.35 6.52 16.68 7.13 16.93L7.51 19.58C7.54 19.82 7.75 20 8 20H12C12.25 20 12.46 19.82 12.49 19.58L12.87 16.93C13.48 16.68 14.04 16.34 14.56 15.95L17.05 16.95C17.28 17.04 17.54 16.95 17.66 16.73L19.66 13.27C19.78 13.05 19.73 12.78 19.54 12.63L17.43 10.98ZM10 13.5C8.07 13.5 6.5 11.93 6.5 10C6.5 8.07 8.07 6.5 10 6.5C11.93 6.5 13.5 8.07 13.5 10C13.5 11.93 11.93 13.5 10 13.5Z" />
                </svg>
            ),
            'admin': (
                <svg {...iconProps} viewBox="0 0 20 20">
                    <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM10 3C11.66 3 13 4.34 13 6C13 7.66 11.66 9 10 9C8.34 9 7 7.66 7 6C7 4.34 8.34 3 10 3ZM10 17.2C7.5 17.2 5.29 15.92 4 14C4.03 12 8 10.9 10 10.9C12 10.9 15.97 12 16 14C14.71 15.92 12.5 17.2 10 17.2Z" />
                </svg>
            ),
            'calendar-users': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4ZM19 20H5V9H19V20ZM12 11C10.34 11 9 12.34 9 14C9 15.66 10.34 17 12 17C13.66 17 15 15.66 15 14C15 12.34 13.66 11 12 11Z" />
                </svg>
            ),
            'workflow': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM12 10L7 15H10V18H14V15H17L12 10Z" />
                </svg>
            ),
            'calendar-check': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM10 16L6 12L7.41 10.59L10 13.17L16.59 6.58L18 8L10 16Z" />
                </svg>
            ),
            'money': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M11.8 10.9C9.53 10.31 8.8 9.7 8.8 8.75C8.8 7.66 9.81 6.9 11.5 6.9C13.28 6.9 13.94 7.75 14 9H16.21C16.14 7.28 15.09 5.7 13 5.19V3H10V5.16C8.06 5.58 6.5 6.84 6.5 8.77C6.5 11.08 8.41 12.23 11.2 12.9C13.7 13.5 14.2 14.38 14.2 15.31C14.2 16 13.71 17.1 11.5 17.1C9.44 17.1 8.63 16.18 8.52 15H6.32C6.44 17.19 8.08 18.42 10 18.83V21H13V18.85C14.95 18.48 16.5 17.35 16.5 15.3C16.5 12.46 14.07 11.49 11.8 10.9Z" />
                </svg>
            ),
            'feedback': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16ZM11 12H13V14H11V12ZM11 5H13V10H11V5Z" />
                </svg>
            ),
            'message': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16ZM6 10H18V12H6V10ZM6 7H18V9H6V7Z" />
                </svg>
            ),
            'plus-square': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M19 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V5H19V19ZM11 17H13V13H17V11H13V7H11V11H7V13H11V17Z" />
                </svg>
            ),
            'profile': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M19 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V5H19V19ZM12 6C10.34 6 9 7.34 9 9C9 10.66 10.34 12 12 12C13.66 12 15 10.66 15 9C15 7.34 13.66 6 12 6ZM12 10C11.45 10 11 9.55 11 9C11 8.45 11.45 8 12 8C12.55 8 13 8.45 13 9C13 9.55 12.55 10 12 10ZM18 18H6V16.47C6 13.97 9.97 12.89 12 12.89C14.03 12.89 18 13.97 18 16.47V18Z" />
                </svg>
            ),
            'org-chart': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 5C13.1 5 14 4.1 14 3C14 1.9 13.1 1 12 1C10.9 1 10 1.9 10 3C10 4.1 10.9 5 12 5ZM12 7C10.9 7 10 7.9 10 9V11H7C5.9 11 5 11.9 5 13V15C5 16.1 5.9 17 7 17H10V22H14V17H17C18.1 17 19 16.1 19 15V13C19 11.9 18.1 11 17 11H14V9C14 7.9 13.1 7 12 7Z" />
                </svg>
            ),
            'timesheet': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" />
                </svg>
            ),
            'pending': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z" />
                </svg>
            ),
            'target': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" />
                </svg>
            ),
            'learning': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3ZM18.82 9L12 12.72L5.18 9L12 5.28L18.82 9ZM17 15.99L12 18.72L7 15.99V12.27L12 15L17 12.27V15.99Z" />
                </svg>
            ),
            'reminder': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.89 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16Z" />
                </svg>
            ),
            'star': (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                </svg>
            )
        };
        return iconMap[iconType] || iconMap['dashboard'];
    };

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="sidebarLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#0070f3', stopOpacity: 1 }} />
                                    <stop offset="100%" style={{ stopColor: '#00c6ff', stopOpacity: 1 }} />
                                </linearGradient>
                            </defs>
                            <circle cx="50" cy="50" r="45" fill="url(#sidebarLogoGradient)" />
                            <text x="50" y="65" fontSize="48" fontWeight="bold" fill="white" textAnchor="middle">S</text>
                        </svg>
                    </div>
                    {sidebarOpen && <h2>SAP Portal</h2>}
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <div
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                            style={{ cursor: 'pointer' }}
                            title={!sidebarOpen ? item.label : ''}
                        >
                            {getIcon(item.icon)}
                            {sidebarOpen && <span>{item.label}</span>}
                        </div>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="logout-btn">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M7 3H3V17H7V19H3C1.9 19 1 18.1 1 17V3C1 1.9 1.9 1 3 1H7V3ZM14.59 11L11.29 14.29L12.71 15.71L18.41 10L12.71 4.29L11.29 5.71L14.59 9H6V11H14.59Z" fill="currentColor" />
                        </svg>
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-left">
                        <button
                            className="sidebar-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z" fill="currentColor" />
                            </svg>
                        </button>
                        <div className="header-title">
                            <h1>SAP Portal</h1>
                            <p>Enterprise Dashboard</p>
                        </div>
                    </div>
                    <div className="header-right">
                        <div className="user-info">
                            <div className="user-avatar">
                                {user?.username?.charAt(0).toUpperCase()}
                            </div>
                            <div className="user-details">
                                <p className="user-name">{user?.username}</p>
                                <p className="user-role">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="dashboard-content">
                    {children}
                </div>
            </main>
        </div>
    );
}

export default DashboardLayout;
