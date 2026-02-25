import React from 'react';
import SectionTitle from '../SectionTitle';
import TrainerCard from './TrainerCard';

const Trainers = () => {
    const trainers = [
        {
            img: "assets/trainer1.jpg",
            name: "Gina Doe",
            role: "Yoga Trainer"
        },
        {
            img: "assets/trainer2.jpg",
            name: "John Doe",
            role: "Group Trainer"
        },
        {
            img: "assets/trainer3.jpg",
            name: "Jane Doe",
            role: "Cardio Trainer"
        }
    ];

    return (
        <section id="trainers" className="trainers-section">
            <SectionTitle title="OUR BEST TRAINERS" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
            <div className="trainers-wrapper">
                {trainers.map((trainer, index) => (
                    <TrainerCard key={index} trainer={trainer} />
                ))}
            </div>
        </section>
    );
}

export default Trainers;
