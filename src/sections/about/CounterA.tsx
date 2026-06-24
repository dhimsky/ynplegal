import React from 'react';
import counterShape1 from '../../assets/images/shapes/counter-one-shape-1.png';
import AdvanceCountUp from '../../components/elements/AdvanceCountUp';

interface CounterItem {
    id: number;
    stop: number;
    text: string;
    delay: number;
}

const counterData: CounterItem[] = [
  { id: 1, stop: 120, text: 'Legal Structures Built', delay: 2 },
  { id: 2, stop: 85, text: 'Digital Assets Protected', delay: 1.5 },
  { id: 3, stop: 60, text: 'Compliance Frameworks', delay: 3 },
  { id: 4, stop: 150, text: 'Businesses Secured', delay: 2.5 },
];

const CounterA: React.FC = () => {
    return (
        <section className="counter-one">
            {/* Background Shape */}
            <div
                className="counter-one__shape-1 float-bob-x"
                style={{ backgroundImage: `url(${counterShape1})` }}
            ></div>

            <div className="container">
                <ul className="list-unstyled counter-one__list">
                    {counterData.map((counter: CounterItem) => (
                        <li
                            key={counter.id}
                        >
                            <div className="counter-one__single">
                                <div className="counter-one__count count-box">
                                    <p
                                        className="count-text"
                                    >
                                        <AdvanceCountUp ending={counter?.stop} durations={counter?.delay} />
                                    </p>
                                    <span className="counter-one__count-plus">+</span>
                                </div>
                                <p className="counter-one__text">{counter.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default CounterA;
