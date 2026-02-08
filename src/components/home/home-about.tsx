
import { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { FadeUpText, ScaleInText } from "../ui/AnimatedText";

const HomeAbout = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (videoRef.current) {
              videoRef.current.play().catch(console.error);
              setIsPlaying(true);
            }
          } else {
            if (videoRef.current) {
              videoRef.current.pause();
              setIsPlaying(false);
            }
          }
        });
      },
      {
        threshold: 0.5, // Trigger when 50% of video is visible
        rootMargin: '0px 0px -10% 0px' // Start playing a bit before fully in view
      }
    );

    if (videoContainerRef.current) {
      observer.observe(videoContainerRef.current);
    }

    return () => {
      if (videoContainerRef.current) {
        observer.unobserve(videoContainerRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col justify-center
     p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16 gap-4 sm:gap-6 md:gap-8 relative bg-black">
        <div className="w-full max-w-7xl mx-auto
        flex flex-col lg:flex-row justify-between items-start gap-4 lg:gap-8">
            <FadeUpText trigger="scroll" once={true} delay={0.2} className="text-lg sm:text-xl md:text-xl lg:text-xl text-white/80 font-oswald tracking-wider">OUR VIBE</FadeUpText>
            <FadeUpText trigger="scroll" once={true} delay={0.4} className="font-UrbanJungle text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white
            w-full lg:w-[60%] leading-tight">
            Why blend in <span className="font-oswald text-[#93d200]">,</span> when you can own the street
            </FadeUpText>
        </div>

        {/*  video area */}
      <div 
        ref={videoContainerRef}
        className="w-full max-w-7xl mx-auto h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] xl:h-[85vh] relative bg-[#93d200]
        items-center justify-center rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl
        border border-white/10 group">

         {/* Video controls overlay */}
         <div className="absolute top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-20
         bg-black/80 backdrop-blur-sm px-2 sm:px-4 py-1 sm:py-2 rounded-full
         flex flex-row gap-2 sm:gap-3 items-center justify-center border border-white/20">
            <button 
              onClick={togglePlay}
              className="text-white hover:text-[#93d200] transition-colors duration-200
              flex items-center gap-1 sm:gap-2"
            >
              {isPlaying ? <FaPause className="text-sm sm:text-lg"/> : <FaPlay className="text-sm sm:text-lg"/>}
              <span className="font-oswald text-xs sm:text-sm tracking-wide hidden sm:block">
                {isPlaying ? 'PAUSE' : 'WATCH OUR INTRO'}
              </span>
            </button>
            
            <div className="w-px h-3 sm:h-4 bg-white/30"></div>
            
            <button 
              onClick={toggleMute}
              className="text-white hover:text-[#93d200] transition-colors duration-200"
            >
              {isMuted ? <FaVolumeMute className="text-xs sm:text-sm"/> : <FaVolumeUp className="text-xs sm:text-sm"/>}
            </button>
        </div>

        {/* Video container with overlay */}
        <div className="w-full h-full relative">
            <video 
              ref={videoRef}
              src="/website/videos/home/home-page-video.mp4"
              className="w-full h-full object-cover" 
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            
            {/* Video overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
            group-hover:from-black/20 transition-all duration-300"></div>
            
            {/* Play button overlay when paused */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center">
                <ScaleInText trigger="scroll" once={true} delay={0.6}>
                  <button 
                    onClick={togglePlay}
                    className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-full
                    flex items-center justify-center hover:bg-white/30 transition-all duration-300
                    border border-white/30 hover:scale-110"
                  >
                    <FaPlay className="text-white text-lg sm:text-xl md:text-2xl ml-0.5 sm:ml-1"/>
                  </button>
                </ScaleInText>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default HomeAbout;