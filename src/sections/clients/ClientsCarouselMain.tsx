import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { clientsMembersPage, brandsMembersPage , partnersMembersPage} from '../../contents/clients/clients';
import type { TeamMember } from '../../contents/team/teamType';
import TextAnimation from '../../components/elements/TextAnimation';

const ClientsCarouselMain: React.FC = () => {
    return (
        <section className="team-carousel-page">
            <div className="container">
                <div className="section-title-two text-center sec-title-animation animation-style1">
                    <h2 className="section-title-two__title title-animation">
                        <TextAnimation text='Trusted by' textColor='black' isSpan={false} />
                        <TextAnimation text={`Corporate Clients`} textColor='#6232F8' isSpan={false} />
                        <br />
                        <span></span>
                    </h2>
                </div>
                <div className="team-carousel-style owl-carousel owl-theme carousel-dot-style" style={{marginBottom:"100px"}}>
                    <Swiper
                        slidesPerView={4}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        speed={1000}
                        modules={[Navigation, Autoplay, Pagination]}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 10 },
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 20 },
                        }}
                        className="team-one__carousel" >
                        {clientsMembersPage.map((member: TeamMember) => (
                            <SwiperSlide key={member.id}>
                                <div className="item">
                                    <div className="team-page__single">
                                        <div className="team-page__img-box">
                                            <div className="team-page__img">
                                                <img src={member.image} alt={member.name} />
                                            </div>
                                        </div>
                                        <div className="team-page__content">
                                            <h4 className="team-page__title">
                                                <a href={member.link}>{member.name}</a>
                                            </h4>
                                            <p className="team-page__text">{member.position}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="section-title-two text-center sec-title-animation animation-style1">
                    <h2 className="section-title-two__title title-animation">
                        <TextAnimation text='Trusted Brands &' textColor='black' isSpan={false} />
                        <TextAnimation text={`Business Partners`} textColor='#6232F8' isSpan={false} />
                        <br />
                        <span></span>
                    </h2>
                </div>
                <div className="team-carousel-style owl-carousel owl-theme carousel-dot-style" style={{marginBottom:"100px"}}>
                    <Swiper
                        slidesPerView={4}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        speed={1000}
                        modules={[Navigation, Autoplay, Pagination]}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 10 },
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 20 },
                        }}
                        className="team-one__carousel" >
                        {brandsMembersPage.map((member: TeamMember) => (
                            <SwiperSlide key={member.id}>
                                <div className="item">
                                    <div className="team-page__single">
                                        <div className="team-page__img-box">
                                            <div className="team-page__img">
                                                <img src={member.image} alt={member.name} />
                                            </div>
                                        </div>
                                        <div className="team-page__content">
                                            <h4 className="team-page__title">
                                                <a href={member.link}>{member.name}</a>
                                            </h4>
                                            <p className="team-page__text">{member.position}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="section-title-two text-center sec-title-animation animation-style1">
                    <h2 className="section-title-two__title title-animation">
                        <TextAnimation text='collaborate with' textColor='black' isSpan={false} />
                        <TextAnimation text={`strategic partners`} textColor='#6232F8' isSpan={false} />
                        <br />
                        <span></span>
                    </h2>
                </div>
                <div className="team-carousel-style owl-carousel owl-theme carousel-dot-style">
                    <Swiper
                        slidesPerView={4}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        speed={1000}
                        modules={[Navigation, Autoplay, Pagination]}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 10 },
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 20 },
                        }}
                        className="team-one__carousel" >
                        {partnersMembersPage.map((member: TeamMember) => (
                            <SwiperSlide key={member.id}>
                                <div className="item">
                                    <div className="team-page__single">
                                        <div className="team-page__img-box">
                                            <div className="team-page__img">
                                                <img src={member.image} alt={member.name} />
                                            </div>
                                        </div>
                                        <div className="team-page__content">
                                            <h4 className="team-page__title">
                                                <a href={member.link}>{member.name}</a>
                                            </h4>
                                            <p className="team-page__text">{member.position}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section >
    );
};

export default ClientsCarouselMain;