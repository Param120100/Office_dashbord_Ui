import React, { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import './GenericPage.css'; // Reuse generic styles

function AnalyticsPage() {
    const [salesData, setSalesData] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const headers = { Authorization: `Bearer ${token}` };

                const [salesRes, productsRes] = await Promise.all([
                    fetch('http://localhost:5000/api/dashboard/sales', { headers }),
                    fetch('http://localhost:5000/api/dashboard/products', { headers })
                ]);

                if (salesRes.ok && productsRes.ok) {
                    setSalesData(await salesRes.json());
                    setProducts(await productsRes.json());
                }
            } catch (error) {
                console.error('Error fetching analytics:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const maxSales = Math.max(...salesData.map(d => d.sales), 100000);

    return (
        <DashboardLayout user={user} onLogout={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }}>
            <div className="page-container fade-in">
                <div className="page-header" style={{ borderLeft: '4px solid #8b5cf6' }}>
                    <div className="page-icon" style={{ color: '#8b5cf6', background: '#8b5cf615' }}>
                        <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                            <path d="M16 0H4C2.9 0 2 0.9 2 2V18C2 19.1 2.9 20 4 20H16C17.1 20 18 19.1 18 18V2C18 0.9 17.1 0 16 0ZM6 16H4V8H6V16ZM11 16H9V4H11V16ZM16 16H14V11H16V16Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="page-title">Analytics Overview</h1>
                </div>

                <div className="page-content">
                    {loading ? <p>Loading analytics...</p> : (
                        <div className="analytics-grid" style={{ display: 'grid', gap: '2rem' }}>

                            {/* Sales Chart */}
                            <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Revenue Trends</h3>
                                <div style={{ display: 'flex', alignItems: 'flex-end', height: '300px', gap: '1rem' }}>
                                    {salesData.map((item, index) => (
                                        <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{
                                                width: '100%',
                                                height: `${(item.sales / maxSales) * 100}%`,
                                                background: '#8b5cf6',
                                                borderRadius: '4px 4px 0 0',
                                                transition: 'height 0.5s ease'
                                            }} title={`$${item.sales.toLocaleString()}`}></div>
                                            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{item.month}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Top Products */}
                            <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Top Performing Products</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {products.map(product => (
                                        <div key={product.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: '#f9fafb', borderRadius: '8px' }}>
                                            <div>
                                                <h4 style={{ margin: 0, color: '#111827' }}>{product.name}</h4>
                                                <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{product.category}</span>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontWeight: '600', color: '#111827' }}>${product.sales.toLocaleString()}</div>
                                                <div style={{ fontSize: '0.875rem', color: '#10b981' }}>+{product.growth}%</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}

export default AnalyticsPage;
