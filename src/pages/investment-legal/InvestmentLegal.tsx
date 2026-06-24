import React from 'react';
import HeaderCommon from '../../sections/common/HeaderCommon';
import BannerCommon from '../../sections/common/BannerCommon'; 
import CtaCommon from '../../sections/common/CtaCommon';
import FooterCommon from '../../sections/common/FooterCommon';
import StrickyHeaderCommon from '../../sections/common/StrickyHeaderCommon';
import InvestmentLegalMain from '../../sections/investment-legal/InvestmentLegalMain';

const InvestmentLegal: React.FC = () => {
    return (
        <div className="page-wrapper">
            <HeaderCommon />
            <BannerCommon title='Investment' subtitle='Legal' breadcrumb='Services' breadcrumbLink='/services' breadcrumb2='Investment Legal' />
            <InvestmentLegalMain />
            <CtaCommon />
            <FooterCommon />
            <StrickyHeaderCommon />
        </div>
    );
};

export default InvestmentLegal;