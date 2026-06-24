import React from "react";

// ✅ Import local images
import awardImg1 from "../../assets/images/resources/awards-one-img-1.jpg";
import awardImg2 from "../../assets/images/resources/awards-one-img-2.jpg";

import AdvanceCountUp from "../../components/elements/AdvanceCountUp"; 

const AwardsA: React.FC = () => {
    return (
        <section className="awards-one">
            <div className="container">
                <div className="row">

                    {/* LEFT SIDE */}
                    <div className="col-xl-7">
                        <div className="awards-one__left"
                            data-aos="fade-right"
                            data-aos-duration="1200"
                            data-aos-delay="300"
                        >

                            <div className="section-title-two text-left sec-title-animation animation-style2">
                                <div className="section-title-two__tagline-box">
                                    <div className="section-title-two__tagline-icon-box">
                                        <div className="section-title-two__tagline-icon-1"></div>
                                        <div className="section-title-two__tagline-icon-2"></div>
                                    </div>
                                    <span className="section-title-two__tagline">Professional Highlights</span>
                                </div>

                                <h2 className="section-title-two__title title-animation">
                                    Trusted legal advisor for <br />
                                    <span>business & investment growth.</span>
                                </h2>
                            </div>

                            <div className="awards-one__img-box">
                                <div className="awards-one__img">
                                    <img src={awardImg1} alt="Business Legal Advisory" />
                                </div>

                                <div className="awards-one__img-2">
                                    <img src={awardImg2} alt="Investment Legal Support" />

                                    <div className="awards-one__experience-box">
                                        <div className="awards-one__count count-box">
                                            <h3 className="count-text">
                                                <AdvanceCountUp ending={10} />
                                            </h3>
                                            <span>+</span>
                                        </div>
                                        <p className="awards-one__count-text">
                                            Corporate Clients Handled
                                        </p>
                                    </div>

                                    <div className="awards-one__shape-1"></div>
                                    <div className="awards-one__shape-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="col-xl-5">
                        <div className="awards-one__right">
                            <ul className="awards-one__awards-list list-unstyled">

                                <li>
                                    <div className="icon">
                                        <span className="icon-trophy-1"></span>
                                    </div>
                                    <div className="content">
                                        <h3>Corporate & Business Legal Advisory</h3>
                                        <p>
                                            Providing strategic legal advice to companies in building
                                            compliant, structured, and sustainable business operations.
                                        </p>
                                        <div className="awards-one__tag-and-date">
                                            <div className="awards-one__tag">
                                                <p>
                                                    <span className="icon-sparkle"></span>Core Expertise
                                                </p>
                                            </div>
                                            <div className="awards-one__date">
                                                <p>
                                                    <span className="fas fa-calendar-alt"></span> Ongoing
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                <li>
                                    <div className="icon">
                                        <span className="icon-trophy-1"></span>
                                    </div>
                                    <div className="content">
                                        <h3>Investment Legal Structuring</h3>
                                        <p>
                                            Supporting stock and crypto-asset investment structures with
                                            strong legal frameworks and risk mitigation strategies.
                                        </p>
                                        <div className="awards-one__tag-and-date">
                                            <div className="awards-one__tag">
                                                <p>
                                                    <span className="icon-sparkle"></span>Specialization
                                                </p>
                                            </div>
                                            <div className="awards-one__date">
                                                <p>
                                                    <span className="fas fa-calendar-alt"></span> Ongoing
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                <li>
                                    <div className="icon">
                                        <span className="icon-trophy-1"></span>
                                    </div>
                                    <div className="content">
                                        <h3>Digital & E-Commerce Legal Support</h3>
                                        <p>
                                            Advising digital businesses on platform agreements, compliance,
                                            and partnership structures in modern commerce ecosystems.
                                        </p>
                                        <div className="awards-one__tag-and-date">
                                            <div className="awards-one__tag">
                                                <p>
                                                    <span className="icon-sparkle"></span>Industry Focus
                                                </p>
                                            </div>
                                            <div className="awards-one__date">
                                                <p>
                                                    <span className="fas fa-calendar-alt"></span> Ongoing
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>
                    {/* END RIGHT SIDE */}

                </div>
            </div>
        </section>
    );
};

export default AwardsA;
