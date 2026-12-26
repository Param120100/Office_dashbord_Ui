import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                onLogin(data.token, data.user);
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Server error. Please try again later.');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    const fillDemoCredentials = (type) => {
        if (type === 'admin') {
            setFormData({ username: 'admin', password: 'admin123' });
        } else {
            setFormData({ username: 'user', password: 'user123' });
        }
        setError('');
    };

    return (
        <div className="login-container">
            <div className="login-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="login-card fade-in">
                <div className="login-header">
                    <div className="logo-container">
                        <div className="logo">
                            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#0070f3', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#00c6ff', stopOpacity: 1 }} />
                                    </linearGradient>
                                </defs>
                                <circle cx="50" cy="50" r="45" fill="url(#logoGradient)" />
                                <text x="50" y="65" fontSize="48" fontWeight="bold" fill="white" textAnchor="middle">S</text>
                            </svg>
                        </div>
                    </div>
                    <h1 className="login-title">Welcome to SAP Portal</h1>
                    <p className="login-subtitle">Sign in to access your dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div className="error-message">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z" fill="currentColor" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="username" className="form-label">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8ZM8 10C5.33 10 0 11.34 0 14V16H16V14C16 11.34 10.67 10 8 10Z" fill="currentColor" />
                            </svg>
                            Username or Email
                        </label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            className="form-input"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M12 5H11V3.5C11 1.57 9.43 0 7.5 0C5.57 0 4 1.57 4 3.5V5H3C2.45 5 2 5.45 2 6V14C2 14.55 2.45 15 3 15H12C12.55 15 13 14.55 13 14V6C13 5.45 12.55 5 12 5ZM7.5 11.5C6.67 11.5 6 10.83 6 10C6 9.17 6.67 8.5 7.5 8.5C8.33 8.5 9 9.17 9 10C9 10.83 8.33 11.5 7.5 11.5ZM9.6 5H5.4V3.5C5.4 2.34 6.34 1.4 7.5 1.4C8.66 1.4 9.6 2.34 9.6 3.5V5Z" fill="currentColor" />
                            </svg>
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-input"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Signing in...
                            </>
                        ) : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 14.5L3.5 10L5.09 8.41L8 11.33L14.91 4.41L16.5 6L8 14.5Z" fill="currentColor" />
                                </svg>
                                Sign In
                            </>
                        )}
                    </button>
                </form>

                <div className="demo-credentials">
                    <p className="demo-title">Demo Accounts:</p>
                    <div className="demo-buttons">
                        <button
                            type="button"
                            className="btn btn-secondary demo-btn"
                            onClick={() => fillDemoCredentials('admin')}
                        >
                            Admin Account
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary demo-btn"
                            onClick={() => fillDemoCredentials('user')}
                        >
                            User Account
                        </button>
                    </div>
                    <p className="demo-info">
                        <strong>Admin:</strong> admin / admin123<br />
                        <strong>User:</strong> user / user123
                    </p>
                </div>

                <div className="login-footer">
                    <p>&copy; 2024 SAP SE. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}

export default Login;
