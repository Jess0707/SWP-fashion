import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSearch, FaShoppingBag, FaUser, FaBars } from 'react-icons/fa';
import { useCartStore } from '../../store/cartStore';
import MobileSidebar from './MobileSidebar';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getItemCount, toggleCart } = useCartStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Men', href: '/men' },
    { label: 'Women', href: '/women' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/80 backdrop-blur-md' 
            : 'bg-transparent backdrop-blur-none'
        }`}
        style={{
          backgroundColor: isScrolled ? undefined : 'transparent'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Left Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`relative text-white font-oswald text-xs lg:text-sm uppercase tracking-wider transition-colors duration-200 hover:text-[#93d200] ${
                      isActive ? 'text-[#93d200]' : 'text-white/80'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#93d200]"></div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Center Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <div className="font-UrbanJungle text-[#93d200] text-xl sm:text-2xl font-bold">
                  SWP
                </div>
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Desktop Icons */}
              <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
                <button className="text-white hover:text-[#93d200] transition-colors duration-200">
                  <FaSearch className="h-4 w-4 lg:h-5 lg:w-5" />
                </button>
                <button 
                  onClick={toggleCart}
                  className="text-white hover:text-[#93d200] transition-colors duration-200 relative"
                >
                  <FaShoppingBag className="h-4 w-4 lg:h-5 lg:w-5" />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 lg:-top-2 lg:-right-2 bg-[#93d200] text-black text-xs font-bold rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center">
                      {getItemCount()}
                    </span>
                  )}
                </button>
                <button className="text-white hover:text-[#93d200] transition-colors duration-200">
                  <FaUser className="h-4 w-4 lg:h-5 lg:w-5" />
                </button>
              </div>

              {/* Mobile Icons */}
              <div className="flex md:hidden items-center space-x-3">
                <button 
                  onClick={toggleCart}
                  className="text-white hover:text-[#93d200] transition-colors duration-200 relative"
                >
                  <FaShoppingBag className="h-5 w-5" />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#93d200] text-black text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {getItemCount()}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="text-white hover:text-[#93d200] transition-colors duration-200"
                >
                  <FaBars className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <MobileSidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
      />
    </>
  );
};

export default Navbar;
