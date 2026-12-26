import React from 'react';
import './TopProducts.css';

function TopProducts({ products }) {
    return (
        <div className="top-products">
            <div className="products-header">
                <h2 className="products-title">Top Products</h2>
                <select className="products-filter">
                    <option>This Month</option>
                    <option>Last Month</option>
                    <option>This Year</option>
                </select>
            </div>
            <div className="products-list">
                {Array.isArray(products) && products.length > 0 ? (
                    products.map((product, index) => (
                        <div key={product.id} className="product-item">
                            <div className="product-rank">#{index + 1}</div>
                            <div className="product-info">
                                <h4 className="product-name">{product.name}</h4>
                                <span className="product-category">{product.category}</span>
                            </div>
                            <div className="product-stats">
                                <div className="product-sales">${product.sales.toLocaleString()}</div>
                                <div className={`product-growth ${product.growth >= 0 ? 'positive' : 'negative'}`}>
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        {product.growth >= 0 ? (
                                            <path d="M6 2L10 6H7V10H5V6H2L6 2Z" fill="currentColor" />
                                        ) : (
                                            <path d="M6 10L2 6H5V2H7V6H10L6 10Z" fill="currentColor" />
                                        )}
                                    </svg>
                                    {Math.abs(product.growth)}%
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-products">No top products</div>
                )}
            </div>
        </div>
    );
}

export default TopProducts;
