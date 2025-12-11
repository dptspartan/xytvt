import React, { useState, useEffect } from 'react';
import Photo from '../images/sahar.jpg'

// Function to generate a random border-radius string for a blob shape (unchanged)
const generateBlobRadius = () => {
    const randomPercent = () => Math.floor(Math.random() * 40) + 30;
    const h1 = randomPercent(); const h2 = randomPercent(); const h3 = randomPercent(); const h4 = randomPercent();
    const v1 = randomPercent(); const v2 = randomPercent(); const v3 = randomPercent(); const v4 = randomPercent();
    return `${h1}% ${h2}% ${h3}% ${h4}% / ${v1}% ${v2}% ${v3}% ${v4}%`;
};

export default function Wish() {
    const [blobRadius, setBlobRadius] = useState(generateBlobRadius());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setBlobRadius(generateBlobRadius());
        }, 2000); 

        return () => clearInterval(intervalId);
    }, []); 

    return (
              <div className='relative w-60 h-60'>
                    {/* The Animated Blob Shape (Background Layer) */}
                    <div 
                        className='
                            w-full h-full 
                            bg-[#6969b8]
                           
                            absolute inset-0 
                            transition-all duration-2000 ease-in-out 
                            z-0 
                        '
                        style={{
                            borderRadius: blobRadius,
                            transitionDuration: '2000ms', 
                        }}
                    >
                        {/* Blob content is empty */}
                    </div>
                    
                    {/* 2. HAPPY BIRTHDAY TEXT (Foreground Layer) */}
                    <div
                        className='
                            absolute inset-0 z-10
                            flex flex-col justify-center items-start 
                            
                            // --- RESPONSIVE ADJUSTMENTS: Small font on mobile, scaled up ---
                            // Default (Mobile) text size is text-3xl
                            // text-5xl is now ONLY applied on  screens
                            text-6xl sm:text-8xl lg:text-8xl
                            
                            // Default (Mobile) padding is smaller
                            pl-4 sm:pl-6 lg:pl-8 
                            // ---------------------------------------------------------------
                            
                            text-white font-bday
                            leading-none tracking-wider 
                        '
                        style={{ 
                            textShadow: '2px 2px 4px rgba(0,0,0,0.6)' 
                        }}
                    >
                        {/* HAPPY: No offset */}
                        <div >Happy</div>
                        
                        {/* BIRTHDAY: Add responsive left margin for staggering */}
                        <div className='ml-4 sm:ml-6 lg:ml-8'> 
                            Birthday
                        </div>

                        {/* --- NEW: Circle on Top Right Corner of the Blob --- */}
                    <div 
                        className="
                            absolute -top-12 -right-12 
                            w-40 h-40 
                            bg- rounded-full 
                            z-20 
                        "
                    >
                        {/* --- NEW: Photo Container --- */}
                        <img 
                            // Replace this URL with the actual path to the photo
                            src={Photo}
                            alt="Birthday Photo"
                            className='
                                w-full h-full 
                                object-cover 
                                p-2 // Adds 8px padding around the entire image before the clip
                             bg-[#fcaf17]  
                                rounded-full 
                            '
                        />
                        {/* --- END NEW PHOTO --- */}
                        {/* Optional: Add content inside the circle if needed */}
                    </div>
                    {/* --- END NEW CIRCLE --- */}

                    <div 
                    // Position this wrapper over the photo circle using absolute positioning
                    className="absolute -top-20 -right-20 
                            w-56 h-56 
                            z-20 " 
                >
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                        {/* 1. Define the circular path for the text to follow (hidden path) */}
                        <path 
                            id="text-path" 
                            fill="none" 
                            d="M 100, 100 
                            m -75, 0 
                            a 75,75 0 1,1 150,0 
                            a 75,75 0 1,1 -150,0" 
                        />
                        {/* The 'd' attribute creates a circle centered at (100, 100) with radius 75 */}

                        {/* 2. Place the text on the path */}
                        <text className="text-sm font-semibold tracking-widest fill-[white]" style={{ fontFamily: 'sans-serif' }}>
                            <textPath href="#text-path" startOffset="10%" className='uppercase'>
                                Keep on Shining like always!
                            </textPath>
                        </text>
                    </svg>
                </div>
                {/* --- END NEW WRAPPED TEXT --- */}
                    </div>
                </div>



    );
}