import React, { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import GreetingHeader from './GreetingHeader';
import QuickActions from './QuickActions';
import ForYouToday from './ForYouToday';
import StatsCard from './StatsCard';
import SalesChart from './SalesChart';
import ActivityFeed from './ActivityFeed';
import TeamMembers from './TeamMembers';
import TopProducts from './TopProducts';

function Dashboard({ onLogout }) {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState(null);
    const [activities, setActivities] = useState([]);
    const [salesData, setSalesData] = useState([]);
    const [products, setProducts] = useState([]);
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user'));
        setUser(userData);
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        const token = localStorage.getItem('token');

        try {
            const [statsRes, activitiesRes, salesRes, productsRes, teamRes] = await Promise.all([
                fetch('/api/dashboard/stats', {
                    headers: { 'Authorization': `Bearer ${token}` }
                }),
                fetch('/api/dashboard/activities', {
                    headers: { 'Authorization': `Bearer ${token}` }
                }),
                fetch('/api/dashboard/sales', {
                    headers: { 'Authorization': `Bearer ${token}` }
                }),
                fetch('/api/dashboard/products', {
                    headers: { 'Authorization': `Bearer ${token}` }
                }),
                fetch('/api/dashboard/team', {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
            ]);

            if (statsRes.ok) {
                const statsData = await statsRes.json();
                setStats(statsData);
            }

            if (activitiesRes.ok) {
                const activitiesData = await activitiesRes.json();
                setActivities(Array.isArray(activitiesData) ? activitiesData : []);
            } else {
                setActivities([]);
            }

            if (salesRes.ok) {
                const salesDataRes = await salesRes.json();
                setSalesData(Array.isArray(salesDataRes) ? salesDataRes : []);
            }

            if (productsRes.ok) {
                const productsData = await productsRes.json();
                setProducts(Array.isArray(productsData) ? productsData : []);
            } else {
                setProducts([]);
            }

            if (teamRes.ok) {
                const teamData = await teamRes.json();
                setTeam(Array.isArray(teamData) ? teamData : []);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            // Initialize with empty arrays to prevent map errors
            setActivities([]);
            setProducts([]);
            setSalesData([]);
            setTeam([]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading dashboard...</p>
            </div>
        );
    }

    return (
        <DashboardLayout user={user} onLogout={onLogout}>
            {/* Greeting Header */}
            <GreetingHeader username={user?.username} />

            {/* Quick Actions */}
            <QuickActions />

            {/* For You Today */}
            <ForYouToday />

            {/* Stats Cards */}
            <div className="stats-grid">
                <StatsCard
                    title="Total Revenue"
                    value={`$${stats?.totalRevenue?.toLocaleString()}`}
                    change={stats?.revenueGrowth}
                    icon="dollar"
                    color="#10b981"
                />
                <StatsCard
                    title="Total Orders"
                    value={stats?.totalOrders?.toLocaleString()}
                    change={stats?.ordersGrowth}
                    icon="shopping"
                    color="#0070f3"
                />
                <StatsCard
                    title="Active Users"
                    value={stats?.activeUsers?.toLocaleString()}
                    change={stats?.usersGrowth}
                    icon="users"
                    color="#8b5cf6"
                />
                <StatsCard
                    title="Pending Tasks"
                    value={stats?.pendingTasks}
                    change={stats?.tasksChange}
                    icon="tasks"
                    color="#f59e0b"
                />
            </div>

            {/* Charts and Data */}
            <div className="dashboard-grid">
                <div className="dashboard-section sales-section">
                    <SalesChart data={salesData} />
                </div>

                <div className="dashboard-section activity-section">
                    <ActivityFeed activities={activities} />
                </div>
            </div>

            {/* Products and Team */}
            <div className="dashboard-grid">
                <div className="dashboard-section products-section">
                    <TopProducts products={products} />
                </div>

                <div className="dashboard-section team-section">
                    <TeamMembers team={team} onMemberAdded={fetchDashboardData} />
                </div>
            </div>
        </DashboardLayout>
    );
}

export default Dashboard;
