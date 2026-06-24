import React from 'react';

// Import images
import shape1 from '../../assets/images/shapes/why-choose-three-shape-1.png';
import shape2 from '../../assets/images/shapes/why-choose-three-shape-2.png';
import shape3 from '../../assets/images/shapes/why-choose-three-shape-3.png';
import img1 from '../../assets/images/resources/why-choose-three-img-1.jpg';

import icon1 from '../../assets/images/icon/why-choose-three-icon-1.png';
import icon2 from '../../assets/images/icon/why-choose-three-icon-2.png';
import icon3 from '../../assets/images/icon/why-choose-three-icon-3.png';
import icon4 from '../../assets/images/icon/why-choose-three-icon-4.png';
import AdvanceCountUp from '../../components/elements/AdvanceCountUp';

const WhyChooseInner: React.FC = () => {
    // ✅ Array of “single points”
    interface Point {
        id: number;
        icon: string;
        title: string;
        text: string;
    }
    const points: Point[] = [
        {
            id: 1,
            icon: icon1,
            title: 'Business-Oriented Legal Advisory',
            text: 'Legal solutions aligned with business growth, scalability, and long-term strategy.',
        },
        {
            id: 2,
            icon: icon2,
            title: 'Strong Risk Mitigation Approach',
            text: 'Identifying and minimizing legal risks before they impact your business or investment.',
        },
        {
            id: 3,
            icon: icon3,
            title: 'Expertise in Investment & Digital Business',
            text: 'Specialized in corporate law, contracts, and investment structures including crypto assets.',
        },
        {
            id: 4,
            icon: icon4,
            title: 'Precision in Legal Drafting',
            text: 'Accurate, enforceable, and well-structured agreements that protect your interests.',
        },
    ];

    return (
        <section className="why-choose-three">
            <div className="container">
                <div className="row">
                    {/* Left Section */}
                    <div className="col-xl-6">
                        <div
                            className="why-choose-three__left"
                            data-aos="slide-right"
                            data-aos-duration="1200"
                            data-aos-delay="300"
                        >
                            <div className="why-choose-three__img-box">
                                <div className="why-choose-three__review-box">
                                    <div className="why-choose-three__review-count count-box">
                                        <h4 className="count-text" data-stop="60" data-speed="1500"><AdvanceCountUp ending={2} /></h4>
                                        <span className="why-choose-three__review-count-plus">K</span>
                                    </div>
                                    <p className="why-choose-three__review-count-text">Positive Review</p>
                                </div>

                                <div className="why-choose-three__complete-project-box">
                                    <div className="why-choose-three__complete-project-count count-box">
                                        <h4 className="count-text" data-stop="120" data-speed="1500"><AdvanceCountUp ending={30} /></h4>
                                        <span className="why-choose-three__complete-project-count-plus">+</span>
                                    </div>
                                    <p className="why-choose-three__complete-project-count-text">Contracts Handled</p>
                                </div>

                                <div className="why-choose-three__shape-2 float-bob-y">
                                    <img src={shape2} alt="Shape 2" />
                                </div>
                                <div className="why-choose-three__shape-3 float-bob-x">
                                    <img src={shape3} alt="Shape 3" />
                                </div>

                                <div className="why-choose-three__img">
                                    <img src={img1} alt="Why Choose Us" />
                                    <div className="why-choose-three__shape-1 float-bob-x">
                                        <img src={shape1} alt="Shape 1" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="col-xl-6">
                        <div className="why-choose-three__right">
                            <div className="section-title-two text-left sec-title-animation animation-style2">
                                <div className="section-title-two__tagline-box">
                                    <div className="section-title-two__tagline-icon-box">
                                        <div className="section-title-two__tagline-icon-1"></div>
                                        <div className="section-title-two__tagline-icon-2"></div>
                                    </div>
                                    <span className="section-title-two__tagline">Why Choose This Legal Advisory</span>
                                </div>
                                <h2 className="section-title-two__title title-animation">
                                    Strategic Legal Support <br /> for Your <span>Business & Investments</span>
                                </h2>
                            </div>

                            <p className="why-choose-three__text-1">
                                Legal decisions directly impact business growth, investment security, and long-term sustainability.
                            </p>
                            <p className="why-choose-three__text-2">
                                This advisory approach focuses on preventive strategies, structured agreements, and regulatory compliance to ensure your business operates securely and scales with confidence.
                            </p>

                            {/* ✅ Mapped Dynamic Points */}
                            <div className="why-choose-three__points-box">
                                <div className="row">
                                    {points.map((point) => (
                                        <div
                                            key={point.id}
                                            className="col-xl-6 col-lg-6 col-md-6"
                                        >
                                            <div className="why-choose-three__single">
                                                <div className="why-choose-three__icon">
                                                    <img src={point.icon} alt={point.title} />
                                                </div>
                                                <div className="why-choose-three__content">
                                                    <h3 className="why-choose-three__content-title">
                                                        {point.title}
                                                    </h3>
                                                    <p className="why-choose-three__content-text">
                                                        {point.text}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Example Link */}
                            {/* <Link to="/index2" className="theme-btn">Learn More</Link> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseInner;
