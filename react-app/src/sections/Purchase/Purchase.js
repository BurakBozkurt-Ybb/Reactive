import React from 'react';
import SectionTitle from '../SectionTitle';
import PurchaseCard from './PurchaseCard';

const Purchase = () => {
    const products = [
        {
            img: "assets/purchase1.jpg",
            name: "Kettlebell / 5kg",
            oldPrice: "89.99$",
            newPrice: "59.99$"
        },
        {
            img: "assets/purchase2.jpg",
            name: "Treadmill",
            oldPrice: "899.99$",
            newPrice: "599.99$"
        },
        {
            img: "assets/purchase3.jpg",
            name: "Adjustable Dumbell",
            oldPrice: "89.99$",
            newPrice: "59.99$"
        },
        {
            img: "assets/purchase4.jpg",
            name: "Kettlebell / 3kg",
            oldPrice: "89.99$",
            newPrice: "59.99$"
        }
    ];

    return (
        <section id="purchase" className="purchase-section">
            <SectionTitle title="PURCHASE FROM US" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
            <div className="purchase-cards">
                {products.map((product, index) => (
                    <PurchaseCard key={index} product={product} />
                ))}
            </div>
        </section>
    );
}

export default Purchase;
