import React from "react";

const FullScreenNav = () => {
  return (
    
      <div
        id="fullscreenNav"
        className="h-full w-full absolute bg-black font-[font2] "
      >
        <div className="flex justify-between ">
          <div className="px-2 py-1 flex ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="115"
              height="60"
              viewBox="0 0 103 44"
            >
              <path
                fill="white"
                fill-rule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
            <div className=" py-1 px-6">
              <h2 className="text-white">
                EN <span className="  text-gray-500"> / FR</span>
              </h2>
            </div>
          </div>
          <div className="group relative w-35 h-35  cursor-pointer">
            {/* Line 1 */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white rotate-45 transition-colors duration-300 group-hover:bg-[#D3FD50]"></div>

            {/* Line 2 */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white -rotate-45 transition-colors duration-300 group-hover:bg-[#D3FD50]"></div>
          </div>
        </div>
        <div className=" ">
          <div className=" link relative h-[8vw] w-full text-white  text-[8vw] mt-[1vw] flex items-center justify-center border-t-[1px]  border-zinc-400 pt-2 ">
            <h1>WORK</h1>
            <div className=" moveLink h-full absolute flex text-black top-0 bg-[#D3FD50] overflow-hidden">
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEE EVERYTHING{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEE EVERYTHING{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEE EVERYTHING{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEE EVERYTHING{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className=" link relative h-[8vw] w-full text-white  text-[8vw]  flex items-center justify-center border-t-[1px]  border-zinc-400 pt-2 ">
            <h1>AGENCY</h1>
            <div className=" moveLink  h-full absolute flex text-black top-0 bg-[#D3FD50] overflow-hidden">
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw]  px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  KNOW US{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  KNOW US{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  KNOW US{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  KNOW US{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className=" link relative h-[8vw] w-full text-white  text-[8vw]  flex items-center justify-center border-t-[1px]  border-zinc-400  ">
            <h1>CONTACT</h1>
            <div className=" moveLink h-full absolute flex text-black top-0 bg-[#D3FD50] ">
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEND US A FAX{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEND US A FAX{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEND US A FAX{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  SEND US A FAX{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className=" link relative h-[8vw] w-full text-white  text-[8vw]  flex items-center justify-center border-y-[1px]  border-zinc-400 pt-2 pb-0">
            <h1>BLOG</h1>
            <div className=" moveLink h-full absolute flex text-black top-0 bg-[#D3FD50] ">
              <div className=" moveX flex  items-center font-[font2] ">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  READ ARTICLES{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  READ ARTICLES{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex  items-center font-[font2]">
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  READ ARTICLES{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
                  alt=""
                />
                <h2 className="text-center text-[8vw] pt-2 px-3 whitespace-nowrap leading-[.8] ">
                  {" "}
                  READ ARTICLES{" "}
                </h2>
                <img
                  className=" h-25 pb-2 shrink-0 pt-1 w-72 object-cover rounded-full "
                  src="https://k72.ca/uploads/teamMembers/Arnaud_640X290-640x290.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
        <div className="h-[6vw] w-[full]">
          <div className=" h-full w-full py-[1vw] flex  items-center pt-[2vw] justify-between px-5 text-gray-300 font-[font2] tracking-tight">
          <div>
            <h2> 🌐 MONTREAL_24:26:54</h2>
          </div>
          <div className="flex gap-4 text-xs uppercase">
            <a
            className="hover:text-[#D3FD50]" 
            href="#">Privacy policy</a>
            <a
            className="hover:text-[#D3FD50]" 
            href="#">privacy notice</a>
            <a
            className="hover:text-[#D3FD50]" 
            href="#">ethics report</a>
            <a
            className="hover:text-[#D3FD50]" 
            href="#">consent choise</a>
          </div>
          <div className="flex w-[20%] justify-between uppercase tracking-tight">
            <a 
            className="text-[2vw] border-2  px-3   rounded-full hover:text-[#D3FD50]"
            href="#">Fb</a>
            <a 
            className="text-[2vw] border-2  px-3 rounded-full hover:text-[#D3FD50]"
            href="#">ig</a>
            <a 
            className="text-[2vw] border-2  px-3 rounded-full hover:text-[#D3FD50]"
            href="#">in</a>
            <a 
            className="text-[2vw] border-2  px-3 rounded-full hover:text-[#D3FD50]"
            href="#">be</a>
          </div>
        </div>
        </div>
        </div>
        
      </div>
    
  );
};

export default FullScreenNav;
