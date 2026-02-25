import React from 'react';

const ClientInfo = ({ name, role }) => {
    return (
        <div className="client-info">
            <h4>{name}</h4>
            <span>{role}</span>
        </div>
    );
}

export default ClientInfo;
