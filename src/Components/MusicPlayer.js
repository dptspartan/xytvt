import React, { useState } from 'react';

/**
 * A responsive music player component styled with Tailwind CSS.
 * Now accepts imageSrc and titleText as props.
 */
export default function MusicPlayer({ imageSrc, titleText }) {
    // 1. STATE MANAGEMENT (Kept as provided)
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(50); 
    
    // Function to handle the play/pause toggle
    const handlePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    return (
        // Wrapper for responsiveness: w-3/4 h-3/4 and max-w-sm remain as set
        <div className="w-3/4 h-3/4 max-w-sm mx-auto"> 
            
            {/* The main container for the music player widget */}
            <div className="bg-[#6969b8] p-2 rounded-lg shadow-md w-full">
                
                {/* Album Cover */}
                <div className="relative w-full mb-0 pt-[100%] rounded-lg overflow-hidden ">
                    <img 
                        // --- FIX: Using the imageSrc prop ---
                        src={imageSrc} 
                        // Alt text also uses the titleText prop
                        alt={titleText} 
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    />
                </div>
                
                {/* Song Title */}
                <h2 className="text-3xl text-pretty text-[#fcce0d] text-center font-bday">
                    {/* --- FIX: Using the titleText prop --- */}
                    {titleText}
                </h2>
                
                {/* Artist Name */}
                
                
            </div>
        </div>
    );
}