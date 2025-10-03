import { Allura } from "next/font/google";
import Image from "next/image";
import React from "react";

const allura = Allura({
    weight: "400",
    subsets: ["latin"],
  });

const HeroCard = ({ image, text }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md shadow-lg flex py-3 px-3 gap-3 rounded-xl max-w-[30rem] items-center">
      <Image
        src={image}
        alt="right side image"
        className="w-[16rem] h-[16rem] object-cover rounded-xl"
      />
      <p className={`${allura.className} text-base font-light text-white/50`}>
        {text}
      </p>
    </div>
  );
};

export default HeroCard;
