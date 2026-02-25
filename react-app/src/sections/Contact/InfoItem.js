import React from 'react';

const InfoItem = ({ title, text }) => {
    return (
        <div className="info-item">
            <h4>{title}</h4>
            <p>{text}</p>
        </div>
    );
}

export default InfoItem;
