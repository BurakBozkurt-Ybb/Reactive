import React from 'react';
import ClientHeader from './ClientHeader';
import CommentBox from './CommentBox';

const ReviewCard = ({ review }) => {
    return (
        <div className="review-card">
            <ClientHeader clientImg={review.clientImg} clientName={review.clientName} clientRole={review.clientRole} />
            <CommentBox comment={review.comment} />
        </div>
    );
}

export default ReviewCard;
