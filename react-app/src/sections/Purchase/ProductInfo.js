import React from 'react';

const ProductInfo = ({ name, oldPrice, newPrice }) => {
    return (
        <>
            <h4>{name}</h4>
            <p><span className="strike">{oldPrice}</span> / {newPrice}</p>
        </>
    );
}

export default ProductInfo;
