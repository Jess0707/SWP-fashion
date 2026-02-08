import { FaArrowRight } from "react-icons/fa";
import { ScaleInText } from "./AnimatedText";

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  animated?: boolean;
  delay?: number;
}

const AnimatedButton = ({ 
  children, 
  onClick, 
  className = '', 
  variant = 'primary',
  animated = true,
  delay = 0
}: AnimatedButtonProps) => {
  const baseClasses = 'font-oswald text-[1.05rem] h-[3.5rem] rounded-full p-[.6rem] px-[.9rem] flex flex-row items-center justify-between transition-all duration-300 group hover:cursor-pointer';
  
  const variantClasses = {
    primary: 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-[#93d200]/50 hover:shadow-lg hover:shadow-[#93d200]/20',
    secondary: 'bg-black/90 border border-white/10 hover:bg-black hover:border-[#93d200]/50 hover:shadow-lg hover:shadow-[#93d200]/20'
  };

  const textClasses = {
    primary: 'tracking-wide text-white group-hover:text-[#93d200] transition-colors duration-300',
    secondary: 'tracking-wide text-white group-hover:text-[#93d200] transition-colors duration-300'
  };

  const buttonContent = (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className || 'w-[92%]'}`}
    >
      <span className={textClasses[variant]}>
        {children}
      </span>

      <span className='bg-white p-[.7rem] rounded-full 
      group-hover:rotate-[-45deg] transition-all duration-300
      group-hover:bg-[#93d200] group-hover:scale-110'>
        <FaArrowRight className='text-black group-hover:text-white transition-colors duration-300'/>
      </span>
    </button>
  );

  if (animated) {
    return (
      <ScaleInText delay={delay}>
        {buttonContent}
      </ScaleInText>
    );
  }

  return buttonContent;
};

export default AnimatedButton;
