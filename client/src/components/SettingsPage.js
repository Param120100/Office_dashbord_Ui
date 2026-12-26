import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import './GenericPage.css';

function SettingsPage() {
    const user = JSON.parse(localStorage.getItem('user'));
    const [settings, setSettings] = useState({
        emailNotifications: true,
        desktopNotifications: false,
        darkMode: false,
        language: 'en',
        timezone: 'UTC-5'
    });

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    return (
        <DashboardLayout user={user} onLogout={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }}>
            <div className="page-container fade-in">
                <div className="page-header" style={{ borderLeft: '4px solid #6b7280' }}>
                    <div className="page-icon" style={{ color: '#6b7280', background: '#6b728015' }}>
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                            <path d="M17.43 10.98C17.47 10.66 17.5 10.34 17.5 10C17.5 9.66 17.47 9.34 17.43 9.02L19.54 7.37C19.73 7.22 19.78 6.95 19.66 6.73L17.66 3.27C17.54 3.05 17.27 2.97 17.05 3.05L14.56 4.05C14.04 3.65 13.48 3.32 12.87 3.07L12.49 0.42C12.46 0.18 12.25 0 12 0H8C7.75 0 7.54 0.18 7.51 0.42L7.13 3.07C6.52 3.32 5.96 3.66 5.44 4.05L2.95 3.05C2.72 2.96 2.46 3.05 2.34 3.27L0.34 6.73C0.21 6.95 0.27 7.22 0.46 7.37L2.57 9.02C2.53 9.34 2.5 9.67 2.5 10C2.5 10.33 2.53 10.66 2.57 10.98L0.46 12.63C0.27 12.78 0.22 13.05 0.34 13.27L2.34 16.73C2.46 16.95 2.73 17.03 2.95 16.95L5.44 15.95C5.96 16.35 6.52 16.68 7.13 16.93L7.51 19.58C7.54 19.82 7.75 20 8 20H12C12.25 20 12.46 19.82 12.49 19.58L12.87 16.93C13.48 16.68 14.04 16.34 14.56 15.95L17.05 16.95C17.28 17.04 17.54 16.95 17.66 16.73L19.66 13.27C19.78 13.05 19.73 12.78 19.54 12.63L17.43 10.98ZM10 13.5C8.07 13.5 6.5 11.93 6.5 10C6.5 8.07 8.07 6.5 10 6.5C11.93 6.5 13.5 8.07 13.5 10C13.5 11.93 11.93 13.5 10 13.5Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="page-title">Settings</h1>
                </div>

                <div className="page-content">
                    <div className="card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', maxWidth: '800px' }}>
                        <h3 style={{ marginBottom: '1.5rem', color: '#1f2937', borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem' }}>Preferences</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Notifications */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ margin: 0, color: '#374151' }}>Email Notifications</h4>
                                    <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>Receive daily summaries and alerts</p>
                                </div>
                                <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                                    <input
                                        type="checkbox"
                                        checked={settings.emailNotifications}
                                        onChange={() => handleToggle('emailNotifications')}
                                        style={{ opacity: 0, width: 0, height: 0 }}
                                    />
                                    <span style={{
                                        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                                        backgroundColor: settings.emailNotifications ? '#10b981' : '#ccc',
                                        transition: '.4s', borderRadius: '34px'
                                    }}></span>
                                    <span style={{
                                        position: 'absolute', content: "", height: '16px', width: '16px', left: '4px', bottom: '4px',
                                        backgroundColor: 'white', transition: '.4s', borderRadius: '50%',
                                        transform: settings.emailNotifications ? 'translateX(26px)' : 'translateX(0)'
                                    }}></span>
                                </label>
                            </div>

                            {/* Dark Mode */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ margin: 0, color: '#374151' }}>Dark Mode</h4>
                                    <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>Use dark theme for the interface</p>
                                </div>
                                <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                                    <input
                                        type="checkbox"
                                        checked={settings.darkMode}
                                        onChange={() => handleToggle('darkMode')}
                                        style={{ opacity: 0, width: 0, height: 0 }}
                                    />
                                    <span style={{
                                        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                                        backgroundColor: settings.darkMode ? '#10b981' : '#ccc',
                                        transition: '.4s', borderRadius: '34px'
                                    }}></span>
                                    <span style={{
                                        position: 'absolute', content: "", height: '16px', width: '16px', left: '4px', bottom: '4px',
                                        backgroundColor: 'white', transition: '.4s', borderRadius: '50%',
                                        transform: settings.darkMode ? 'translateX(26px)' : 'translateX(0)'
                                    }}></span>
                                </label>
                            </div>

                            {/* Language */}
                            <div>
                                <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151' }}>Language</h4>
                                <select
                                    name="language"
                                    value={settings.language}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }}
                                >
                                    <option value="en">English</option>
                                    <option value="de">German</option>
                                    <option value="fr">French</option>
                                    <option value="es">Spanish</option>
                                </select>
                            </div>

                            {/* Timezone */}
                            <div>
                                <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151' }}>Timezone</h4>
                                <select
                                    name="timezone"
                                    value={settings.timezone}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }}
                                >
                                    <option value="UTC">UTC</option>
                                    <option value="UTC-5">Eastern Time (US & Canada)</option>
                                    <option value="UTC+1">Central European Time</option>
                                    <option value="UTC+5:30">India Standard Time</option>
                                </select>
                            </div>

                            <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                                <button className="btn btn-primary" onClick={() => alert('Settings saved!')}>Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

export default SettingsPage;
