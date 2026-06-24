import React from "react";
import { Link } from "react-router";

import serviceImg1 from "../../assets/images/services/serv3.png";

import serviceImg2 from "../../assets/images/services/serv3.png";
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
    { name: "Regulatory Compliance", percent: 97 },
    { name: "Capital Protection", percent: 96 },
    { name: "Investment Structuring", percent: 98 },
];

const InvestmentLegalMain: React.FC = () => {
    return (
        <section className="services-details">
            <div className="container">
                <div className="row">
                    {/* LEFT SIDE */}
                    <div className="col-xl-8 col-lg-7">
                        <div className="services-details__left">
                            <div className="services-details__img">
                                <img src={serviceImg1} alt="Investment Legal Services" />
                            </div>

                            <div className="services-details__content">
                                <h3 className="services-details__title-1">
                                    Strategic Investment Legal Services for Secure and Scalable Growth
                                </h3>

                                <div className="services-details__shape-1"></div>

                                <p className="services-details__text-1">
                                   We provide comprehensive legal support for investment activities, helping businesses
                                    structure deals, ensure regulatory compliance, and minimize potential risks. Our
                                    services are designed to support both investors and companies in building secure,
                                    transparent, and scalable investment frameworks.
                                </p>

                                <h3 className="services-details__title-2">Services Core Features</h3>
                                <p className="services-details__text-2">
                                    Our team assists in every stage of the investment process, from structuring agreements
                                    to conducting due diligence and ensuring compliance with applicable regulations. We
                                    focus on protecting your interests while enabling smooth and efficient transactions.
                                </p>

                                {/* FEATURES LIST */}
                                <div className="services-details__points-box">
                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Investment Structuring</li>
                                        <li><span className="icon-check"></span> Legal Due Diligence</li>
                                        <li><span className="icon-check"></span> Regulatory Compliance</li>
                                    </ul>

                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Risk Assessment & Mitigation</li>
                                        <li><span className="icon-check"></span> Shareholder Agreements</li>
                                        <li><span className="icon-check"></span> Transaction Documentation</li>
                                    </ul>
                                </div>

                                {/* SERVICE BOXES */}
                                <div className="services-details__single-service-box">
                                    <div className="row">
                                        {[
                                            { icon: icon1, text: "Deal Structuring Strategy" },
                                            { icon: icon2, text: "Investment Risk Analysis" },
                                            { icon: icon3, text: "Legal Compliance Review" },
                                            { icon: icon4, text: "Investor Agreement Drafting" }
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
                                                    Benefits of Our Services
                                                </h3>
                                                <p className="services-details__progress-left-text">
                                                   Navigate complex investment landscapes with confidence. Our legal
                                                    expertise helps ensure your investments are secure, compliant, and
                                                    structured for long-term growth while minimizing exposure to risk.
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

                                <h3 className="services-details__title-3">Why Choose Our Service</h3>
                                <p className="services-details__text-3">
                                    We combine legal precision with strategic insight to support your investment journey.
                                    Our approach ensures every deal is structured with clarity, compliance, and a focus on
                                    sustainable value creation.
                                </p>

                                {/* WHY OUR SERVICES POINTS */}
                                <div className="services-details__points-and-img">
                                    <div className="row">
                                        <div className="col-xl-6">
                                            <ul className="services-details__points-1 list-unstyled">
                                               <li><span className="icon-check"></span> Strategic Legal Guidance</li>
                                                <li><span className="icon-check"></span> Risk-First Approach</li>
                                                <li><span className="icon-check"></span> Compliance Assurance</li>
                                                <li><span className="icon-check"></span> Scalable Investment Structures</li>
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
                                   Successful investments require more than capital — they require strong legal
                                    foundations. With the right structure and protection, your investments can grow
                                    sustainably and securely.
                                </p>

                                <div className="services-details__img-two">
                                    <img src={serviceImg2} alt="Service Details" />
                                </div>

                                <h3 className="services-details__title-4">Get Started:</h3>
                                <p className="services-details__text-5">
                                   Partner with us to ensure your investment activities are legally sound, strategically
                                    structured, and built for long-term success.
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
                                    Looking for secure and compliant investment solutions? Let’s talk.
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

export default InvestmentLegalMain;