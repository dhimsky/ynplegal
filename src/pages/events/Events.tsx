import React from 'react';
import HeaderCommon from '../../sections/common/HeaderCommon';
import BannerCommon from '../../sections/common/BannerCommon';
import FooterCommon from '../../sections/common/FooterCommon';
import StrickyHeaderCommon from '../../sections/common/StrickyHeaderCommon';
import EventsMain from '../../sections/events/EventsMain';

const Events: React.FC = () => {
    return (
        <div className="page-wrapper">
            <HeaderCommon />
            <BannerCommon title='Our' subtitle='Events' breadcrumb='Our Events' />
            <EventsMain />
            <FooterCommon />
            <StrickyHeaderCommon />
        </div>
    );
};

export default Events;