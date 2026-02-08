
import AnimatedText, { 
  FadeUpText, 
  SlideLeftText, 
  SlideRightText, 
  ScaleInText, 
  SplitCharsText, 
  BlurInText, 
  BounceText, 
  ElasticText 
} from './AnimatedText';

export default function AnimatedTextExamples() {
  return (
    <div className="p-8 space-y-8">
      {/* Basic Usage */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Basic Usage</h2>
        <FadeUpText>This text fades up immediately</FadeUpText>
        <FadeUpText delay={0.5}>This text fades up after 0.5s</FadeUpText>
        <FadeUpText className="text-blue-500 font-bold text-xl">Styled fade up text</FadeUpText>
      </div>

      {/* Scroll-triggered animations */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Scroll-triggered Animations</h2>
        <SlideLeftText trigger="scroll">This slides in from left when scrolled into view</SlideLeftText>
        <BlurInText trigger="scroll" delay={0.3}>This blurs in after scrolling with delay</BlurInText>
        <SplitCharsText trigger="scroll">Character by character animation</SplitCharsText>
      </div>

      {/* Different animation types */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Animation Types</h2>
        <FadeUpText>Fade Up (default)</FadeUpText>
        <SlideLeftText>Slide Left</SlideLeftText>
        <SlideRightText>Slide Right</SlideRightText>
        <ScaleInText>Scale In</ScaleInText>
        <BounceText>Bounce</BounceText>
        <ElasticText>Elastic</ElasticText>
        <BlurInText>Blur In</BlurInText>
        <SplitCharsText>Split Characters</SplitCharsText>
      </div>

      {/* Advanced Usage */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Advanced Usage</h2>
        <AnimatedText
          animation="fadeUp"
          trigger="scroll"
          delay={0.5}
          duration={2}
          ease="elastic.out(1, 0.8)"
          triggerStart="top 90%"
          className="text-purple-600"
        >
          Fully customized animation
        </AnimatedText>
        <div className="space-y-2">
          <FadeUpText delay={0}>First line</FadeUpText>
          <FadeUpText delay={0.2}>Second line</FadeUpText>
          <FadeUpText delay={0.4}>Third line</FadeUpText>
        </div>
      </div>

      {/* Hero Section Pattern */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Hero Section Pattern</h2>
        <div className="space-y-4">
          <FadeUpText delay={0.5} className="text-6xl font-bold">MAIN TITLE</FadeUpText>
          <FadeUpText delay={0.7} className="text-2xl">Subtitle text</FadeUpText>
          <FadeUpText delay={0.9} className="text-lg">Description paragraph</FadeUpText>
          <ScaleInText delay={1.1} className="text-4xl font-bold">01</ScaleInText>
        </div>
      </div>

      {/* Scroll Section Pattern */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Scroll Section Pattern</h2>
        <SlideLeftText trigger="scroll" className="text-sm uppercase">Section Label</SlideLeftText>
        <SplitCharsText trigger="scroll" className="text-4xl font-bold">SECTION TITLE</SplitCharsText>
        <BlurInText trigger="scroll" delay={0.3} className="text-lg">Section description text that provides more context</BlurInText>
        <ScaleInText trigger="scroll" delay={0.5} className="text-2xl">02</ScaleInText>
      </div>
    </div>
  );
}


