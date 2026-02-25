import React from 'react';
import SectionTitle from '../SectionTitle';
import ReviewCard from './ReviewCard';

const Review = () => {
    const reviews = [
        {
            clientImg: "assets/client1.jpg",
            clientName: "Diet Expert",
            clientRole: "CFO",
            comment: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?"
        },
        {
            clientImg: "assets/client2.jpg",
            clientName: "Cardio Trainer",
            clientRole: "CEO",
            comment: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?"
        }
    ];

    return (
        <section id="review" className="review-section">
            <SectionTitle title="REVIEW CLIENT" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
            <div className="reviews-wrapper">
                {reviews.map((review, index) => (
                    <ReviewCard key={index} review={review} />
                ))}
            </div>
        </section>
    );
}

export default Review;
