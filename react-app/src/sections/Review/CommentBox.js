import React from 'react';

const CommentBox = ({ comment }) => {
    return (
        <div className="comment-box">
            <p>{comment}</p>
        </div>
    );
}

export default CommentBox;
