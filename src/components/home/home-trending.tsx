import { useState, useEffect } from "react";
import AnimatedButton from "../ui/AnimatedButton";
import AnimatedFire from "../ui/AnimatedFire";
import { FadeUpText } from "../ui/AnimatedText";
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { FaHeart, FaEye } from 'react-icons/fa';




const HomeTrending = () => {
  const [screenSize, setScreenSize] = useState('lg');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setScreenSize('sm');
      } else if (window.innerWidth < 1024) {
        setScreenSize('md');
      } else {
        setScreenSize('lg');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const trendingProducts = [
    {
      id: 1,
      name: "Urban Collection",
      price: "$89.99",
      image: "/website/images/products/mala and female product.jpeg",
      alt: "Streetwear Collection"
    },
    {
      id: 2,
      name: "Jersey Vibes",
      price: "$124.99",
      image: "/website/images/products/boy&girl jersey.jpg",
      alt: "Jersey Collection"
    },
    {
      id: 3,
      name: "Street Essential",
      price: "$156.99",
      image: "/website/images/products/guy on street.jpg",
      alt: "Street Style"
    }
  ];

  return(
    <div className="w-full min-h-screen flex flex-col items-center
    p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16 gap-4 sm:gap-6 md:gap-8 relative">

        {/* Header Section */}
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-4 lg:gap-8 relative">
            <div className="flex flex-col lg:flex-row justify-between items-start w-full lg:w-auto gap-4 lg:gap-8">
                <FadeUpText trigger="scroll" once={true} delay={0.2} className="text-lg sm:text-xl md:text-xl lg:text-xl text-white/80 font-oswald tracking-wider">
                LATEST HEATS</FadeUpText>

                <FadeUpText trigger="scroll" once={true} delay={0.4} className="font-UrbanJungle text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl w-full lg:w-3/5 text-white leading-tight">
                    You deserve style that speaks
                </FadeUpText>
            </div>

            <div className="flex justify-center lg:absolute lg:right-0 lg:bottom-0 w-full lg:w-auto">
                <AnimatedButton 
                    variant="primary"
                    animated={false}
                    onClick={() => console.log('Explore Collections clicked')}
                    className="w-full sm:w-64 lg:w-72"
                >
                    Explore Collections
                </AnimatedButton>
            </div>
        </div>

        {/* Main Content */}
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
            {/* Left Side - Trending Info */}
            <div className="w-full lg:w-1/5 flex flex-col justify-between gap-4 sm:gap-6">
                <FadeUpText trigger="scroll" once={true} delay={0.6} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white flex items-center gap-2">
                    Trending
                    <AnimatedFire />
                </FadeUpText>
                <FadeUpText trigger="scroll" once={true} delay={0.8} className="text-sm sm:text-base md:text-lg text-white leading-relaxed">
                    At the core of SWP is a drive to stay open, keep moving, and never stop growing. The streets teach us, and we evolve with them.
                </FadeUpText>
            </div>
            
            {/* Right Side - Carousel */}
            <div className="w-full lg:w-4/5">
                <Carousel
                    autoPlay
                    infiniteLoop
                    interval={3000}
                    showStatus={false}
                    showIndicators={true}
                    showThumbs={false}
                    showArrows={true}
                    centerMode={true}
                    centerSlidePercentage={screenSize === 'sm' ? 100 : screenSize === 'md' ? 50 : 33.33}
                    emulateTouch={true}
                    swipeable={true}
                    stopOnHover={true}
                >
                    {trendingProducts.map((product) => (
                        <div key={product.id} className="px-1 sm:px-2">
                            <div className="h-64 sm:h-80 md:h-96 lg:h-[27rem] w-full rounded-xl sm:rounded-2xl relative overflow-hidden group">
                                <img 
                                    src={product.image}
                                    alt={product.alt}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                
                                {/* Dark gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent 
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                
                                {/* Product info overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 md:p-4 text-white transform translate-y-full 
                                group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="font-oswald text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-2">{product.name}</h3>
                                    <p className="text-[#93d200] font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3">{product.price}</p>
                                    
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-2 sm:gap-3">
                                            <button className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-[#93d200] transition-colors duration-200">
                                                <FaHeart className="text-white text-xs sm:text-sm"/>
                                            </button>
                                            <button className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-[#93d200] transition-colors duration-200">
                                                <FaEye className="text-white text-xs sm:text-sm"/>
                                            </button>
                                        </div>
                                        <button className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-[#93d200] text-black font-oswald font-bold rounded-full 
                                        hover:bg-white hover:text-black transition-colors duration-200 text-xs sm:text-sm">
                                            View Product
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    </div>
)
}
export default HomeTrending