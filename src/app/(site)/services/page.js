import CallBackFormSection from '@/app/components/Services/CallBackFormSection';
import ServicesBannerSection from '@/app/components/Services/ServicesBannerSection';
import ServicesSection from '@/app/components/Services/ServicesSection';
import React from 'react';

const page = () => {
    return (
        <div>
            <ServicesBannerSection></ServicesBannerSection>
            <ServicesSection></ServicesSection>
            <CallBackFormSection></CallBackFormSection>
        </div>
    );
};

export default page;