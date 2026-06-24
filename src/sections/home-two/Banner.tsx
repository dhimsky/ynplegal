import React, { useState } from 'react';
// import { Link } from 'react-router';

// Import images
import sliderShape1 from '../../assets/images/shapes/main-slider-shape-1.png';
import sliderShape2 from '../../assets/images/shapes/main-slider-shape-2.png';
import sliderShape3 from '../../assets/images/shapes/main-slider-shape-3.png';
import sliderShape4 from '../../assets/images/shapes/main-slider-shape-4.png';
import sliderImg from '../../assets/images/resources/main-slider-img-1-1.png';
import clientImg1 from '../../assets/images/resources/main-slider-satisfied-client-1-1.jpeg';
import clientImg2 from '../../assets/images/resources/main-slider-satisfied-client-1-2.jpg';
import ratingLogo from '../../assets/images/resources/main-slider-rating-content-logo.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import AdvanceCountUp from '../../components/elements/AdvanceCountUp';


const Banner: React.FC = () => {
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    // Slider items data array
    const sliderItems = [
        {
            id: 1,
            title: 'Legal Strategy',
            titleHighlight: 'For Your Business Growth',
            description: 'We help businesses and investors build legally sound, compliant, and scalable structures through strategic legal advisory and risk mitigation.',
            buttonText: 'Book Consultation',
            buttonLink: '/contact',
            happyClients: 25,
            positiveRating: 2
        },
        {
            id: 2,
            title: 'Business Protection',
            titleHighlight: 'Before Problems Arise',
            description: 'From contract drafting to legal review, we ensure every agreement is clear, enforceable, and designed to minimize risk.',
            buttonText: 'Review My Contract',
            buttonLink: '/contact',
            happyClients: 20,
            positiveRating: 1,
        },
        {
            id: 3,
            title: 'Secure Investment',
            titleHighlight: 'With Legal Precision & Clarity',
            description: 'Expert legal support for stock and crypto investments, ensuring compliance, capital protection, and long-term sustainability.',
            buttonText: 'Get Legal Advice',
            buttonLink: '/contact',
            happyClients: 15,
            positiveRating: 3
        }
    ];

    return (
        <section className="main-slider">
            <div className="main-slider__shape-bg-2"></div>
            <div className="main-slider__shape-bg"></div>
            <div className="main-slider__shape-bg-3 img-bounce"></div>
            <div className="main-slider__shape-1 zoominout">
                <img src={sliderShape1} alt="" />
            </div>
            <div className="main-slider__shape-2 rotate-me">
                <img src={sliderShape2} alt="" />
            </div>
            <div className="main-slider__shape-3 float-bob-x">
                <img src={sliderShape3} alt="" />
            </div>
            <div className="main-slider__shape-4 rotate-me">
                <img src={sliderShape4} alt="" />
            </div>
            <div className="main-slider__carousel owl-carousel owl-theme">
                <Swiper
                    modules={[Navigation, Autoplay, EffectFade]}
                    spaceBetween={0}
                    effect="fade"
                    slidesPerView={1}
                    autoplay={{
                        delay: 6000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    speed={1000}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    onSwiper={setSwiperInstance}
                >
                    {sliderItems.map((item, index) => (
                        <SwiperSlide
                            key={item.id}
                        >
                            <div className={`item ${index === activeIndex ? "active" : ""}`}>
                                <div className="main-slider__img-box">
                                    <div className="main-slider__img">
                                        <img src={sliderImg} alt="" />
                                        <div className="main-slider__img-shape-box ">
                                            <div className="main-slider__img-shape-1">
                                                <div className="main-slider__img-shape-2"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="container custom-desktop-padding">
                                    <div className="main-slider__content">
                                        <div className="main-slider__title-box">
                                            <h2 className="main-slider__title">{item.title} <span>{item.titleHighlight} <br />
                                                </span></h2>
                                            <div className="main-slider__btn">
                                                <a href={item.buttonLink}><span className="icon-right"></span>{item.buttonText}</a>
                                            </div>
                                        </div>
                                        <p className="main-slider__text">{item.description}</p>
                                        <div className="main-slider__satisfied-client-and-rating-box">
                                            <div className="main-slider__satisfied-client-box">
                                                <ul className="list-unstyled main-slider__satisfied-client-list">
                                                    <li>
                                                        <div className="main-slider__satisfied-client-img">
                                                            <img src={clientImg1} alt="" />
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="main-slider__satisfied-client-img">
                                                            <img src={clientImg2} alt="" />
                                                        </div>
                                                    </li>
                                                </ul>
                                                <div className="main-slider__satisfied-client-content">
                                                    <div className="main-slider__satisfied-client-count count-box">
                                                        <h4 className="count-text" ><AdvanceCountUp ending={item?.happyClients} /> </h4>
                                                        <span className="main-slider__satisfied-client-count-plus">+</span>
                                                    </div>
                                                    <p className="main-slider__satisfied-client-count-text">Happy Clients </p>
                                                </div>
                                            </div>
                                            <div className="main-slider__rating-box">
                                                <div className="main-slider__rating-count count-box">
                                                    <h3 className="count-text" ><AdvanceCountUp ending={item?.positiveRating} /> </h3>
                                                    <span className="main-slider__satisfied-client-count-letter">k</span>
                                                </div>
                                                <div className="main-slider__rating-content">
                                                    <p className="main-slider__rating-content-sub-title">Positive Rating</p>
                                                    <div className="main-slider__rating-content-logo">
                                                        <img src={ratingLogo} alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="owl-nav " style={{ zIndex: 111 }}>
                    <button
                        onClick={() => swiperInstance?.slidePrev()}
                        className="owl-prev"
                        aria-label="Previous Slide"
                        type="button"
                    >
                        <span className="icon-right-arrow-1"></span>
                    </button>
                    <button
                        onClick={() => swiperInstance?.slideNext()}
                        className="owl-next"
                        aria-label="Next Slide"
                        type="button"
                    >
                        <span className="icon-right-arrow-1"></span>
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Banner;