import React from 'react';
import userImg from '../../assets/images/resources/cta-three-user-img-1.jpg';
import bgShape from '../../assets/images/shapes/cta-three-left-content-shape-bg.png';

const ContactInner: React.FC = () => { 
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = formData.get('name');
        const email = formData.get('email');
        const inquiry = formData.get('inquiry');
        const details = formData.get('details');

        const message = `Hello, I would like to request a legal consultation:

    Name: ${name}
    Email: ${email}
    Inquiry: ${inquiry}
    Details: ${details}`;

        const phoneNumber = '62895376941863';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
    };

    return (
        <section className="cta-three">
            <div className="container">
                <div className="row">
                    {/* Left Section */}
                    <div className="col-xl-5 col-lg-6">
                        <div className="cta-three__left">
                            <div className="cta-three__left-content">
                                <div
                                    className="cta-three__left-content-shape-bg"
                                    style={{ backgroundImage: `url(${bgShape})` }}
                                ></div>

                                <div className="cta-three__title-box">
                                    <div className="cta-three__title-tagline-box">
                                        <div className="cta-three__title-tagline-icon-box">
                                            <div className="cta-three__title-tagline-icon-1"></div>
                                            <div className="cta-three__title-tagline-icon-2"></div>
                                        </div>
                                        <span className="cta-three__title-tagline">Legal Consultation</span>
                                    </div>
                                    <h2 className="cta-three__title">
                                        Need legal clarity for your <br /> business or investment?
                                    </h2>
                                </div>

                                <p className="cta-three__text">
                                    Get strategic legal advice to protect your business, <br /> minimize risk, and support sustainable growth.
                                </p>

                                <div className="cta-three__user">
                                    <div className="cta-three__user-img">
                                        <img src={userImg} alt="Business & Investment Legal Consultant" />
                                    </div>
                                    <div className="cta-three__user-content">
                                        <p className="cta-three__user-name">Yesa Novianti Putri Ashari, S.H., C.NS.</p>
                                        <span className="cta-three__user-sub-title">Business & Investment Legal Consultant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="col-xl-7 col-lg-6">
                        <div className="cta-three__right">
                            <form
                                onSubmit={handleSubmit}
                                className="contact-form-validated cta-three__form"
                            >
                                <div className="row">
                                    <div className="col-xl-6 col-lg-6 col-md-6">
                                        <div className="cta-three__input-box">
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="col-xl-6 col-lg-6 col-md-6">
                                        <div className="cta-three__input-box">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Email Address"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="col-xl-12 col-lg-12">
                                        <div className="cta-three__input-box">
                                            <input
                                                type="text"
                                                name="inquiry"
                                                placeholder="Inquiry About"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="col-xl-12">
                                        <div className="cta-three__input-box text-message-box">
                                            <textarea
                                                name="details"
                                                placeholder="Write Details"
                                                rows={4}
                                            ></textarea>
                                        </div>

                                        <div className="cta-three__btn-box">
                                            <button
                                                type="submit"
                                                className="cta-three__btn thm-btn thm-btn-two"
                                            >
                                                <span className="icon-right"></span> Send Message
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>

                            <div className="result"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactInner;
