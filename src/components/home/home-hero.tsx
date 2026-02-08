import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FadeUpText } from "../ui/AnimatedText";
import AnimatedButton from "../ui/AnimatedButton";

const HomeHero = () => {
  const modelRef = useRef<HTMLDivElement>(null);
  const descriptionCardRef = useRef<HTMLDivElement>(null);
  const [currentModelIndex, setCurrentModelIndex] = useState(0);

  const modelImages = [
    "/website/images/home/models-hero/guy-streetwear.png",
    "/website/images/home/models-hero/hoodie-people.png",
    "/website/images/home/models-hero/model-girl-hero.png",
  ];

  useEffect(() => {
    const tl = gsap.timeline();

    gsap.set(modelRef.current, { y: 100, opacity: 0 });
    gsap.set(descriptionCardRef.current, { x: -50, opacity: 0 });

    tl
      .to(modelRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
      })
      .to(descriptionCardRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
      }, "-=0.3");

    return () => {
      tl.kill();
      gsap.killTweensOf([modelRef.current, descriptionCardRef.current]);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentModelIndex + 1) % modelImages.length;
      
      gsap.to(modelRef.current, {
        opacity: 0,
        duration: 1.3,
        ease: "power2.inOut",
        onComplete: () => {
          setCurrentModelIndex(nextIndex);
          gsap.to(modelRef.current, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.inOut",
          });
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [currentModelIndex, modelImages.length]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background */}
      <div className="w-full h-screen relative bg-[#000000] overflow-hidden">
        <img 
          src="/website/images/home/bg-image2.jpg"
          alt="hero" 
          className="w-full h-[100%] object-cover"
        />
      </div>

      {/* Simple overlay */}
      <div className="w-full h-full absolute top-0 left-0 bg-black/30 backdrop-blur-[.2rem]
      flex px-[2rem] text-center justify-center">
        
        {/* Dark smoky gradient at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[30%] 
        bg-gradient-to-t from-black/90 via-black/70 to-transparent pointer-events-none"></div>

        {/* Main text - emulate animation-sample FadeUpText rhythm (animate once) */}
        <div className='font-UrbanJungle relative flex items-center h-[65vh] gap-[1rem]'>
          <FadeUpText once={true} delay={0.2} className='text-[#eeeeeefd] text-[6rem] tracking-wider'>SWP</FadeUpText>
          <FadeUpText once={true} delay={0.35} className='text-[#eeeeeefd] text-[18.5rem] font-bold tracking-[.2rem] leading-[0.9]'>URBAN</FadeUpText>
        </div>

        {/* Model container - clean */}
        <div 
          ref={modelRef}
          className="w-[30rem] h-[34rem] z-20 absolute bottom-0 m-auto overflow-hidden"
        >
          <img 
            src={modelImages[currentModelIndex]} 
            alt="model" 
            className='w-full h-[95%] object-contain absolute bottom-0'
          />
        </div>

        {/* Description card - minimal streetwear style (refined) */}
        <div 
          ref={descriptionCardRef}
          className="w-[24rem] py-[1.25rem] px-[1.1rem] text-[#eeeeeefd]
          absolute left-[3rem] bottom-[3rem] flex flex-col gap-[1.4rem] z-30
          bg-[#0b0b0b66] backdrop-blur-[.9rem] rounded-md border border-white/10
          shadow-[0_8px_24px_rgba(0,0,0,0.65)] hover:border-white/20 transition-colors"
        >
          <span className="font-oswald text-[1.05rem] leading-relaxed text-[#f1f1f1]">
            From the block to the world, SWP is redefining streetwear with drops that capture the spirit of the city — bold, unapologetic, and timeless.
          </span>

          <AnimatedButton 
            variant="primary"
            animated={false}
            onClick={() => console.log('Explore Collections clicked')}
          >
            Explore Collections
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
};

export default HomeHero;
