import React from 'react';
import { Link } from 'react-router';

import ctaImg from '../../assets/images/resources/cta-one-img-1.png';
import ctaBg from '../../assets/images/shapes/cta-one-shape-bg.png';
import whyChooseBg from '../../assets/images/shapes/why-choose-two-shape-bg.png';
import whyChooseStar from '../../assets/images/shapes/why-choose-two-star.png';
import reviewShape from '../../assets/images/shapes/why-choose-two-review-shape-1.png';
import whyChooseImg from '../../assets/images/resources/why-choose-two-img-1.png';
import pointIcon1 from '../../assets/images/icon/why-choose-two-point-icon-1.png';
import pointIcon2 from '../../assets/images/icon/why-choose-two-point-icon-2.png';
import AdvanceCountUp from '../../components/elements/AdvanceCountUp';
import TextAnimation from '../../components/elements/TextAnimation';

const WhyChooseTwo: React.FC = () => {
    return (
        <>
            {/* CTA Section */}
            <section className="cta-one">
                <div className="container">
                    <div className="cta-one__inner">
                        <div className="cta-one__img">
                            <img src={ctaImg} alt="Start your journey" />
                        </div>
                        <div className="cta-one__inner-content">
                            <div
                                className="cta-one__shape-bg" style={{ backgroundImage: `url(${ctaBg})` }} ></div>
                            <h3 className="cta-one__title">
                                Start your business with <br /> strategic legal protection.
                            </h3>
                            <div className="cta-one__btn">
                                <Link to="/contact">
                                    Get Started <span className="icon-right-arrow-1"></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="why-choose-two">
                <div
                    className="why-choose-two__shape-bg" style={{ backgroundImage: `url(${whyChooseBg})` }} ></div>

                <div className="why-choose-two__star zoominout">
                    <img src={whyChooseStar} alt="Star shape" />
                </div>

                <div className="container">
                    <div className="row">
                        {/* Left Side */}
                        <div className="col-xl-5">
                            <div className="why-choose-two__left">
                                <div className="why-choose-two__review">
                                    <div className="why-choose-two__review-shape">
                                        <img src={reviewShape} alt="Review shape" />
                                    </div>
                                    <div className="why-choose-two__review-count-box">
                                        <div className="why-choose-two__review-count count-box">
                                            <p className="count-text" >
                                                <AdvanceCountUp ending={10} durations={3} />
                                            </p>
                                            <span className="why-choose-two__count-letter">k</span>
                                        </div>
                                        <p className="why-choose-two__review-count-text">Reviews</p>
                                    </div>
                                </div>

                                <div className="why-choose-two__rating">
                                    <div className="why-choose-two__rating-count count-box">
                                        <p className="count-text" >
                                            <AdvanceCountUp ending={5} />
                                        </p>
                                        <span className="why-choose-two__rating-count-letter">k</span>
                                    </div>

                                    <div className="why-choose-two__rating-content">
                                        <form className="why-choose-two__star-rating">
                                            <input type="radio" id="3-stars" name="rating" value="3" />
                                            <label htmlFor="3-stars" className="star">
                                                &#9733;
                                            </label>
                                            <input type="radio" id="2-stars" name="rating" value="2" />
                                            <label htmlFor="2-stars" className="star">
                                                &#9733;
                                            </label>
                                            <input type="radio" id="1-star" name="rating" value="1" />
                                            <label htmlFor="1-star" className="star">
                                                &#9733;
                                            </label>
                                        </form>
                                        <p className="why-choose-two__rating-text">Average Rating</p>
                                    </div>
                                </div>

                                <div className="why-choose-two__img-box">
                                    <div className="why-choose-two__img">
                                        <img src={whyChooseImg} alt="Why choose us" />
                                        <div className="why-choose-two__shape-box">
                                            <div className="why-choose-two__shape-1">
                                                <div className="why-choose-two__shape-2"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="col-xl-7">
                            <div className="why-choose-two__right">
                                <div className="section-title-two text-left sec-title-animation animation-style2">
                                    <div className="section-title-two__tagline-box">
                                        <div className="section-title-two__tagline-icon-box">
                                            <div className="section-title-two__tagline-icon-1"></div>
                                            <div className="section-title-two__tagline-icon-2"></div>
                                        </div>
                                        <span className="section-title-two__tagline">Why Choose Us</span>
                                    </div>
                                    <h2 className="section-title-two__title title-animation section-title-responsive">
                                        <TextAnimation text='Protect your business with' textColor='black' isSpan={false} />
                                        <TextAnimation text='strategic legal expertise' textColor='#6232F8' isSpan={false} />
                                    </h2>
                                </div>

                                <p className="why-choose-two__text">
                                    We provide practical legal solutions designed to minimize risk, ensure compliance,
                                    and support sustainable business growth in an increasingly complex environment.
                                </p>

                                <ul className="list-unstyled why-choose-two__points">
                                    <li>
                                        <div className="icon">
                                            <img src={pointIcon1} alt="Strategic Legal Solutions" />
                                        </div>
                                        <div className="content">
                                            <h4>
                                                <Link to="/about">
                                                    Strategic Legal Solutions
                                                </Link>
                                            </h4>
                                            <p>
                                                Every solution is tailored to your business model, ensuring legal clarity,
                                                risk protection, and long-term scalability.
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <img src={pointIcon2} alt="Expert Legal Advisory" />
                                        </div>
                                        <div className="content">
                                            <h4>
                                                <Link to="/about">
                                                    Expert Legal Advisory
                                                </Link>
                                            </h4>
                                            <p>
                                                Gain access to experienced legal professionals who understand business,
                                                investment, and digital regulatory frameworks.
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default WhyChooseTwo;
