import React, { useState } from "react";

import "../styles/Task4.css";

function Task4() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    const faqData = [
        {
            question: "What is React?",
            answer: "React is a JavaScript library used for building user interfaces."
        },
        {
            question: "What is a component?",
            answer: "A component is a reusable piece of UI in a React application."
        },
        {
            question: "What is state?",
            answer: "State is a way to store and manage dynamic data in a component."
        }
    ];

    return (
        <div className="task4-container">
            <h1>FAQ Accordion</h1>

            <div className="faq-list">
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        className="faq-item"
                    >
                        <div
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            {item.question}
                        </div>

                        {activeIndex === index && (
                            <div className="faq-answer">
                                {item.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Task4