
import Image from "next/image";
import React from "react";
import image1 from "@/assets/reel_image1.png";
import image2 from "@/assets/reel_image2.png";
import image3 from "@/assets/reel_image3.png";
import image4 from "@/assets/reel_image4.png";

const Portfolio = ({ id }) => {
  return (
    <section
      className="relative w-full min-h-screen bg-gradient-to-br from-[#fcd9c1] to-[#f9a98a] flex items-center justify-center px-6 py-12"
      style={{background:"radial-gradient(circle at 10% 80%, rgb(248, 207, 181) 0%, rgba(250, 217, 197, 1) 40%, rgba(245, 180, 150, 1) 100%)"}}
      id={id}
    >
      <div className="flex w-full max-w-6xl gap-12 items-center">
        {/* 🎞️ Film Strip */}
        <div className="relative rotate-[-24.63deg] w-[330px] flex-shrink-0 -mt-15 scale-105">
          <div className="bg-[#D9896E] rounded-lg p-4 px-8">
            <div className="space-y-4">
              {/* Each photo */}
              <Image
                src={image1}
                alt="wedding1"
                className=" max-h-[13rem] object-top object-cover"
              />
              <Image
                src={image2}
                alt="wedding2"
                className=" max-h-[13rem] object-top object-cover"
              />
              <Image
                src={image3}
                alt="wedding3"
                className=" max-h-[13rem] object-top object-cover"
              />
              <Image
                src={image4}
                alt="wedding4"
                className=" max-h-[13rem] object-top object-cover"
              />
            </div>
          </div>
          {/* Perforations */}
          <div className="absolute top-0 left-0 flex flex-col justify-between px-1 py-4">
            <div className="space-y-3">
              {Array.from({ length: 33 }).map((_, i) => (
                <div key={i} className="w-5 h-3 bg-[#f8c4a5]" />
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 flex flex-col justify-between px-1 py-4">
            <div className="space-y-3">
              {Array.from({ length: 33 }).map((_, i) => (
                <div key={i} className="w-5 h-3 bg-[#f8c4a5]" />
              ))}
            </div>
          </div>
        </div>

        {/* 📋 Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 flex-1">
          {/* Card 1 */}
          <div className="bg-gradient-to-b from-[#f1a383] to-[#e17859] p-6 rounded-2xl shadow-xl">
            <img
              src="/images/wed5.png"
              alt="Wedding events"
              className="w-full h-32 object-cover rounded-xl mb-4"
            />
            <h3 className="text-white font-semibold text-lg">
              Wedding Events Shoots
            </h3>
            <p className="text-sm text-gray-100">
              We shoot stunning photographs of personality-portrait along with
              candid and many more surprises events in marriage.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-b from-[#f1a383] to-[#e17859] p-6 rounded-2xl shadow-xl">
            <img
              src="/images/wed6.png"
              alt="Model shoots"
              className="w-full h-32 object-cover rounded-xl mb-4"
            />
            <h3 className="text-white font-semibold text-lg">
              Personal Modeling Shoots
            </h3>
            <p className="text-sm text-gray-100">
              We shoot professional modeling portraits and bring uniqueness to
              every memory we capture.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-b from-[#f1a383] to-[#e17859] p-6 rounded-2xl shadow-xl">
            <img
              src="/images/wed7.png"
              alt="Influencers"
              className="w-full h-32 object-cover rounded-xl mb-4"
            />
            <h3 className="text-white font-semibold text-lg">
              Influencers Photoshoot
            </h3>
            <p className="text-sm text-gray-100">
              Stunning influencer shots to create personal branding and stylish
              memories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
