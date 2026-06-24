import React from 'react';
import HeaderCommon from '../../sections/common/HeaderCommon';
import BannerCommon from '../../sections/common/BannerCommon';
import FooterCommon from '../../sections/common/FooterCommon';
import StrickyHeaderCommon from '../../sections/common/StrickyHeaderCommon';
import ClientsMain from '../../sections/clients/ClientsCarouselMain';

const Clients:React.FC = () => {
    return (
        <div className="page-wrapper">
            <HeaderCommon />
            <BannerCommon title='Our' subtitle='Clients' breadcrumb='Our Clients' />
            <ClientsMain />
            <FooterCommon />
            <StrickyHeaderCommon />
        </div>
    );
};

export default Clients;