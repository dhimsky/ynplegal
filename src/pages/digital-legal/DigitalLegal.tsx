import React from 'react';
import HeaderCommon from '../../sections/common/HeaderCommon';
import BannerCommon from '../../sections/common/BannerCommon'; 
import CtaCommon from '../../sections/common/CtaCommon';
import FooterCommon from '../../sections/common/FooterCommon';
import StrickyHeaderCommon from '../../sections/common/StrickyHeaderCommon';
import DigitalLegalMain from '../../sections/digital-legal/DigitalLegalMain';

const DigitalLegal: React.FC = () => {
    return (
        <div className="page-wrapper">
            <HeaderCommon />
            <BannerCommon title='Digital' subtitle='Legal' breadcrumb='Services' breadcrumbLink='/services' breadcrumb2='Digital Legal' />
            <DigitalLegalMain />
            <CtaCommon />
            <FooterCommon />
            <StrickyHeaderCommon />
        </div>
    );
};

export default DigitalLegal;