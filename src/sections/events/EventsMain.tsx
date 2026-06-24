import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./event.css"

import { events } from "../../contents/event/event";
import type { EventPage } from "../../contents/event/eventType";

const EventsMain: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 6;

    const totalPages = Math.ceil(events.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentEvents = events.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) setCurrentPage(page);
    };

    return (
        <section className="blog-page event-page">
            <div className="container">
                <div className="row">
                    {currentEvents.map((event: EventPage) => (
                        <div key={event.id} className="col-xl-4 col-lg-6 col-md-6">
                            <div className="blog-two__single">
                                <div className="blog-two__img event-two__img">
                                    <Swiper
                                        modules={[Navigation, Pagination]}
                                        navigation={{
                                            nextEl: `.event-next-${event.id}`,
                                            prevEl: `.event-prev-${event.id}`,
                                        }}
                                        pagination={{
                                            el: `.event-dots-${event.id}`,
                                            clickable: true,
                                        }}
                                        loop={event.images.length > 1}
                                        className="event-two__swiper"
                                    >
                                        {event.images.map((img, idx) => (
                                            <SwiperSlide key={idx}>
                                                <img src={img} alt={`${event.title} ${idx + 1}`} />
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>

                                    {event.images.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                className={`event-two__nav event-two__nav--prev event-prev-${event.id}`}
                                                aria-label="Previous image"
                                            >
                                                ‹
                                            </button>
                                            <button
                                                type="button"
                                                className={`event-two__nav event-two__nav--next event-next-${event.id}`}
                                                aria-label="Next image"
                                            >
                                                ›
                                            </button>
                                            <div className={`event-two__dots event-dots-${event.id}`}></div>
                                        </>
                                    )}

                                    <div className="blog-two__plus">
                                        <a href={event.link} target="_blank" rel="noopener noreferrer">
                                            <span className="icon-plus"></span>
                                        </a>
                                    </div>
                                </div>

                                <div className="blog-two__content">
                                    <div className="event-two__date">
                                        <p>
                                            {event.date}
                                            {event.time && <> &bull; {event.time}</>}{" "}
                                            <span className="icon-calendar"></span>
                                        </p>
                                    </div>

                                    <div className="blog-two__content-inner">
                                        <ul className="list-unstyled blog-two__tag">
                                            {event.tags.map((tag, index) => (
                                                <li key={index}>
                                                    <p>{tag}</p>
                                                </li>
                                            ))}
                                        </ul>

                                        <h3 className="blog-two__title">
                                            <a href={event.link} target="_blank" rel="noopener noreferrer">{event.title}</a>
                                        </h3>

                                        {event.location && (
                                            <p className="event-two__location">{event.location}</p>
                                        )}

                                        {event.priceFrom && (
                                            <p className="event-two__price">
                                                Mulai dari <strong>{event.priceFrom}</strong>
                                            </p>
                                        )}

                                        <p className="blog-two__text">{event.description}</p>
                                    </div>

                                    <div className="blog-two__read-more">
                                        <div className="blog-two__read-more-line"></div>
                                        <a href={event.link2} className="blog-two__read-more-text" target="_blank" rel="noopener noreferrer">
                                            Daftar Sekarang
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="row">
                    <div className="blog-list__pagination">
                        <ul className="pg-pagination list-unstyled d-flex justify-content-center">
                            <li className="prev">
                                <button
                                    className="pg-btn"
                                    onClick={(e) => { handlePageChange(currentPage - 1); e.preventDefault(); }}
                                    disabled={currentPage === 1}
                                >
                                    «
                                </button>
                            </li>

                            {Array.from({ length: totalPages }).map((_, index) => (
                                <li
                                    key={index}
                                    className={`count ${currentPage === index + 1 ? "active" : ""}`}
                                >
                                    <button
                                        onClick={() => handlePageChange(index + 1)}
                                        className="pg-btn"
                                    >
                                        {index + 1}
                                    </button>
                                </li>
                            ))}

                            <li className="next">
                                <button
                                    className="pg-btn"
                                    onClick={(e) => { handlePageChange(currentPage + 1); e.preventDefault(); }}
                                    disabled={currentPage === totalPages}
                                >
                                    »
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventsMain;