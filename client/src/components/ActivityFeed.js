import React from 'react';
import './ActivityFeed.css';

function ActivityFeed({ activities }) {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = Math.floor((now - date) / 1000 / 60); // minutes

        if (diff < 1) return 'Just now';
        if (diff < 60) return `${diff}m ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
        return `${Math.floor(diff / 1440)}d ago`;
    };

    return (
        <div className="activity-feed">
            <div className="activity-header">
                <h2 className="activity-title">Recent Activity</h2>
                <button className="view-all-btn">View All</button>
            </div>
            <div className="activity-list">
                {Array.isArray(activities) && activities.length > 0 ? (
                    activities.map((activity) => (
                        <div key={activity.id} className="activity-item">
                            <div
                                className="activity-icon"
                                style={{ background: `${activity.color}15`, color: activity.color }}
                            >
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    {activity.type === 'order' && (
                                        <path d="M7 18C5.9 18 5.01 18.9 5.01 20C5.01 21.1 5.9 22 7 22C8.1 22 9 21.1 9 20C9 18.9 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.25 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.59 17.3 11.97L20.88 5.48C20.96 5.34 21 5.17 21 5C21 4.45 20.55 4 20 4H5.21L4.27 2H1Z" fill="currentColor" />
                                    )}
                                    {activity.type === 'user' && (
                                        <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
                                    )}
                                    {activity.type === 'payment' && (
                                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13.41 18.09V19.5H10.74V18.07C9.03 17.71 7.58 16.61 7.5 14.67H9.43C9.53 15.82 10.29 16.54 12.09 16.54C14.18 16.54 14.5 15.44 14.5 14.92C14.5 13.93 14.11 13.28 11.55 12.75C8.58 12.14 7.5 11.02 7.5 9.26C7.5 7.58 8.86 6.42 10.74 6.03V4.5H13.41V6.05C15.27 6.48 16.2 7.79 16.27 9.54H14.34C14.29 8.37 13.67 7.66 12.09 7.66C10.4 7.66 9.5 8.37 9.5 9.23C9.5 10.14 10.17 10.63 12.38 11.11C14.59 11.59 16.5 12.38 16.5 14.89C16.5 16.44 15.46 17.74 13.41 18.09Z" fill="currentColor" />
                                    )}
                                    {activity.type === 'task' && (
                                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="currentColor" />
                                    )}
                                    {activity.type === 'alert' && (
                                        <path d="M1 21H23L12 2L1 21ZM13 18H11V16H13V18ZM13 14H11V10H13V14Z" fill="currentColor" />
                                    )}
                                </svg>
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title-text">{activity.title}</h4>
                                <p className="activity-description">{activity.description}</p>
                            </div>
                            <span className="activity-time">{formatTime(activity.timestamp)}</span>
                        </div>
                    ))
                ) : (
                    <div className="no-activity">No recent activity</div>
                )}
            </div>
        </div>
    );
}

export default ActivityFeed;
