import React from "react";
import homeImage from "@/assets/home_page_image.png";
import { WindSong } from "next/font/google";
import { ChevronRight } from "lucide-react";
import HeroCard from "../components/HeroCard";
import { heroCards } from "../data/constants";

const windsong = WindSong({
  weight: "500",
  subsets: ["latin"],
});

const HomePage = ({ id }) => {
  return (
    <section
      id={id}
      className="w-full h-screen bg-[size:100%_auto] bg-top bg-no-repeat relative"
      style={{ backgroundImage: `url(${homeImage.src})` }}
    >
      <div className="flex flex-col items-start w-[50%] relative">
        <div className="relative z-[999] pt-35 w-full">
          <h2 className="text-[10rem] leading-[1] drop-shadow-lg text-right pr-10">
            Million
          </h2>
          <h2
            className={`${windsong.className} text-center text-[13.5rem] bg-gradient-to-r from-[#FFD298] to-[#D18855] bg-clip-text text-transparent leading-[0.9] -mt-5`}
          >
            Stories
          </h2>
        </div>
        <div className="flex gap-2 pl-40">
          <a
            href="#"
            className="bg-white/10 backdrop-blur-md shadow-lg text-[#D9D9D9] px-8 py-2 rounded-full"
          >
            Book an event
          </a>
          <div className="bg-white/10 backdrop-blur-md shadow-lg p-3 rounded-full">
            <ChevronRight className="size-4" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-2 right-2 space-y-3">
        {heroCards.map((card)=>(
            <HeroCard key={card.id} image={card.image} text={card.text}/>
        ))}
      </div>
    </section>
  );
};
export default HomePage;
