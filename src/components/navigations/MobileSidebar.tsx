import { FaTimes, FaSearch, FaShoppingBag, FaUser } from 'react-icons/fa';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{
    label: string;
    href: string;
    active?: boolean;
  }>;
}

const MobileSidebar = ({ isOpen, onClose, navItems }: MobileSidebarProps) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-black/95 backdrop-blur-md border-l border-white/10 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <img
            src="/website/images/logo/swp-logo.png"
            alt="SWP"
            className="h-8 w-auto"
          />
          <button
            onClick={onClose}
            className="text-white hover:text-[#93d200] transition-colors duration-200"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="p-6">
          <nav className="space-y-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`block text-white font-oswald text-lg uppercase tracking-wider transition-colors duration-200 hover:text-[#93d200] ${
                  item.active ? 'text-white' : 'text-white/80'
                }`}
              >
                {item.label}
                {item.active && (
                  <div className="w-8 h-0.5 bg-white mt-2"></div>
                )}
              </a>
            ))}
          </nav>
        </div>

        {/* Action Icons */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center justify-between">
            <button className="flex items-center space-x-2 text-white hover:text-[#93d200] transition-colors duration-200">
              <FaSearch className="h-5 w-5" />
              <span className="font-oswald text-sm uppercase tracking-wider">Search</span>
            </button>
            
            <button className="flex items-center space-x-2 text-white hover:text-[#93d200] transition-colors duration-200">
              <FaShoppingBag className="h-5 w-5" />
              <span className="font-oswald text-sm uppercase tracking-wider">Cart</span>
            </button>
            
            <button className="flex items-center space-x-2 text-white hover:text-[#93d200] transition-colors duration-200">
              <FaUser className="h-5 w-5" />
              <span className="font-oswald text-sm uppercase tracking-wider">Account</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileSidebar;
