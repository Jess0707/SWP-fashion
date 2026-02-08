import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaStar, FaShoppingBag } from 'react-icons/fa';
import type { Product } from '../../types/product';
import { useCartStore } from '../../store/cartStore';

interface ProductCardProps {
  product: Product;
  className?: string;
  showQuickAdd?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  className = '',
  showQuickAdd = true 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [_selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  
  const { addItem } = useCartStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const firstAvailableSize = product.sizes.find(size => size.inStock);
    const firstColor = product.colors[0];
    
    if (firstAvailableSize && firstColor) {
      addItem(product, firstAvailableSize, firstColor, 1);
      setIsAddedToCart(true);
      
      setTimeout(() => {
        setIsAddedToCart(false);
      }, 2000);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];
  const secondaryImage = product.images.length > 1 ? product.images[1] : null;

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar 
        key={i} 
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-600'}`} 
      />
    ));
  };

  return (
    <div 
      className={`group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg overflow-hidden transition-all duration-300 hover:border-[#93d200] hover:shadow-xl hover:shadow-[#93d200]/20 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-800">
          {/* Main Image */}
          <img
            src={isHovered && secondaryImage ? secondaryImage.url : primaryImage?.url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-[#93d200] text-black text-xs font-bold px-2 py-1 rounded">
                NEW
              </span>
            )}
            {discountPercentage > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                -{discountPercentage}%
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                BESTSELLER
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 hover:bg-black/80"
          >
            <FaHeart className={`w-4 h-4 ${isWishlisted ? 'text-red-500' : 'text-white'}`} />
          </button>

          {/* Quick Add Button */}
          {showQuickAdd && (
            <div className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <button
                onClick={handleQuickAdd}
                disabled={!product.inStock || isAddedToCart}
                className={`w-full font-bold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                  isAddedToCart 
                    ? 'bg-green-500 text-white cursor-default' 
                    : product.inStock 
                    ? 'bg-[#93d200] text-black hover:bg-[#7bb600]' 
                    : 'bg-gray-500 text-white cursor-not-allowed opacity-50'
                }`}
              >
                <FaShoppingBag className="w-4 h-4" />
                {isAddedToCart ? 'Added to Cart!' : product.inStock ? 'Quick Add' : 'Out of Stock'}
              </button>
            </div>
          )}

          {/* Color Options */}
          {product.colors.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-2">
              {product.colors.slice(0, 4).map((color, index) => (
                <button
                  key={color.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedImageIndex(index);
                  }}
                  className="w-4 h-4 rounded-full border-2 border-white shadow-md"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-white text-xs bg-black/60 px-2 py-1 rounded">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-400">
            <span className="font-oswald uppercase tracking-wider">{product.brand}</span>
            <span className="capitalize hidden sm:block">{product.category.replace('-', ' ')}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-UrbanJungle text-white text-sm sm:text-lg leading-tight group-hover:text-[#93d200] transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {renderStars(product.rating)}
            </div>
            <span className="text-gray-400 text-xs sm:text-sm">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-[#93d200] font-bold text-base sm:text-lg">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through text-xs sm:text-sm">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Sizes Preview */}
          <div className="flex gap-1 flex-wrap">
            {product.sizes.slice(0, 4).map((size) => (
              <span
                key={size.id}
                className={`text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border ${
                  size.inStock 
                    ? 'border-gray-600 text-gray-300' 
                    : 'border-gray-700 text-gray-500 line-through'
                }`}
              >
                {size.value}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-xs text-gray-400">+{product.sizes.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
