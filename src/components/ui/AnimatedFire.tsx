import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const AnimatedFire = () => {
  const fireRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!fireRef.current) return;

    const flames = fireRef.current.querySelectorAll('.flame');
    
    flames.forEach((flame, index) => {
      gsap.to(flame, {
        scaleY: "random(0.8, 1.2)",
        scaleX: "random(0.9, 1.1)",
        rotation: "random(-5, 5)",
        duration: "random(0.5, 1.5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.1
      });

      gsap.to(flame, {
        opacity: "random(0.7, 1)",
        duration: "random(0.3, 0.8)",
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: index * 0.05
      });
    });

  }, []);

  return (
    <svg
      ref={fireRef}
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      className="inline-block ml-3"
    >
      {/* Outer flame - largest */}
      <path
        className="flame"
        d="M12 1C6 7 6 12 8 15C6 18 7 22 12 22C17 22 18 18 16 15C18 12 18 7 12 1Z"
        fill="#93d200"
        style={{ transformOrigin: 'center bottom' }}
      />
      
      {/* Middle flame */}
      <path
        className="flame"
        d="M12 3C9 7 9 10 10 12C9 14 9.5 17 12 17C14.5 17 15 14 14 12C15 10 15 7 12 3Z"
        fill="#a8e633"
        style={{ transformOrigin: 'center bottom' }}
      />
      
      {/* Inner flame */}
      <path
        className="flame"
        d="M12 5C10.5 8 10.5 10 11 11C10.5 12 10.8 14 12 14C13.2 14 13.5 12 13 11C13.5 10 13.5 8 12 5Z"
        fill="#bef264"
        style={{ transformOrigin: 'center bottom' }}
      />
      
      {/* Core flame - hottest */}
      <path
        className="flame"
        d="M12 7C11.2 9 11.2 10 11.5 10.5C11.2 11 11.4 12 12 12C12.6 12 12.8 11 12.5 10.5C12.8 10 12.8 9 12 7Z"
        fill="#dcfce7"
        style={{ transformOrigin: 'center bottom' }}
      />

      {/* Spark effects - more and bigger */}
      <circle
        className="flame"
        cx="9"
        cy="7"
        r="1.2"
        fill="#93d200"
        opacity="0.7"
      />
      <circle
        className="flame"
        cx="15"
        cy="9"
        r="1"
        fill="#a8e633"
        opacity="0.8"
      />
      <circle
        className="flame"
        cx="10.5"
        cy="4"
        r="0.8"
        fill="#bef264"
        opacity="0.9"
      />
      <circle
        className="flame"
        cx="13.5"
        cy="6"
        r="0.6"
        fill="#dcfce7"
        opacity="0.8"
      />
      <circle
        className="flame"
        cx="8"
        cy="11"
        r="0.7"
        fill="#93d200"
        opacity="0.6"
      />
      <circle
        className="flame"
        cx="16"
        cy="13"
        r="0.9"
        fill="#a8e633"
        opacity="0.7"
      />
    </svg>
  );
};

export default AnimatedFire;
