import React from 'react';
import './StatsCard.css';

function StatsCard({ title, value, change, icon, color }) {
    const isPositive = change >= 0;

    const getIcon = () => {
        switch (icon) {
            case 'dollar':
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13.41 18.09V19.5H10.74V18.07C9.03 17.71 7.58 16.61 7.5 14.67H9.43C9.53 15.82 10.29 16.54 12.09 16.54C14.18 16.54 14.5 15.44 14.5 14.92C14.5 13.93 14.11 13.28 11.55 12.75C8.58 12.14 7.5 11.02 7.5 9.26C7.5 7.58 8.86 6.42 10.74 6.03V4.5H13.41V6.05C15.27 6.48 16.2 7.79 16.27 9.54H14.34C14.29 8.37 13.67 7.66 12.09 7.66C10.4 7.66 9.5 8.37 9.5 9.23C9.5 10.14 10.17 10.63 12.38 11.11C14.59 11.59 16.5 12.38 16.5 14.89C16.5 16.44 15.46 17.74 13.41 18.09Z" fill="currentColor" />
                    </svg>
                );
            case 'shopping':
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7 18C5.9 18 5.01 18.9 5.01 20C5.01 21.1 5.9 22 7 22C8.1 22 9 21.1 9 20C9 18.9 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.25 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.59 17.3 11.97L20.88 5.48C20.96 5.34 21 5.17 21 5C21 4.45 20.55 4 20 4H5.21L4.27 2H1ZM17 18C15.9 18 15.01 18.9 15.01 20C15.01 21.1 15.9 22 17 22C18.1 22 19 21.1 19 20C19 18.9 18.1 18 17 18Z" fill="currentColor" />
                    </svg>
                );
            case 'users':
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" fill="currentColor" />
                    </svg>
                );
            case 'tasks':
                return (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H12V15H7V10Z" fill="currentColor" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div className="stats-card" style={{ '--card-color': color }}>
            <div className="stats-card-header">
                <div className="stats-icon" style={{ background: `${color}15`, color: color }}>
                    {getIcon()}
                </div>
                <div className={`stats-change ${isPositive ? 'positive' : 'negative'}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        {isPositive ? (
                            <path d="M8 3L14 9H9V16H7V9H2L8 3Z" fill="currentColor" />
                        ) : (
                            <path d="M8 13L2 7H7V0H9V7H14L8 13Z" fill="currentColor" />
                        )}
                    </svg>
                    {Math.abs(change)}%
                </div>
            </div>
            <div className="stats-card-body">
                <h3 className="stats-value">{value}</h3>
                <p className="stats-title">{title}</p>
            </div>
            <div className="stats-card-footer">
                <span className="stats-trend">
                    {isPositive ? 'Increased' : 'Decreased'} from last month
                </span>
            </div>
        </div>
    );
}

export default StatsCard;
