// FilmReel.jsx
'use client';
import '@/app/globals.css';
import React from 'react';
import Image from 'next/image';
// Import your placeholder images (you need at least 4-5)
import image1 from '@/assets/reel_image1.png';
import image2 from '@/assets/reel_image2.png';
import image3 from '@/assets/reel_image3.png';
import image4 from '@/assets/reel_image4.png';

const images = [
  { src: image1, alt: 'Bride smiling' },
  { src: image2, alt: 'Wedding couple' },
  { src: image3, alt: 'Couple posing' },
  { src: image4, alt: 'Indian dance' },
  // Add more images here...
];

const FilmReel = () => {
  return (
    // The main container for the film reel section
    <div className="absolute top-0 left-4 h-full w-[60%] overflow-hidden">
      {/* The film strip container: 
        - Use flex-col to stack images vertically.
        - h-full allows the images to take up the container's height.
      */}
      <div className="film-strip-container flex flex-col items-center h-full">
        
        {/* The Actual Film Strip Background (The most complex part) */}
        <div className="film-strip-bg absolute inset-0 w-full h-full">
            {/* The actual film reel look will be achieved using CSS ::before and ::after pseudo-elements */}
        </div>

        {/* Mapped Images */}
        <div className="image-stack relative z-10 p-4 pt-16 space-y-8">
          {images.map((img, index) => (
            <div 
              key={index} 
              className="image-frame w-[18rem] h-[12rem] overflow-hidden shadow-2xl rounded-lg"
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  
};

export default FilmReel;