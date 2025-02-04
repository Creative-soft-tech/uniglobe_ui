export default function Footer() {
  return (
    <footer className="text-white bg-green pt-16">
      <div className="container mx-auto text-start">
        <div className="flex flex-col lg:flex-row justify-between px-7 lg:px-0">
          <div className="lg:w-[15%]">
            <div className="flex items-center justify-start mb-2 gap-2">
              <img src="images/uniglobe-logo.svg" alt="UniGlobe Consulting" className="h-auto w-auto" />
              <img src="images/guiding-success-logo.svg" alt="UniGlobe Consulting" className="h-auto w-auto" />
            </div>
            <div>
              <p className="text-[16px] font-normal text-start">"We guide aspiring students to achieve their academic dreams with expert support in university selection, scholarships, and visa processing."</p>
            </div>
          </div>
          <div className="lg:w-[10%] mt-5 lg:mt-0">
            <div className="flex flex-col items-start justify-start">
              <p className="font-semibold text-[16px] mb-2 lg:mb-4">QUICK</p>
              <div className="flex flex-col items-start justify-start gap-1 lg:gap-3">
                <p className="font-normal text-[16px]">About Us</p>
                <p className="font-normal text-[16px]">Location</p>
                <p className="font-normal text-[16px]">About Us</p>
                <p className="font-normal text-[16px]">About Us</p>
              </div>
            </div>
          </div>
          <div className="lg:w-[10%] mt-5 lg:mt-0">
            <div className="flex flex-col items-start justify-start">
              <p className="font-semibold text-[16px] mb-2 lg:mb-4">COMMUNITY</p>
              <div className="flex flex-col items-start justify-start gap-1 lg:gap-3">
                <p className="font-normal text-[16px]">Gallery</p>
                <p className="font-normal text-[16px]">Upcoming Events</p>
                <p className="font-normal text-[16px]">Scholarship</p>
                <p className="font-normal text-[16px]">Careers</p>
              </div>
            </div>
          </div>
          <div className="lg:w-[10%] mt-5 lg:mt-0">
            <div className="flex flex-col items-start justify-start">
              <p className="font-semibold text-[16px] mb-2 lg:mb-4">SERVICES</p>
              <div className="flex flex-col items-start justify-start gap-1 lg:gap-3">
                <p className="font-normal text-[16px]">Counseling</p>
                <p className="font-normal text-[16px]">Admission</p>
                <p className="font-normal text-[16px]">Visa Guidance</p>
                <p className="font-normal text-[16px]">Scholarship</p>
                <p className="font-normal text-[16px]">Travel Assistance</p>
                <p className="font-normal text-[16px]">Arrival Support</p>
              </div>
            </div>
          </div>
          <div className="lg:w-[25%] mt-5 lg:mt-0">
            <div className="flex flex-col items-start justify-start">
              <p className="font-semibold text-[16px] mb-2 lg:mb-4">CONTACT US</p>
              <div className="flex flex-col items-start justify-start gap-1 lg:gap-3">
                <div className="flex items-center justify-start gap-2">
                  <img src="images/call.png" alt="UniGlobe Consulting" className="h-auto w-auto" />
                  <p>01919-101030</p>
                </div>
                <div className="flex items-center justify-start gap-2">
                  <img src="images/email.png" alt="UniGlobe Consulting" className="h-auto w-auto" />
                  <p>mailtouniglobe@gmail.com</p>
                </div>
                <div className="flex items-start justify-start gap-2">
                  <img src="images/address.png" alt="UniGlobe Consulting" className="h-auto w-auto" />
                  <p>House-17, Flat-B5, Road-42, Gulshan-2, Dhaka-1212. ( Opposite of Lakeshore Hotel Gulshan), Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="mt-2 w-full">
                <p className="font-semibold">FOLLOW US</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center justify-start gap-1">
                    <img src="images/social/facebook.svg" alt="" />
                    <img src="images/social/instagram.svg" alt="" />
                    <img src="images/social/linkedin.svg" alt="" />
                    <img src="images/social/youtube.svg" alt="" />
                  </div>
                  <div>
                    <img src="images/social/wp.svg" alt="UniGlobe Consulting" className="h-auto w-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-b py-1"></div>

        <p className="text-[12px] lg:text-[16px] text-center py-3">© {new Date().getFullYear()} Your Website. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
