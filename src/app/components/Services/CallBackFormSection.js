import React from 'react';

const CallBackFormSection = () => {
    return (
        <div className='bg-white relative'>
            <div className='relative flex justify-between items-center'>
                {/* Left image section */}
                <div className="w-1/2 relative">
                    <img src='/images/callback-bg.png' alt="Service Banner" className="w-full h-auto object-cover" />
                </div>

                {/* Form section */}
                <div className='absolute right-6 top-0  bg-white bg-opacity-90 px-8 pt-12 pb-8 shadow-sm w-[60%]'>
                    <div>
                        <p className='text-orange text-[16px] font-semibold'>GET FREE CONSULTATION</p>
                        <h2 className='text-[40px] text-black font-bold'>Fill in for a Call-back within 24 hours</h2>
                    </div>
                    <div className='flex flex-col gap-6 mt-6'>
                        <div className='flex items-center gap-6'>
                            <input type="text" placeholder="Name*" className="input input-bordered w-full bg-white bg-opacity-0 placeholder-black text-[12px] font-semibold border border-[#D9D9D9]" />
                            <input type="text" placeholder="Email*" className="input input-bordered w-full bg-white bg-opacity-0 placeholder-black text-[12px] font-semibold border border-[#D9D9D9]" />
                        </div>
                        <div className='flex items-center gap-6'>
                            <input type="text" placeholder="Phone Number*" className="input input-bordered w-full bg-white bg-opacity-0 placeholder-black text-[12px] font-semibold border border-[#D9D9D9]" />
                            <input type="text" placeholder="Preferred Country*" className="input input-bordered w-full bg-white bg-opacity-0 placeholder-black text-[12px] font-semibold border border-[#D9D9D9]" />
                        </div>
                        <div>
                            <textarea className="w-full h-[236px] textarea textarea-bordered bg-white bg-opacity-0 placeholder-black text-[12px] font-semibold border border-[#D9D9D9]" placeholder="Enter Your Message"></textarea>
                        </div>
                        <div>
                            <button className="h-[50px] bg-orange text-white w-full rounded-[3px]">GET FREE CONSULTATION</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CallBackFormSection;
