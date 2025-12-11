import React from 'react';
import Wish from './Components/Wish';
import Flower from './images/test.png'
import MusicPlayer from './Components/MusicPlayer';
import Us1 from './images/us.jpg';
import Us2 from './images/us 2.jpg';

export default function App() {
  
  // Array to hold the cells, 6 total (2 columns x 3 rows)
  const gridCells = [
    // Cell 1: Top Left
    // In App.js, replace the existing content of the div with key={1}:

    <div 
        key={1} 
        className="
            h-full w-full 
             
            flex flex-col items-start 
             
            overflow-visible 
            p-8 
            relative                        // ANCHOR: Make the cell relative for absolute positioning
        "
    >
        
        {/* 1. "LOVE" TEXT (TOP LAYER: z-index 20) 
            - Aligns to the flex column start, high z-index.
        */}
        <h2 
            className="
                text-[#fcce0d] text-7xl font-bday 
                relative z-20 
                // Manual positioning adjustments
                 
            "
        >
            Love
        </h2>

        {/* 2. NAMES + HEART WRAPPER (ANCHOR for Heart) */}
        <div 
            className="
                relative z-10 
                flex items-center justify-center // Center the names/heart block vertically 
                w-full h-full 
                
                -mt-16 
            "
        >
            
            {/* A. HEART SVG (BACKGROUND LAYER: z-index 0) 
            <div 
                className="absolute w-full h-full"
                style={{ 
                    // Adjust position and size to cover the names better
                    top: '43%',
                    left: '68%',
                    width: '85%', 
                    height: '90%', 
                    transform: 'translate(-40%, -40%) scale(1.2)', // Adjusted for visual placement
                    zIndex: 0, 
                }}
            >
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path 
                        d="M 50 15 C 30 0, 0 20, 0 40 C 0 70, 50 100, 50 100 C 50 100, 100 70, 100 40 C 100 20, 70 0, 50 15 Z"
                        fill="#F87171" // Tailwind red-400
                        stroke="none" // Tailwind red-500
                        strokeWidth="1"
                    />
                </svg>
            </div>
            */}
            {/* B. NAMES TEXT (FOREGROUND LAYER: z-index 10) */}
           <div 
              className="text-left relative z-10" // RESTORED: text-right
              style={{ 
                  transform: 'translate(10%, -10%)',
                  // COMBINED FIX: Defined a new textShadow property that includes the 
                  // 1px yellow outline AND a soft drop shadow at the end.
                  textShadow: `
                      // Yellow Outline (4 positions for a sharp 1px stroke)
                      -1px -1px 0 #FFD700,
                      1px -1px 0 #FFD700,
                      -1px 1px 0 #FFD700,
                      1px 1px 0 #FFD700,
                      
                      // Soft Drop Shadow (Added at the end for the shadow effect)
                      3px 3px 6px rgba(0, 0, 0, 0.7)
                  `
              }}
          >
              {/* SAHAR: Removed drop-shadow-lg as it's now in the style attribute */}
              <h1 
                  className="
                      text-[#6969b8] text-[68px] -mb-8 ml-11 font-bold 
                  "
              >
                  Sahar
              </h1>
              
              {/* NAEEM: Removed drop-shadow-lg as it's now in the style attribute */}
              <h1 
                  className="
                      text-[#6969b8] text-[39px] ml-12 font-bold
                  "
              >
                  Naeem
              </h1>
          </div>

        </div>
    </div>,

    // Cell 2 (Top Right)
    <div 
      key={2} 
      className="
          h-full w-full 
           
          
          relative               
          overflow-hidden        
      "
  >
      {/* 1. FLOWER IMAGE CONTAINER (The rotating element) */}
      <div
          className="
              absolute 
              w-[200%] h-[200%]  
              right-0 top-0      
              transform-gpu      
          "
          style={{
              // REMOVED: transform: 'translate(50%, -50%)'
              // This is now handled entirely within the CSS animation keyframes
              animation: 'rotate-flower 45s linear infinite', 
              zIndex: 10,
          }}
      >
          {/* The actual image, clipped by the container and rounded to a circle */}
          <img
              // Assuming 'Flower' is imported correctly
              src={Flower} 
              alt="Rotating Flower"
              // Changed object-contain to object-cover to ensure it fills the circle nicely
              className="w-full h-full object-contain rounded-full" 
          />
      </div>
  </div>,
    
    // Cell 3 (Second Row, Left)
    <div key={3} className="h-full w-full   ">
      <Wish />
    </div>,
    
    // Cell 4 (Second Row, Right)
   <div 
    key={4} 
    className="
        h-full w-full 
         
        
        
        // --- FIX: Use Flexbox to align content to the bottom-right ---
        flex flex-col               // Set to vertical flex
        justify-end                 // Pushes content to the bottom
        items-end                   // Aligns content to the right
        p-4
        px-2                         // Add padding for space from edges
        // -----------------------------------------------------------
    "
>
    {/* 1. LARGE DATE TEXT */}
    <div className="text-white text-6xl font-extrabold tracking-tight mb-0 pr-2 leading-none">
        12
    </div>

    {/* 2. MONTH/YEAR TEXT */}
    <div className="text-[#fcaf17] text-xl max-w-1/2 font-semibold mb-1 pr-2">
        DECEMBER
    </div>

    {/* 3. CTA BUTTON */}
    <button 
        className="
            bg-[#6969b8] hover:bg-[#525287] 
            text-white font-bold 
            py-1 px-5 rounded-full 
            shadow-lg transition-colors duration-300
            // No margin-bottom needed here since justify-end handles it
        "
    >
        Congrats
    </button>
</div>,
    
    <div 
        key={5} 
        className="
            h-full w-full 
             
            flex items-center justify-center 
            
            relative                        // ANCHOR: Needed to position children absolutely
        "
    >
        {/* 1. Background Polaroid (MusicPlayer 1) */}
        <div 
            className="
                absolute 
                w-3/4 h-4/5                         // Set size relative to the cell
                transform rotate-6 translate-x-7 translate-y-8 // Rotate left, push down/right
                opacity-50                          // Make it slightly faded
                shadow-2xl                          // Add deep shadow for separation
                z-10
            "
        >
            <MusicPlayer
            imageSrc={Us2} 
            titleText="Us" 
             />
        </div>
        
        {/* 2. Foreground Polaroid (MusicPlayer 2 - The Main View) */}
        <div 
            className="
                absolute 
                w-5/6 h-4/5                         // Same size
                transform -rotate-2 -translate-x-2 -translate-y-3 // Rotate right, pull up/left slightly
                shadow-l 
                z-20
            "
        >
            <MusicPlayer 
            imageSrc={Us1} 
            titleText="I love you" 
            />
        </div>
    </div>,
    
    // Cell 6 (Third Row, Right)
    // Cell 6 (Third Row, Right)
    <div 
        key={6} 
        className="
            h-full w-full p-6 
            flex flex-col justify-center items-start // Centers content vertically and aligns text left
            text-white
        "
    >
        
        {/* 1. SMALL HEADING */}
        <h2 className="text-2xl font-bday text-[#fcce0d] mb-1">
            A Little Note
        </h2>

        {/* 2. PARAGRAPH / LETTER BODY */}
        <p className="text-xs text-gray-200 leading-relaxed text-justify mb-0">
            I hope you have <strong>Wonderfull Years</strong> ahead of you, <strong>Thanks</strong> for coming into my life. A <strong>Gift</strong> for my <strong>Favourite Surprise</strong>.
        </p>

        {/* 3. SIGNATURE (Aligns to the right and pushes to the bottom of the available space) */}
        <p className="text-xl font-bday text-[#fcce0d] self-end mt-auto">
            — Yours Shoaib
        </p>
</div>,
  ];

  return (
    // Outer Container: Use h-screen instead of min-h-screen for absolute filling.
    <div className="flex h-screen w-screen bg-gray-900">
      
      {/* GRID CONTAINER: 
          FIX: The 'h-full' on this grid container was not being respected 
          because the parent 'flex' container (the div above) was centering content.
          We need to ensure the parent is instructed to fill the height.
          
          We will remove the outer flex centering and rely solely on the grid.
      */}
      <div className="grid grid-cols-2 grid-rows-3 gap-4 w-full h-full p-0">
        
        {gridCells}

      </div>
    </div>
  );
}