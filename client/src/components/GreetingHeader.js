import React, { useState, useEffect } from 'react';
import './GreetingHeader.css';

function GreetingHeader({ username }) {
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) {
            setGreeting('Good Morning');
        } else if (hour < 18) {
            setGreeting('Good Afternoon');
        } else {
            setGreeting('Good Evening');
        }
    }, []);

    return (
        <div className="greeting-header">
            <div className="greeting-content">
                <h1 className="greeting-text">{greeting}!</h1>
                {username && <p className="greeting-username">{username}</p>}
            </div>
            <div className="greeting-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
            </div>
        </div>
    );
}

export default GreetingHeader;
