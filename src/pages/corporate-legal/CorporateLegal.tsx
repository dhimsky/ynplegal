import React from 'react';
import HeaderCommon from '../../sections/common/HeaderCommon';
import BannerCommon from '../../sections/common/BannerCommon'; 
import CtaCommon from '../../sections/common/CtaCommon';
import FooterCommon from '../../sections/common/FooterCommon';
import StrickyHeaderCommon from '../../sections/common/StrickyHeaderCommon';
import CorporateLegalMain from '../../sections/corporate-legal/CorporateLegalMain';

const CorporateLegal: React.FC = () => {
    return (
        <div className="page-wrapper">
            <HeaderCommon />
            <BannerCommon title='Corporate &' subtitle='Legal' breadcrumb='Services' breadcrumbLink='/services' breadcrumb2='Corporate & Legal' />
            <CorporateLegalMain />
            <CtaCommon />
            <FooterCommon />
            <StrickyHeaderCommon />
        </div>
    );
};

export default CorporateLegal;