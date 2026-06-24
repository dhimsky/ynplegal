import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router';

import logo2 from '../../assets/images/resources/logo-2.png';
import FinrisContext from '../../components/context/FinrisContext';

const HeaderCommon: React.FC = () => {
    const context = useContext(FinrisContext);
    const pathName: string = useLocation().pathname;
    if (!context) throw new Error("Context Null");
    const { setIsMobile } = context;
    const isCurrent = (pathArray: string[]): boolean => {
        return pathArray.includes(pathName);
    };
    return (
        <header className="main-header-two">
            <div className="main-menu-two__top">
                <div className="main-menu-two__top-inner">
                    <ul className="list-unstyled main-menu-two__contact-list">
                        <li>
                            <div className="icon">
                                <i className="icon-phone"></i>
                            </div>
                            <div className="text">
                                <p><a href="https://wa.me/62895376941863">+62 895-3769-41863</a></p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-envelope"></i>
                            </div>
                            <div className="text">
                                <p><a href="mailto:yesanovianti03@gmail.com">yesanovianti03@gmail.com</a></p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-pin"></i>
                            </div>
                            <div className="text">
                                <p>Sleman, Yogyakarta</p>
                            </div>
                        </li>
                    </ul>
                    <p className="main-menu-two__top-welcome-text">Welcome to Our Legal Advisory Firm</p>
                    <div className="main-menu-two__top-right">
                        <div className="main-menu-two__top-time">
                            <div className="main-menu-two__top-time-icon">
                                <span className="icon-time"></span>
                            </div>
                            <p className="main-menu-two__top-text">Mon - Fri: 09:00 - 05:00</p>
                        </div>
                        <div className="main-menu-two__social">
                            <a href="https://www.linkedin.com/in/yesa-novianti?utm_source=share_via&utm_content=profile&utm_medium=member_android" target='_blank'><i className="fab fa-linkedin"></i></a>
                            <a href="https://www.instagram.com/yesa_sh" target='_blank'><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>
                </div>
            </div>
            <nav className="main-menu main-menu-two">
                <div className="main-menu-two__wrapper">
                    <div className="main-menu-two__wrapper-inner">
                        <div className="main-menu-two__left">
                            <div className="main-menu-two__logo">
                                <Link to="/">
                                    <img src={logo2} alt="Logo" />
                                </Link>
                            </div>
                        </div>
                        <div className="main-menu-two__main-menu-box">
                            <a href="#" className="mobile-nav__toggler" onClick={() => setIsMobile((pre) => !pre)}><i className="fa fa-bars"></i></a>
                            <ul className="main-menu__list">
                                <li className={`${isCurrent(["/"]) ? 'current' : ''}`}>
                                    <Link to="/">Home</Link>
                                </li>
                                <li className={`dropdown ${isCurrent(["/services", "/corporate-legal", "/contract", "/investment-legal", "/digital-legal"]) ? 'current' : ''}`}>
                                    <a href="#">Services</a>
                                    <ul>
                                        <li><Link to="/services">All Services</Link></li>
                                        <li><Link to="/corporate-legal">Corporate Legal Advisory</Link></li>
                                        <li><Link to="/contract">Contract Drafting & Review</Link></li>
                                        <li><Link to="/investment-legal">Investment Legal Services</Link></li>
                                        <li><Link to="/digital-legal">Digital Business Legal</Link></li>
                                    </ul>
                                </li>
                                <li className={`${isCurrent(["/clients"]) ? 'current' : ''}`}>
                                    <Link to="/clients">Clients</Link>
                                </li>
                                <li className={`${isCurrent(["/events"]) ? 'current' : ''}`}>
                                    <Link to="/events">Events</Link>
                                </li>
                                <li className={`dropdown ${isCurrent(["/about", "/contact", "/blog"]) ? 'current' : ''}`}>
                                    <a href="#">About</a>
                                    <ul>
                                        <li><Link to="/about">About Us</Link></li>
                                        <li><Link to="/contact">Contact</Link></li>
                                        <li><Link to="/blog">Blog</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className="main-menu-two__right">
                            <div className="main-menu-two__call">
                                <div className="main-menu-two__call-icon">
                                    <i className="icon-phone"></i>
                                </div>
                                <div className="main-menu-two__call-content">
                                    <p className="main-menu-two__call-sub-title">Call Anytime</p>
                                    <h5 className="main-menu-two__call-number">
                                        <a href="tel:9288006780">+92 ( 8800 ) - 6780</a>
                                    </h5>
                                </div>
                            </div>
                            {/* <div className="main-menu-two__search-cart-box">
                                <div className="main-menu-two__search-cart-box">
                                    <div className="main-menu-two__search-box" onClick={() => setIsSearch(pre => !pre)}>
                                        <span className="main-menu-two__search searcher-toggler-box icon-search-1"></span>
                                    </div>
                                    <div className="main-menu-two__cart-box">
                                        <Link to="/cart" className="main-menu-two__cart icon-shopping-cart"></Link>
                                    </div>
                                </div>
                            </div> */}
                            <div className="main-menu-two__btn-box">
                                <Link to="/contact" className="thm-btn thm-btn-two main-menu-two__btn">
                                    Contact us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default HeaderCommon;