"use client"
import React from 'react';
import SectionTitle from './SectionTitle';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
// import 'swiper/css';
import 'swiper/css/navigation';

const StudentSuccessSection = () => {
    // Array of data for the slides
    const studentData = [
        {
            id: 1,
            quote: "Gave me an Option I didn’t even know about. Great Service!",
            testimonial: "I am grateful to UniGlobe Consulting for helping me achieve my dream of studying in Australia! Despite my study gap since 2018 and an IELTS score of 6.0 (with 5.5 in one band), their expert guidance made the process seamless. Their professional and supportive team ensured a smooth and convenient online experience. Highly recommended!",
            name: "Minhazul Abedin",
            country: "Australia",
            image: "/images/student.png",
            logo: "/images/edu.svg",
        },
        {
            id: 2,
            quote: "Gave me an Option I didn’t even know about. Great Service!",
            testimonial: "I am grateful to UniGlobe Consulting for helping me achieve my dream of studying in Australia! Despite my study gap since 2018 and an IELTS score of 6.0 (with 5.5 in one band), their expert guidance made the process seamless. Their professional and supportive team ensured a smooth and convenient online experience. Highly recommended!",
            name: "Minhazul Abedin",
            country: "Australia",
            image: "/images/student.png",
            logo: "/images/edu.svg",
        },
        {
            id: 3,
            quote: "Gave me an Option I didn’t even know about. Great Service!",
            testimonial: "I am grateful to UniGlobe Consulting for helping me achieve my dream of studying in Australia! Despite my study gap since 2018 and an IELTS score of 6.0 (with 5.5 in one band), their expert guidance made the process seamless. Their professional and supportive team ensured a smooth and convenient online experience. Highly recommended!",
            name: "Minhazul Abedin",
            country: "Australia",
            image: "/images/student.png",
            logo: "/images/edu.svg",
        },
        {
            id: 4,
            quote: "Gave me an Option I didn’t even know about. Great Service!",
            testimonial: "I am grateful to UniGlobe Consulting for helping me achieve my dream of studying in Australia! Despite my study gap since 2018 and an IELTS score of 6.0 (with 5.5 in one band), their expert guidance made the process seamless. Their professional and supportive team ensured a smooth and convenient online experience. Highly recommended!",
            name: "Minhazul Abedin",
            country: "Australia",
            image: "/images/student.png",
            logo: "/images/edu.svg",
        },
        {
            id: 5,
            quote: "Gave me an Option I didn’t even know about. Great Service!",
            testimonial: "I am grateful to UniGlobe Consulting for helping me achieve my dream of studying in Australia! Despite my study gap since 2018 and an IELTS score of 6.0 (with 5.5 in one band), their expert guidance made the process seamless. Their professional and supportive team ensured a smooth and convenient online experience. Highly recommended!",
            name: "Minhazul Abedin",
            country: "Australia",
            image: "/images/student.png",
            logo: "/images/edu.svg",
        },

    ];

    return (
        <div className='relative w-full bg-white pb-10'>
            <div className='bg-white pt-[20px] pb-[20px]'>
                <SectionTitle
                    title='UniGlobe Consulting: Student Success Journey'
                    color="text-green"
                />
            </div>
            <div className='container mx-auto relative'>
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    navigation={{
                        nextEl: '.custom-swiper-button-next',
                        prevEl: '.custom-swiper-button-prev',
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {/* Map over the studentData array to render SwiperSlides */}
                    {studentData.map((student) => (
                        <SwiperSlide key={student.id}>
                            <div className='border-[#EEEFF2] border rounded-[7px] p-6 m-3'>
                                <div>
                                    <p className='text-black text-sm font-medium border-b border-gray-200'>{student.quote}</p>
                                </div>
                                <div className='mt-5 mb-2'>
                                    <p className='text-black text-sm font-normal'>{student.testimonial}</p>
                                </div>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center justify-start gap-2'>
                                        <img className='rounded-full border border-orange p-1' src={student.image} alt={student.name} />
                                        <div>
                                            <h className="text-[16px] text-black font-medium">{student.name}</h>
                                            <p className='text-[12px] text-[#9C9C9C] font-normal'>{student.country}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <img src={student.logo} alt="Education Logo" />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                {/* Custom Navigation Buttons with PNG Icons */}
                <div className="custom-swiper-button-prev absolute left-0 lg:-left-10 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer">
                    <img src="/images/chev-left.svg" alt="Previous" className="w-8 h-8" />
                </div>
                <div className="custom-swiper-button-next absolute right-0 lg:-right-10 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer">
                    <img src="/images/chev-right.svg" alt="Next" className="w-8 h-8" />
                </div>
            </div>

        </div>
    );
};

export default StudentSuccessSection;