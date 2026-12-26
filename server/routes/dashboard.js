const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// All dashboard routes are protected
router.use(authMiddleware);

// Get dashboard statistics
router.get('/stats', (req, res) => {
    const stats = {
        totalRevenue: 2847650,
        totalOrders: 1284,
        activeUsers: 8456,
        pendingTasks: 23,
        revenueGrowth: 12.5,
        ordersGrowth: 8.3,
        usersGrowth: 15.7,
        tasksChange: -5.2
    };

    res.json(stats);
});

// Get recent activities
router.get('/activities', (req, res) => {
    const activities = [
        {
            id: 1,
            type: 'order',
            title: 'New order received',
            description: 'Order #12847 from Acme Corp',
            timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
            icon: 'shopping-cart',
            color: '#0070f3'
        },
        {
            id: 2,
            type: 'user',
            title: 'New user registered',
            description: 'John Doe joined the platform',
            timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
            icon: 'user-plus',
            color: '#10b981'
        },
        {
            id: 3,
            type: 'payment',
            title: 'Payment received',
            description: '$5,420 from Invoice #8934',
            timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
            icon: 'dollar-sign',
            color: '#f59e0b'
        },
        {
            id: 4,
            type: 'task',
            title: 'Task completed',
            description: 'Q4 Report finalized',
            timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            icon: 'check-circle',
            color: '#8b5cf6'
        },
        {
            id: 5,
            type: 'alert',
            title: 'System update',
            description: 'Server maintenance scheduled',
            timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
            icon: 'alert-circle',
            color: '#ef4444'
        }
    ];

    res.json(activities);
});

// Get sales data
router.get('/sales', (req, res) => {
    const salesData = [
        { month: 'Jan', sales: 45000, target: 50000 },
        { month: 'Feb', sales: 52000, target: 50000 },
        { month: 'Mar', sales: 48000, target: 55000 },
        { month: 'Apr', sales: 61000, target: 60000 },
        { month: 'May', sales: 55000, target: 60000 },
        { month: 'Jun', sales: 67000, target: 65000 },
        { month: 'Jul', sales: 72000, target: 70000 },
        { month: 'Aug', sales: 68000, target: 70000 },
        { month: 'Sep', sales: 79000, target: 75000 },
        { month: 'Oct', sales: 85000, target: 80000 },
        { month: 'Nov', sales: 92000, target: 85000 },
        { month: 'Dec', sales: 98000, target: 95000 }
    ];

    res.json(salesData);
});

// Get top products
router.get('/products', (req, res) => {
    const products = [
        { id: 1, name: 'SAP S/4HANA', sales: 245000, growth: 15.3, category: 'ERP' },
        { id: 2, name: 'SAP SuccessFactors', sales: 189000, growth: 12.7, category: 'HCM' },
        { id: 3, name: 'SAP Ariba', sales: 156000, growth: 8.9, category: 'Procurement' },
        { id: 4, name: 'SAP Analytics Cloud', sales: 134000, growth: 22.1, category: 'Analytics' },
        { id: 5, name: 'SAP Concur', sales: 98000, growth: 6.4, category: 'Expense' }
    ];

    res.json(products);
});

// In-memory team storage (works without MongoDB)
let teamMembers = [
    {
        id: '1',
        name: 'Sarah Johnson',
        role: 'Product Manager',
        email: 'sarah.j@sap.com',
        avatar: 'SJ',
        status: 'online',
        department: 'Product'
    },
    {
        id: '2',
        name: 'Michael Chen',
        role: 'Lead Developer',
        email: 'michael.c@sap.com',
        avatar: 'MC',
        status: 'online',
        department: 'Engineering'
    },
    {
        id: '3',
        name: 'Emily Rodriguez',
        role: 'UX Designer',
        email: 'emily.r@sap.com',
        avatar: 'ER',
        status: 'away',
        department: 'Design'
    },
    {
        id: '4',
        name: 'David Kim',
        role: 'Sales Director',
        email: 'david.k@sap.com',
        avatar: 'DK',
        status: 'online',
        department: 'Sales'
    },
    {
        id: '5',
        name: 'Lisa Anderson',
        role: 'Marketing Manager',
        email: 'lisa.a@sap.com',
        avatar: 'LA',
        status: 'offline',
        department: 'Marketing'
    }
];

// Get team members
router.get('/team', (req, res) => {
    res.json(teamMembers);
});

// Add team member
router.post('/team', (req, res) => {
    const { name, role, email, department } = req.body;

    if (!name || !role || !email) {
        return res.status(400).json({ message: 'Please provide name, role, and email' });
    }

    const newMember = {
        id: String(teamMembers.length + 1),
        name,
        role,
        email,
        department: department || 'General',
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2),
        status: 'offline'
    };

    teamMembers.push(newMember);
    res.status(201).json(newMember);
});

// Get notifications
router.get('/notifications', (req, res) => {
    const notifications = [
        {
            id: 1,
            title: 'New message from Sarah',
            message: 'Can we schedule a meeting for tomorrow?',
            type: 'message',
            read: false,
            timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString()
        },
        {
            id: 2,
            title: 'System update completed',
            message: 'All systems are now running on version 2.5.1',
            type: 'system',
            read: false,
            timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString()
        },
        {
            id: 3,
            title: 'New task assigned',
            message: 'Review Q4 financial report',
            type: 'task',
            read: true,
            timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString()
        }
    ];

    res.json(notifications);
});

module.exports = router;
