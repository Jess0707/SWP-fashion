import { useState, useEffect } from "react";
import { FadeUpText, ScaleInText } from "../ui/AnimatedText";
import AnimatedButton from "../ui/AnimatedButton";
import { FaInstagram, FaTwitter, FaTiktok, FaHeart, FaComment, FaShare } from "react-icons/fa";

const HomeCommunity = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  const communityPosts = [
    {
      id: 1,
      type: "lifestyle",
      image: "/website/images/home/streetwear_fashion_controversies_discussed_LE_upscale_strong_x4_light_ai_40.jpg",
      title: "Street Style Chronicles",
      description: "From the block to the runway, our community defines what's next in street culture.",
      likes: 2847,
      comments: 156,
      shares: 89,
      platform: "instagram"
    },
    {
      id: 2,
      type: "product",
      image: "/website/images/home/Tracksuit_ verci london_LE_upscale_balanced_x4_light_ai_40.jpg",
      title: "Drop Day Energy",
      description: "The energy when new drops hit the streets. Pure electricity in the air.",
      likes: 1923,
      comments: 234,
      shares: 67,
      platform: "twitter"
    },
    {
      id: 3,
      type: "culture",
      image: "/website/images/home/wp9209706-anime-4k-street-wallpapers.jpg",
      title: "Urban Legends",
      description: "Where anime meets streetwear. The culture that raised us, reimagined.",
      likes: 3456,
      comments: 445,
      shares: 123,
      platform: "tiktok"
    }
  ];

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <FaInstagram className="text-pink-500" />;
      case 'twitter': return <FaTwitter className="text-blue-400" />;
      case 'tiktok': return <FaTiktok className="text-white" />;
      default: return <FaInstagram className="text-pink-500" />;
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % communityPosts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [communityPosts.length]);

  return (
    <div className="w-full min-h-screen flex flex-col justify-center
     p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16 gap-4 sm:gap-6 md:gap-8 relative bg-black">
      
      {/* Header Section */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-4 lg:gap-8">
        <FadeUpText 
          trigger="scroll" 
          once={true} 
          delay={0.2} 
          className="text-lg sm:text-xl md:text-xl lg:text-xl text-white/80 font-oswald tracking-wider"
        >
          STREET CULTURE
        </FadeUpText>
        
        <FadeUpText 
          trigger="scroll" 
          once={true} 
          delay={0.4} 
          className="font-UrbanJungle text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white w-full lg:w-[60%] leading-tight"
        >
          Where the streets <span className="font-oswald text-[#93d200]">speak</span> and we listen
        </FadeUpText>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-12">
        
        {/* Left Side - Community Stats & Info */}
        <div className="w-full lg:w-2/5 flex flex-col justify-between gap-4 sm:gap-6">
          <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
            <ScaleInText trigger="scroll" once={true} delay={0.6}>
              <div className="bg-[#0b0b0b66] backdrop-blur-[.9rem] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 
              border border-white/10 hover:border-white/20 transition-colors">
                <h3 className="font-oswald text-lg sm:text-xl md:text-2xl text-white mb-3 sm:mb-4 md:mb-6">Community Pulse</h3>
                <div className="flex flex-col gap-3 sm:gap-4 md:gap-6">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm sm:text-base md:text-lg">Active Members</span>
                    <span className="text-[#93d200] font-bold text-lg sm:text-xl md:text-2xl">50K+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm sm:text-base md:text-lg">Monthly Drops</span>
                    <span className="text-[#93d200] font-bold text-lg sm:text-xl md:text-2xl">4</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm sm:text-base md:text-lg">Global Reach</span>
                    <span className="text-[#93d200] font-bold text-lg sm:text-xl md:text-2xl">25+ Cities</span>
                  </div>
                </div>
              </div>
            </ScaleInText>

            <ScaleInText trigger="scroll" once={true} delay={0.8}>
              <div className="bg-[#0b0b0b66] backdrop-blur-[.9rem] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 
              border border-white/10 hover:border-white/20 transition-colors">
                <h3 className="font-oswald text-lg sm:text-xl md:text-2xl text-white mb-3 sm:mb-4 md:mb-6">Join the Movement</h3>
                <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 md:mb-8">
                  Be part of a community that's rewriting the rules of street culture. 
                  From exclusive drops to street meetups, we're building something real.
                </p>
                <AnimatedButton 
                  variant="primary"
                  animated={false}
                  onClick={() => console.log('Join Community clicked')}
                  className="w-full"
                >
                  Join Community
                </AnimatedButton>
              </div>
            </ScaleInText>
          </div>
        </div>

        {/* Right Side - Social Feed Carousel */}
        <div className="w-full lg:w-3/5 relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px]">
          <div className="h-full relative overflow-hidden rounded-2xl">
            
            {/* Social Post Cards */}
            {communityPosts.map((post, index) => (
              <div
                key={post.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  index === activeSlide 
                    ? 'opacity-100 translate-x-0' 
                    : index < activeSlide 
                      ? 'opacity-0 -translate-x-full' 
                      : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="h-full w-full relative group">
                  {/* Background Image */}
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 lg:p-8 text-white">
                    
                    {/* Platform Icon & Type */}
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3 md:mb-4">
                      <div className="flex items-center gap-1 sm:gap-2">
                        {getPlatformIcon(post.platform)}
                        <span className="text-xs sm:text-sm md:text-base text-white/70 font-oswald uppercase tracking-wider">
                          {post.type}
                        </span>
                      </div>
                    </div>
                    
                    {/* Title & Description */}
                    <h3 className="font-UrbanJungle text-lg sm:text-xl md:text-2xl lg:text-3xl mb-1 sm:mb-2 md:mb-3 leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-4 md:mb-6 w-full lg:w-4/5">
                      {post.description}
                    </p>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <FaHeart className="text-red-400 text-xs sm:text-sm md:text-base" />
                        <span className="text-white/70 text-xs sm:text-sm md:text-base">{post.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <FaComment className="text-blue-400 text-xs sm:text-sm md:text-base" />
                        <span className="text-white/70 text-xs sm:text-sm md:text-base">{post.comments}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <FaShare className="text-green-400 text-xs sm:text-sm md:text-base" />
                        <span className="text-white/70 text-xs sm:text-sm md:text-base">{post.shares}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Slide Indicators */}
            <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 lg:bottom-8 right-3 sm:right-4 md:right-6 lg:right-8 flex gap-1 sm:gap-2">
              {communityPosts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${
                    index === activeSlide 
                      ? 'bg-[#93d200] scale-125' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCommunity;
