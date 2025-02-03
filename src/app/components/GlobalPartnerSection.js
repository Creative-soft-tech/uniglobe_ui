import React from 'react';

const GlobalPartnerSection = () => {
    return (
        <div className='bg-white pt-44'>
            <div className='container mx-auto relative overflow-visible'>
                <div className='flex items-center justify-between'>
                    <div className='lg:max-w-[500px] pb-7'>
                        <h2 className="text-[45px] text-green font-bold leading-tight">Our Global Partners</h2>
                        <p className="text-[20px] text-black mt-1">We proudly collaborate with some of the most prestigious global education organizations. These partnerships enable us to offer reliable guidance, access to top universities, and exclusive opportunities, ensuring quality and success in every step of the study abroad journey.</p>

                    </div>
                    <div className="relative w-1/2 lg:flex justify-end hidden">
                        <img
                            src="images/global-bg.png"
                            alt="Scholarship"
                            className="w-[480px] h-auto absolute -top-[300px] right-[190px]"
                        />
                    </div>
                    <div className="absolute bottom-0 right-0 w-1/2 lg:flex justify-end hidden">
                        <div className='grid grid-cols-2 gap-4 bg-[#EFF0F2] p-4 rounded-[18px]'>
                            <div className='flex items-center justify-center bg-white py-6 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/1.png" alt="Partner" />
                            </div>
                            <div className='flex items-center justify-center bg-white py-6 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/2.png" alt="Partner" />
                            </div>
                            <div className='flex items-center justify-center bg-white py-6 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/3.png" alt="Partner" />
                            </div>
                            <div className='flex items-center justify-center bg-white py-6 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/4.png" alt="Partner" />
                            </div>
                            <div className='flex items-center justify-center bg-white py-4 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/5.png" alt="Partner" />
                            </div>
                            <div className='flex items-center justify-center bg-white py-4 px-16 rounded-lg'>
                                <img className='h-auto w-[80px]' src="/partners/6.png" alt="Partner" />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalPartnerSection;
