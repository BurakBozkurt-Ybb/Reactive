import React from 'react';
import ClientImage from './ClientImage';
import ClientInfo from './ClientInfo';

const ClientHeader = ({ clientImg, clientName, clientRole }) => {
    return (
        <div className="client-header">
            <ClientImage src={clientImg} />
            <ClientInfo name={clientName} role={clientRole} />
        </div>
    );
}

export default ClientHeader;
