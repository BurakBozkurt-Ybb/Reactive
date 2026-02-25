import React from 'react';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';
import AddToCartButton from './AddToCartButton';

const PurchaseCard = ({ product }) => {
    return (
        <div className="p-card">
            <ProductImage src={product.img} />
            <ProductInfo name={product.name} oldPrice={product.oldPrice} newPrice={product.newPrice} />
            <AddToCartButton />
        </div>
    );
}

export default PurchaseCard;
