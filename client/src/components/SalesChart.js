import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './SalesChart.css';

function SalesChart({ data }) {
    return (
        <div className="sales-chart">
            <div className="chart-header">
                <div>
                    <h2 className="chart-title">Sales Overview</h2>
                    <p className="chart-subtitle">Monthly sales vs targets</p>
                </div>
                <div className="chart-legend-custom">
                    <div className="legend-item">
                        <span className="legend-dot" style={{ background: '#0070f3' }}></span>
                        <span>Sales</span>
                    </div>
                    <div className="legend-item">
                        <span className="legend-dot" style={{ background: '#10b981' }}></span>
                        <span>Target</span>
                    </div>
                </div>
            </div>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="month"
                            stroke="#6b7280"
                            style={{ fontSize: '0.75rem' }}
                        />
                        <YAxis
                            stroke="#6b7280"
                            style={{ fontSize: '0.75rem' }}
                            tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            }}
                            formatter={(value) => `$${value.toLocaleString()}`}
                        />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#0070f3"
                            strokeWidth={3}
                            dot={{ fill: '#0070f3', r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                        <Line
                            type="monotone"
                            dataKey="target"
                            stroke="#10b981"
                            strokeWidth={3}
                            strokeDasharray="5 5"
                            dot={{ fill: '#10b981', r: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default SalesChart;
