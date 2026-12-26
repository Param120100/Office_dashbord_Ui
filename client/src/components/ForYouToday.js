import React from 'react';
import './ForYouToday.css';

function ForYouToday() {
    const todayItems = [
        {
            id: 1,
            type: 'task',
            title: 'Complete Q4 Performance Review',
            description: 'Review and submit your quarterly performance assessment',
            priority: 'high',
            dueDate: 'Today',
            icon: 'clipboard'
        },
        {
            id: 2,
            type: 'approval',
            title: '3 Pending Approvals',
            description: 'Leave requests and expense reports awaiting your approval',
            priority: 'medium',
            dueDate: 'Today',
            icon: 'check-circle'
        },
        {
            id: 3,
            type: 'learning',
            title: 'Complete Compliance Training',
            description: 'Annual compliance and security training module',
            priority: 'medium',
            dueDate: 'Due in 2 days',
            icon: 'graduation'
        },
        {
            id: 4,
            type: 'meeting',
            title: 'Team Standup Meeting',
            description: 'Daily sync with the development team',
            priority: 'low',
            dueDate: '10:00 AM',
            icon: 'users'
        }
    ];

    const getIcon = (iconType) => {
        const icons = {
            'clipboard': (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M19 3H14.82C14.4 1.84 13.3 1 12 1C10.7 1 9.6 1.84 9.18 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM12 3C12.55 3 13 3.45 13 4C13 4.55 12.55 5 12 5C11.45 5 11 4.55 11 4C11 3.45 11.45 3 12 3ZM19 19H5V5H7V7H17V5H19V19Z" fill="currentColor" />
                </svg>
            ),
            'check-circle': (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="currentColor" />
                </svg>
            ),
            'graduation': (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18ZM12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="currentColor" />
                </svg>
            ),
            'users': (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" fill="currentColor" />
                </svg>
            )
        };
        return icons[iconType] || icons['clipboard'];
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return '#ef4444';
            case 'medium': return '#f59e0b';
            case 'low': return '#10b981';
            default: return '#6b7280';
        }
    };

    return (
        <div className="for-you-today-section">
            <h2 className="for-you-title">For You Today</h2>
            <div className="today-items-grid">
                {todayItems.map((item) => (
                    <div key={item.id} className="today-item-card">
                        <div className="today-item-header">
                            <div
                                className="today-item-icon"
                                style={{
                                    background: `${getPriorityColor(item.priority)}15`,
                                    color: getPriorityColor(item.priority)
                                }}
                            >
                                {getIcon(item.icon)}
                            </div>
                            <div className="today-item-meta">
                                <span
                                    className="priority-badge"
                                    style={{
                                        background: `${getPriorityColor(item.priority)}15`,
                                        color: getPriorityColor(item.priority)
                                    }}
                                >
                                    {item.priority}
                                </span>
                                <span className="due-date">{item.dueDate}</span>
                            </div>
                        </div>
                        <div className="today-item-content">
                            <h3 className="today-item-title">{item.title}</h3>
                            <p className="today-item-description">{item.description}</p>
                        </div>
                        <div className="today-item-footer">
                            <button className="action-button">
                                View Details
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ForYouToday;
