import React from 'react';
import TrainerImage from './TrainerImage';
import TrainerInfo from './TrainerInfo';

const TrainerCard = ({ trainer }) => {
    return (
        <div className="trainer-card">
            <div className="trainer-img-box">
                <TrainerImage src={trainer.img} />
                <TrainerInfo name={trainer.name} role={trainer.role} />
            </div>
        </div>
    );
}

export default TrainerCard;
