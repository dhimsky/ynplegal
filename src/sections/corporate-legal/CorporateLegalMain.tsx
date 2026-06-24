import React from "react";
import { Link } from "react-router";

import serviceImg1 from "../../assets/images/services/serv1.png";

import serviceImg2 from "../../assets/images/services/serv1.png";
import pointsImg from "../../assets/images/services/services-details-points-img-1.jpg";
import icon1 from "../../assets/images/icon/services-details-icon-1.png";
import icon2 from "../../assets/images/icon/services-details-icon-2.png";
import icon3 from "../../assets/images/icon/services-details-icon-3.png";
import icon4 from "../../assets/images/icon/services-details-icon-4.png";
import Progresbar from "../../components/elements/Progressbar";
import ServicesList from "../common/ServicesList";
interface Skill {
    name: string;
    percent: number;
}
const skills: Skill[] = [
    { name: "Legal Compliance", percent: 98 },
    { name: "Risk Protection", percent: 95 },
    { name: "Business Structuring", percent: 97 },
];

const CorporateLegalMain: React.FC = () => {
    return (
        <section className="services-details">
            <div className="container">
                <div className="row">
                    {/* LEFT SIDE */}
                    <div className="col-xl-8 col-lg-7">
                        <div className="services-details__left">
                            <div className="services-details__img">
                                <img src={serviceImg1} alt="Digital Marketing Service" />
                            </div>

                            <div className="services-details__content">
                                <h3 className="services-details__title-1">
                                    Strategic Corporate Legal Advisory for Sustainable Business Growth
                                </h3>

                                <div className="services-details__shape-1"></div>

                                <p className="services-details__text-1">
                                    Our Corporate Legal Advisory service is designed to help businesses build strong,
                                    compliant, and scalable structures. We assist companies in navigating complex
                                    legal frameworks, minimizing risks, and ensuring every decision aligns with
                                    long-term business objectives.
                                </p>

                                <h3 className="services-details__title-2">Core Legal Services</h3>
                                <p className="services-details__text-2">
                                    We provide comprehensive legal support covering business structuring,
                                    regulatory compliance, and corporate governance. Our approach ensures your
                                    company operates securely while maintaining flexibility for growth.
                                </p>

                                {/* FEATURES LIST */}
                                <div className="services-details__points-box">
                                   <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Business Structuring & Setup</li>
                                        <li><span className="icon-check"></span> Regulatory Compliance</li>
                                        <li><span className="icon-check"></span> Legal Risk Assessment</li>
                                    </ul>

                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Corporate Governance</li>
                                        <li><span className="icon-check"></span> Legal Documentation</li>
                                        <li><span className="icon-check"></span> Ongoing Legal Advisory</li>
                                    </ul>
                                </div>

                                {/* SERVICE BOXES */}
                                <div className="services-details__single-service-box">
                                    <div className="row">
                                        {[
                                            { icon: icon1, text: "Business Structuring" },
                                            { icon: icon2, text: "Compliance Strategy" },
                                            { icon: icon3, text: "Risk Mitigation Problem" },
                                            { icon: icon4, text: "Legal Documentation" }
                                        ].map((item, i) => (
                                            <div key={i} className="col-xl-3 col-lg-6 col-md-6">
                                                <div className="services-details__single-service">
                                                    <div className="services-details__single-icon">
                                                        <img src={item.icon} alt={item.text} />
                                                    </div>
                                                    <p>{item.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* PROGRESS SECTION */}
                                <div className="services-details__progress-box">
                                    <div className="row">
                                        <div className="col-xl-6 col-lg-6">
                                            <div className="services-details__progress-left">
                                                <h3 className="services-details__progress-left-title">
                                                    Benefits of Our Legal Advisory
                                                </h3>
                                                <p className="services-details__progress-left-text">
                                                    Ensure your business operates within legal frameworks while maintaining
                                                    flexibility to grow. We help reduce legal exposure, improve decision-making,
                                                    and build a strong legal foundation for long-term success.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="col-xl-6 col-lg-6">
                                            <div className="services-details__progress-right">
                                                <ul className="services-details__progress-list list-unstyled">
                                                    {
                                                        skills.map((skill: Skill, index) => (
                                                            <Progresbar key={index} title={skill?.name} value={skill?.percent} />
                                                        ))
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="services-details__title-3">Why Choose Our Legal Advisory</h3>
                                <p className="services-details__text-3">
                                    We combine legal expertise with business understanding, ensuring every
                                    solution is not only compliant but also aligned with your growth strategy.
                                    Our team focuses on clarity, protection, and long-term value.
                                </p>

                                {/* WHY OUR SERVICES POINTS */}
                                <div className="services-details__points-and-img">
                                    <div className="row">
                                        <div className="col-xl-6">
                                            <ul className="services-details__points-1 list-unstyled">
                                                <li><span className="icon-check"></span> Business-Oriented Approach</li>
                                                <li><span className="icon-check"></span> Clear & Practical Solutions</li>
                                                <li><span className="icon-check"></span> Risk-Focused Strategy</li>
                                                <li><span className="icon-check"></span> Long-Term Legal Support</li>
                                            </ul>
                                        </div>

                                        <div className="col-xl-6">
                                            <div className="services-details__points-img">
                                                <img src={pointsImg} alt="Service Points" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <p className="services-details__text-4">
                                    In today’s competitive digital landscape, businesses need more than just presence—they need strategy,
                                    consistency, and measurable impact. Our approach combines creative execution with data-driven insights
                                    to ensure every campaign, design, and development effort contributes directly to your business growth.
                                </p>

                                <div className="services-details__img-two">
                                    <img src={serviceImg2} alt="Service Details" />
                                </div>

                                <h3 className="services-details__title-4">Get Started:</h3>
                                <p className="services-details__text-5">
                                    Build a strong legal foundation for your business. Our team is ready to
                                    support your company with strategic legal solutions tailored to your needs.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="col-xl-4 col-lg-5">
                        <div className="services-details__right">
                            <div className="services-details__more-services">
                                <h3>More Services</h3>
                                <span></span>
                                <ServicesList />
                            </div>

                            <div className="services-details__contact-box">
                                <h3>Contact Us</h3>
                                <span></span>
                                <p className="services-details__contact-text">
                                    Need legal guidance for your business? Contact us to discuss your needs and get tailored legal solutions.
                                </p>
                                <div className="services-details__contact-btn-box">
                                    <Link to="/contact" className="services-details__contact-btn thm-btn">
                                        <i className="icon-right"></i> Send Message
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CorporateLegalMain;