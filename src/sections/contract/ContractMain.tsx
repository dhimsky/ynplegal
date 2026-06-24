import React from "react";
import { Link } from "react-router";

import serviceImg1 from "../../assets/images/services/serv2.png";

import serviceImg2 from "../../assets/images/services/serv2.png";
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
    { name: "Contract Accuracy", percent: 98 },
    { name: "Risk Mitigation", percent: 96 },
    { name: "Clause Clarity", percent: 97 },
];

const ContarctMain: React.FC = () => {
    return (
        <section className="services-details">
            <div className="container">
                <div className="row">
                    {/* LEFT SIDE */}
                    <div className="col-xl-8 col-lg-7">
                        <div className="services-details__left">
                            <div className="services-details__img">
                                <img src={serviceImg1} alt="Contract Drafting & Review" />
                            </div>

                            <div className="services-details__content">
                                <h3 className="services-details__title-1">
                                    Professional Contract Drafting & Review for Secure Business Agreements
                                </h3>

                                <div className="services-details__shape-1"></div>

                                <p className="services-details__text-1">
                                   We provide professional contract drafting and review services to ensure your business
                                    agreements are clear, legally sound, and aligned with your objectives. Our approach
                                    focuses on minimizing risks, protecting your interests, and creating strong,
                                    enforceable agreements for long-term business success.
                                </p>

                                <h3 className="services-details__title-2">Services Core Features</h3>
                                <p className="services-details__text-2">
                                    Our team carefully analyzes every clause and structure within your contracts to ensure
                                    accuracy, compliance, and clarity. We tailor each agreement to fit your specific business
                                    needs while identifying potential risks and areas for improvement.
                                </p>

                                {/* FEATURES LIST */}
                                <div className="services-details__points-box">
                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Custom Contract Drafting</li>
                                        <li><span className="icon-check"></span> Contract Review & Analysis</li>
                                        <li><span className="icon-check"></span> Risk Identification</li>
                                    </ul>

                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Compliance Assurance</li>
                                        <li><span className="icon-check"></span> Clear Terms & Conditions</li>
                                        <li><span className="icon-check"></span> Business Protection Strategy</li>
                                    </ul>
                                </div>

                                {/* SERVICE BOXES */}
                                <div className="services-details__single-service-box">
                                    <div className="row">
                                        {[
                                            { icon: icon1, text: "Agreement Structuring" },
                                            { icon: icon2, text: "Clause Optimization" },
                                            { icon: icon3, text: "Legal Risk Evaluation" },
                                            { icon: icon4, text: "Customized Documentation" } 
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
                                                   Ensure every agreement you sign is secure, transparent, and aligned with
                                                    your business goals. Our contract services help reduce legal risks,
                                                    prevent disputes, and provide a strong foundation for professional
                                                    partnerships.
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
                                    We combine strategic insight with professional expertise to deliver contracts that are
                                    not only legally structured but also aligned with your business vision. Every document is
                                    crafted with precision, clarity, and a focus on long-term value.
                                </p>

                                {/* WHY OUR SERVICES POINTS */}
                                <div className="services-details__points-and-img">
                                    <div className="row">
                                        <div className="col-xl-6">
                                            <ul className="services-details__points-1 list-unstyled">
                                               <li><span className="icon-check"></span> Tailored Agreements</li>
                                                <li><span className="icon-check"></span> Risk Reduction Focus</li>
                                                <li><span className="icon-check"></span> Clear & Transparent Terms</li>
                                                <li><span className="icon-check"></span> Business-Oriented Approach</li>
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
                                   Strong contracts are the backbone of successful business relationships. With the right
                                    structure and clarity, your agreements become powerful tools that protect your
                                    interests and support sustainable growth.
                                </p>

                                <div className="services-details__img-two">
                                    <img src={serviceImg2} alt="Service Details" />
                                </div>

                                <h3 className="services-details__title-4">Get Started:</h3>
                                <p className="services-details__text-5">
                                   Work with us to create and review contracts that safeguard your business and give you
                                    confidence in every agreement you make.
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
                                    Need help drafting or reviewing your contracts? Let’s discuss your requirements.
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

export default ContarctMain;