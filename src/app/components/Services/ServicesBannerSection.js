import React from 'react';

const ServicesBannerSection = () => {
    return (
        <div
            className="relative h-[300px] lg:h-[541px] bg-cover bg-center"
            style={{ backgroundImage: "url('/images/service-bg.png')" }}
        >
            <div className="container mx-auto h-full flex items-center">
                <img className='w-[200px] lg:w-[300px] h-auto mt-28 px-5 lg:px-0' src='/images/6year.png' alt="Service Banner" />
            </div>
        </div>
    );
};

export default ServicesBannerSection;