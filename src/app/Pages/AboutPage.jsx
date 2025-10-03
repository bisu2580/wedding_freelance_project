'use client';
import React from 'react';
import w1 from "@/assets/aboutImg1.png";
import w2 from "@/assets/aboutImg2.png";
import w3 from "@/assets/aboutImg3.png";
import Image from 'next/image';
import { Allura, Playfair_Display, WindSong } from 'next/font/google';
const playfair=Playfair_Display({
  weight:"400",
  subsets:["latin"],
})
const windsong=WindSong({
  weight:"500",
  subsets:["latin"],
})
const allura=Allura({
  weight:"400",
  subsets:["latin"]
})

const AboutPage = ({id}) => {
  return (

      // <section className="w-full min-h-screen bg-gradient-to-r from-[#FAD9B6] to-[#F5C5A1] flex items-center justify-center p-8 lg:p-16 overflow-hidden">
      <section className="w-full min-h-screen flex items-center justify-center overflow-hidden relative z-[999]"
      id={id}
      style={{background:"radial-gradient(circle at 10% 80%, rgb(248, 207, 181) 0%, rgba(250, 217, 197, 1) 40%, rgba(245, 180, 150, 1) 100%)"}}
      >
        <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center relative">
          
          {/* Left Column */}
          <div className="relative z-10 flex justify-center lg:justify-start w-[50%]">
            <div className="bg-[#D88C7A]/80 backdrop-blur-sm p-10 md:p-12 rounded-[40px] shadow-2xl max-w-lg w-full text-white">
              <h2 className="text-5xl md:text-6xl font-normal text-black">
                We
                <span className={`${allura.className} text-7xl md:text-8xl block -mt-4 text-white text-center`}>Capture</span>
              </h2>
              <p className={`${windsong.className} text-5xl md:text-6xl -mt-4 text-[#A32B11]`}>Memories 
                {" "}
                  <span className={`${allura.className} text-2xl text-white font-normal`}> and more...</span>
              </p>
              
              <div className='border-t border-white/30 my-6'></div>

              <div className="text-left w-[60%]">
                  <p className={`${allura.className} text-8xl md:text-9xl font-bold text-[#A32B11]`}>567</p>
                  <p className={`${playfair.className} text-base text-white/80 -mt-6 text-right`}>and counting...</p>
                  <p className={`text-lg text-white/70 mt-5`}>Turning moments into memories...</p>
              </div>
            </div>
            {/* Polaroid Images */}
            <div className="absolute w-[200px] h-[200px] md:w-[230px] md:h-[320px] transform lg:scale-125 bottom-2 right-3">
                   <div className="absolute top-1/2 left-1/2 w-[150px] h-[180px] md:w-[200px] md:h-[160px] bg-white p-1 rounded-lg shadow-xl transform -translate-x-[30%] -translate-y-[70%] rotate-[13.72deg] transition-transform duration-300 hover:rotate-[-5deg] hover:scale-105 hover:z-20">
                      <Image 
                          src={w1}
                          alt="Wedding photo 1" 
                          className="w-full h-[85%] object-top object-cover rounded-md"
                      />
                  </div>
                  <div className="absolute top-1/2 left-1/2 w-[140px] h-[170px] md:w-[200px] md:h-[160px] bg-white p-1 rounded-lg shadow-xl transform -translate-x-[80%] -translate-y-[20%] rotate-[-10.74deg] transition-transform duration-300 hover:rotate-[2deg] hover:scale-105 hover:z-20">
                      <Image
                          src={w3}
                          alt="Wedding photo 2" 
                          className="w-full h-[85%] object-top object-cover rounded-md"
                      />
                  </div>
                  <div className="absolute top-1/2 left-1/2 w-[160px] h-[190px] md:w-[200px] md:h-[160px] bg-white p-1 rounded-lg shadow-xl transform -translate-x-[0%] translate-y-[15%] rotate-[5.42deg] transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:z-20">
                      <Image
                          src={w2}
                          alt="Wedding photo 3" 
                          className="w-full h-[85%] object-cover rounded-md"
                      />
                  </div>
                  
                   
              </div>
          </div>

          {/* Right Column */}
          <div className="relative flex flex-col items-between justify-center h-full">
              {/* Background Text */}
              <h1 className={`${allura.className} text-6xl md:text-9xl font-normal leading-none text-white text-center`}>
                A <span className={`${playfair.className} text-9xl md:text-8xl block leading-none -mt-10 text-black/60`}>Billion</span>
                <span className="block -mt-8 md:-mt-12 text-[#A32B11] text-left">Memories</span>
            </h1>
            <svg className="my-6 ml-5 h-2.5 w-24 fill-none stroke-[#E39785] stroke-1" viewBox="0 0 100 10">
                <path d="M5 5 C 35 15, 65 -5, 95 5"/>
            </svg>

            <p className="text-lg font-serif-elegant leading-relaxed max-w-lg italic text-[#5C3A30] px-5">
                Every couple's journey is unique, a tapestry woven with shared dreams, laughter, and lifelong promises. We are passionate storytellers, dedicated to capturing the raw, ephemeral beauty of your connection. We believe in love that lasts forever.
            </p>

            <svg className="h-2.5 w-24 fill-none stroke-[#E39785] stroke-1 mt-6 mb-4 ml-5" viewBox="0 0 100 10"><path d="M5 5 H95"/></svg>

            <p className="text-sm font-serif-elegant tracking-widest uppercase text-[#A32B11] font-medium ml-5">
                Your Ever After Starts Here.
            </p>
          </div>
        </div>
      </section>
  );
};

export default AboutPage;