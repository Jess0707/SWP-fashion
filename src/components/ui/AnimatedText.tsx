import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AnimatedText.css';

gsap.registerPlugin(ScrollTrigger);

export type AnimationType = 
  | 'fadeUp'
  | 'slideLeft'
  | 'slideRight'
  | 'scaleIn'
  | 'rotateIn'
  | 'blurIn'
  | 'splitChars'
  | 'typewriter'
  | 'bounce'
  | 'elastic';

export interface AnimatedTextProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  trigger?: 'immediate' | 'scroll';
  triggerStart?: string;
  triggerEnd?: string;
  ease?: string;
  once?: boolean;
  scrollTriggerOptions?: object;
}

export default function AnimatedText({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 1,
  stagger = 0.1,
  className = '',
  trigger = 'immediate',
  triggerStart = 'top 80%',
  triggerEnd = 'bottom 20%',
  ease = 'power2.out',
  once = false,
  scrollTriggerOptions = {}
}: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!textRef.current) return;
    if (once && hasAnimated) return;

    const ctx = gsap.context(() => {
      const element = textRef.current!;

      const animations = {
        fadeUp: {
          from: { opacity: 0, y: 50, rotationX: 90 },
          to: { opacity: 1, y: 0, rotationX: 0, ease: 'back.out(1.7)' }
        },
        slideLeft: {
          from: { opacity: 0, x: -100, skewX: 10 },
          to: { opacity: 1, x: 0, skewX: 0, ease: 'power3.out' }
        },
        slideRight: {
          from: { opacity: 0, x: 100, skewX: -10 },
          to: { opacity: 1, x: 0, skewX: 0, ease: 'power3.out' }
        },
        scaleIn: {
          from: { opacity: 0, scale: 0.5 },
          to: { opacity: 1, scale: 1, ease: 'back.out(1.7)' }
        },
        rotateIn: {
          from: { opacity: 0, rotation: 180, scale: 0.5 },
          to: { opacity: 1, rotation: 0, scale: 1, ease: 'back.out(1.7)' }
        },
        blurIn: {
          from: { opacity: 0, filter: 'blur(10px)', y: 30 },
          to: { opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power2.out' }
        },
        bounce: {
          from: { opacity: 0, y: -100, scale: 0.3 },
          to: { opacity: 1, y: 0, scale: 1, ease: 'bounce.out' }
        },
        elastic: {
          from: { opacity: 0, scaleX: 0, transformOrigin: 'left center' },
          to: { opacity: 1, scaleX: 1, ease: 'elastic.out(1, 0.8)' }
        },
        typewriter: {
          from: { opacity: 0, width: 0 },
          to: { opacity: 1, width: 'auto', ease: 'steps(20)' }
        }
      } as const;

      if (animation === 'splitChars') {
        const text = element.textContent || '';
        element.innerHTML = text.split('').map(char => 
          char === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${char}</span>`
        ).join('');

        const chars = element.querySelectorAll('.char');

        const animationConfig = {
          scrollTrigger: trigger === 'scroll' ? {
            trigger: element,
            start: triggerStart,
            end: triggerEnd,
            toggleActions: once ? 'play none none none' : 'play none none reverse',
            ...scrollTriggerOptions
          } : undefined
        } as const;

        gsap.fromTo(chars,
          { opacity: 0, y: 100, rotation: 180 },
          { 
            opacity: 1, 
            y: 0, 
            rotation: 0,
            duration,
            stagger,
            ease: 'back.out(1.7)',
            delay,
            onComplete: () => { if (once) setHasAnimated(true); },
            ...animationConfig
          }
        );
      } else {
        const config = (animations as any)[animation] || animations.fadeUp;

        const animationConfig = {
          duration,
          delay,
          ease,
          ...(trigger === 'scroll' ? {
            scrollTrigger: {
              trigger: element,
              start: triggerStart,
              end: triggerEnd,
              toggleActions: once ? 'play none none none' : 'play none none reverse',
              ...scrollTriggerOptions
            }
          } : {})
        } as const;

        gsap.fromTo(element, 
          config.from,
          { 
            ...config.to, 
            ...animationConfig,
            onComplete: () => { if (once) setHasAnimated(true); }
          }
        );
      }
    });

    return () => ctx.revert();
  }, [animation, delay, duration, stagger, trigger, triggerStart, triggerEnd, ease, scrollTriggerOptions, once, hasAnimated]);

  return (
    <div ref={textRef} className={`animated-text ${className}`}>
      {children}
    </div>
  );
}

export const FadeUpText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="fadeUp" />;

export const SlideLeftText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="slideLeft" />;

export const SlideRightText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="slideRight" />;

export const ScaleInText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="scaleIn" />;

export const SplitCharsText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="splitChars" />;

export const BlurInText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="blurIn" />;

export const BounceText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="bounce" />;

export const ElasticText = (props: Omit<AnimatedTextProps, 'animation'>) => 
  <AnimatedText {...props} animation="elastic" />;

export const FadeUpTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="fadeUp" once={true} />;

export const SlideLeftTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="slideLeft" once={true} />;

export const SlideRightTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="slideRight" once={true} />;

export const ScaleInTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="scaleIn" once={true} />;

export const SplitCharsTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="splitChars" once={true} />;

export const BlurInTextOnce = (props: Omit<AnimatedTextProps, 'animation' | 'once'>) => 
  <AnimatedText {...props} animation="blurIn" once={true} />;


