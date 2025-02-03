import React from 'react';

const MaximizingSection = () => {
    return (
        <div style={{
            backgroundImage: "url('images/maxi-bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            padding: '40px'
        }}>
            <div className='container mx-auto relative overflow-visible'>
                <div className='flex items-center justify-between'>
                    <div className='lg:w-1/2'>
                        <h2 className="text-[35px] text-white font-bold leading-tight">Maximizing Your Scholarship Opportunities</h2>
                        <p className="text-sm text-white mt-1">How We Help You Secure the Most Funding for Your Study Abroad Journey</p>
                        <div className="mt-5 space-y-4 max-w-[338px]">
                            <p className='text-white text-sm font-medium border-l-2 border-white pl-3'>
                                We match scholarships to your profile, focusing on academics, financial needs, and career goals, using a vast database of university, government, and subject-specific options.
                            </p>
                            <p className='text-white text-sm font-medium border-l-2 border-white pl-3'>
                                Our team offers step-by-step guidance to craft strong applications, from editing personal statements to preparing recommendation letters, maximizing your scholarship potential.
                            </p>
                            <p className='text-white text-sm font-medium border-l-2 border-white pl-3'>
                                We help you combine scholarships, grants, and stipends to secure the maximum financial support for tuition, living expenses, and travel.
                            </p>
                        </div>
                    </div>
                    <div className="relative w-1/2 lg:flex justify-end hidden">
                        <img 
                            src="images/maxi.png" 
                            alt="Scholarship" 
                            className="w-[530px] h-auto absolute -top-[280px] right-0"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MaximizingSection;
