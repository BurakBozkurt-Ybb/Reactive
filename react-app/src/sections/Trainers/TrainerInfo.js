import React from 'react';

const TrainerInfo = ({ name, role }) => {
    return (
        <div className="trainer-info">
            <h4>{name}</h4>
            <p>{role}</p>
        </div>
    );
}

export default TrainerInfo;
