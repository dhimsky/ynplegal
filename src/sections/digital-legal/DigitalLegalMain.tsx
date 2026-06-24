import React from "react";
import { Link } from "react-router";

import serviceImg1 from "../../assets/images/services/serv4.png";

import serviceImg2 from "../../assets/images/services/serv4.png";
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
    { name: "Digital Compliance", percent: 96 },
    { name: "Data Protection", percent: 97 },
    { name: "Platform Security", percent: 95 },
];

const DigitalLegalMain: React.FC = () => {
    return (
        <section className="services-details">
            <div className="container">
                <div className="row">
                    {/* LEFT SIDE */}
                    <div className="col-xl-8 col-lg-7">
                        <div className="services-details__left">
                            <div className="services-details__img">
                                <img src={serviceImg1} alt="Digital Business Legal Services" />
                            </div>

                            <div className="services-details__content">
                                <h3 className="services-details__title-1">
                                    Legal Solutions for Digital Businesses and Technology-Driven Growth
                                </h3>

                                <div className="services-details__shape-1"></div>

                                <p className="services-details__text-1">
                                   We provide legal support tailored for digital businesses, startups, and technology
                                    platforms. From compliance and data protection to platform policies and digital
                                    transactions, our services help ensure your business operates securely and in
                                    accordance with evolving regulations.
                                </p>

                                <h3 className="services-details__title-2">Services Core Features</h3>
                                <p className="services-details__text-2">
                                    Our approach combines legal expertise with a deep understanding of digital ecosystems.
                                    We help you build, launch, and scale your digital business with strong legal
                                    foundations while minimizing risks in a rapidly changing environment.
                                </p>

                                {/* FEATURES LIST */}
                                <div className="services-details__points-box">
                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> Digital Compliance Advisory</li>
                                        <li><span className="icon-check"></span> Data Protection & Privacy</li>
                                        <li><span className="icon-check"></span> Platform Terms & Policies</li>
                                    </ul>

                                    <ul className="services-details__points-list list-unstyled">
                                        <li><span className="icon-check"></span> E-Commerce Legal Support</li>
                                        <li><span className="icon-check"></span> Technology Agreements</li>
                                        <li><span className="icon-check"></span> Risk Management Strategy</li>
                                    </ul>
                                </div>

                                {/* SERVICE BOXES */}
                                <div className="services-details__single-service-box">
                                    <div className="row">
                                        {[
                                            { icon: icon1, text: "Digital Compliance Strategy" },
                                            { icon: icon2, text: "User Data Protection Framework" },
                                            { icon: icon3, text: "Platform Policy Drafting" },
                                            { icon: icon4, text: "Tech Agreement Structuring" }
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
                                                   Build your digital business with confidence. We ensure your platform,
                                                    operations, and user interactions are legally protected, compliant,
                                                    and ready to scale in a competitive digital landscape.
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
                                    We understand the challenges of operating in the digital space. Our team delivers
                                    practical, forward-thinking legal solutions designed to support innovation while
                                    ensuring compliance and protection.
                                </p>

                                {/* WHY OUR SERVICES POINTS */}
                                <div className="services-details__points-and-img">
                                    <div className="row">
                                        <div className="col-xl-6">
                                            <ul className="services-details__points-1 list-unstyled">
                                              <li><span className="icon-check"></span> Digital-Focused Expertise</li>
                                                <li><span className="icon-check"></span> Scalable Legal Frameworks</li>
                                                <li><span className="icon-check"></span> Data Protection First</li>
                                                <li><span className="icon-check"></span> Future-Ready Compliance</li>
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
                                   In a fast-moving digital world, strong legal foundations are essential. We help your
                                    business stay compliant, protected, and ready to adapt to new technologies and
                                    regulations.
                                </p>

                                <div className="services-details__img-two">
                                    <img src={serviceImg2} alt="Service Details" />
                                </div>

                                <h3 className="services-details__title-4">Get Started:</h3>
                                <p className="services-details__text-5">
                                   Let us support your digital journey with legal strategies that enable innovation,
                                    reduce risk, and drive sustainable growth.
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
                                    Building a digital business? We’re here to support you legally.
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

export default DigitalLegalMain;