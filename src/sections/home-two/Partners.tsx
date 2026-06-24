import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
// Image imports
import partners1 from '../../assets/images/partners/1.png';
import partners2 from '../../assets/images/partners/2.png';
import partners3 from '../../assets/images/partners/3.png';
import partners4 from '../../assets/images/partners/4.png';
import partners5 from '../../assets/images/partners/5.png';
import partners6 from '../../assets/images/partners/6.png';
import partners7 from '../../assets/images/partners/7.png';
import partners8 from '../../assets/images/partners/8.png';
import partners9 from '../../assets/images/partners/9.png';
import partners10 from '../../assets/images/partners/10.png';
import partners11 from '../../assets/images/partners/11.png';
import partners12 from '../../assets/images/partners/12.png';
import partners13 from '../../assets/images/partners/13.png';

// Brand data array
const brandData = [
    { id: 1, image: partners1, alt: 'partners 1' },
    { id: 2, image: partners2, alt: 'partners 2' },
    { id: 3, image: partners3, alt: 'partners 3' },
    { id: 4, image: partners4, alt: 'partners 4' },
    { id: 5, image: partners5, alt: 'partners 5' },
    { id: 6, image: partners6, alt: 'partners 6' },
    { id: 7, image: partners7, alt: 'partners 7' },
    { id: 8, image: partners8, alt: 'partners 8' },
    { id: 9, image: partners9, alt: 'partners 9' },
    { id: 10, image: partners10, alt: 'partners 10' },
    { id: 11, image: partners11, alt: 'partners 11' },
    { id: 12, image: partners12, alt: 'partners 12' },
    { id: 13, image: partners13, alt: 'partners 13' },
];

const Partners: React.FC = () => {
    return (
        <section className="brand-one">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-xl-3 col-lg-4 col-md-5">
                        <div className="brand-one__left">
                            <p className="brand-one__text">
                               Trusted by <span>growing companies</span> for strategic legal advisory
                            </p>
                        </div>
                    </div>
                    <div className="col-xl-9 col-lg-8 col-md-7">
                        <div className="brand-one__right">
                            <div className="brand-one__carousel ">
                                <Swiper
                                    className='project-carousel'
                                    modules={[Autoplay]}
                                    spaceBetween={2}
                                    slidesPerView={3}
                                    loop={true}
                                    autoplay={{
                                        delay: 3000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: false,
                                    }}
                                    speed={1000}
                                    breakpoints={{
                                        0: {
                                            slidesPerView: 1,
                                        },
                                        768: {
                                            slidesPerView: 2,
                                        },
                                        1024: {
                                            slidesPerView: 3,
                                        },
                                    }}
                                >
                                    {brandData.map((brand) => (
                                        <SwiperSlide key={`project-${brand?.id}`}>
                                            <div className="item" >
                                                <div className="brand-one__single" >
                                                    <div className="brand-one__img">
                                                        <img src={brand.image} alt={brand.alt} />
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;