import React, { useState } from 'react';
import SectionTitle from '../SectionTitle';
import ClassTabs from './ClassTabs';
import ClassContent from './ClassContent';

const Classes = () => {
    const [activeTab, setActiveTab] = useState('yoga');

    const classData = {
        yoga: {
            title: "Why are you Yoga?",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
            timeTitle: "When comes Yoga Your Time.",
            times: ["Saturday-Sunday: 8:00am - 10:00am", "Monday-Tuesday: 10:00am - 12:00pm", "Wednesday-Friday: 3:00pm - 6:00pm"],
            img: "assets/yoga.jpg"
        },
        group: {
            title: "Why are you Group?",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
            timeTitle: "When comes Group Your Time.",
            times: ["Saturday-Sunday: 10:00am - 12:00pm", "Monday-Tuesday: 12:00pm - 2:00pm", "Wednesday-Friday: 6:00pm - 9:00pm"],
            img: "assets/group.webp"
        },
        solo: {
            title: "Why are you Solo?",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
            timeTitle: "When comes Solo Your Time.",
            times: ["Saturday-Sunday: 12:00pm - 2:00pm", "Monday-Tuesday: 2:00pm - 4:00pm", "Wednesday-Friday: 9:00am - 12:00pm"],
            img: "assets/solo.jpg"
        },
        stretching: {
            title: "Why are you Stretching?",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
            timeTitle: "When comes Stretching Your Time.",
            times: ["Saturday-Sunday: 2:00pm - 4:00pm", "Monday-Tuesday: 6:00pm - 8:00pm", "Wednesday-Friday: 10:00am - 12:00pm"],
            img: "assets/stret.webp"
        }
    };

    return (
        <section id="classes" className="classes-section">
            <SectionTitle title="OUR CLASSES" description="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
            <ClassTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="class-content-wrapper">
                <ClassContent data={classData[activeTab]} />
            </div>
        </section>
    );
}

export default Classes;
