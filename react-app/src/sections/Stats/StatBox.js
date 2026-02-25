import React from 'react';

const StatBox = ({ count, label }) => {
    return (
        <div className="stat-box">
            <h3>{count}</h3>
            <p>{label}</p>
        </div>
    );
}

export default StatBox;
