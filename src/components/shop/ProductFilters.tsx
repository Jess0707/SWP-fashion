import React, { useState } from 'react';
import { FaStar, FaChevronDown, FaChevronUp, FaTimes } from 'react-icons/fa';
import type { ProductCategory } from '../../types/product';
import type { ProductFilters } from '../../types/product';

interface ProductFiltersProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
  onClearFilters: () => void;
  activeFiltersCount: number;
}

const ProductFiltersComponent: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  activeFiltersCount
}) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    rating: true,
    sizes: false,
    colors: false,
  });

  const categories: { value: ProductCategory; label: string }[] = [
    { value: 'hoodies', label: 'Hoodies' },
    { value: 'jeans', label: 'Jeans' },
    { value: 'baggy-jeans', label: 'Baggy Jeans' },
    { value: 'camo', label: 'Camo' },
    { value: 'caps', label: 'Caps' },
    { value: 'jackets', label: 'Jackets' },
    { value: 'sweaters', label: 'Sweaters' },
    { value: 'tees', label: 'T-Shirts' },
    { value: 'shorts', label: 'Shorts' },
    { value: 'accessories', label: 'Accessories' },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', 'One Size'];
  
  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Gray', hex: '#6B7280' },
    { name: 'Blue', hex: '#3B82F6' },
    { name: 'Green', hex: '#10B981' },
    { name: 'Red', hex: '#EF4444' },
    { name: 'Pink', hex: '#EC4899' },
    { name: 'Purple', hex: '#8B5CF6' },
  ];

  const priceRanges = [
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $150', min: 100, max: 150 },
    { label: '$150 - $200', min: 150, max: 200 },
    { label: 'Over $200', min: 200, max: 9999 },
  ];

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (category: ProductCategory) => {
    onFiltersChange({
      ...filters,
      category: filters.category === category ? undefined : category
    });
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    const isCurrentRange = filters.minPrice === min && filters.maxPrice === max;
    onFiltersChange({
      ...filters,
      minPrice: isCurrentRange ? undefined : min,
      maxPrice: isCurrentRange ? undefined : max
    });
  };

  const handleRatingChange = (rating: number) => {
    onFiltersChange({
      ...filters,
      minRating: filters.minRating === rating ? undefined : rating
    });
  };

  const handleSizeChange = (size: string) => {
    const currentSizes = filters.sizes || [];
    const isSelected = currentSizes.includes(size);
    
    onFiltersChange({
      ...filters,
      sizes: isSelected 
        ? currentSizes.filter(s => s !== size)
        : [...currentSizes, size]
    });
  };

  const handleColorChange = (color: string) => {
    const currentColors = filters.colors || [];
    const isSelected = currentColors.includes(color);
    
    onFiltersChange({
      ...filters,
      colors: isSelected 
        ? currentColors.filter(c => c !== color)
        : [...currentColors, color]
    });
  };

  const handleSortChange = (sortBy: ProductFilters['sortBy']) => {
    onFiltersChange({
      ...filters,
      sortBy: filters.sortBy === sortBy ? undefined : sortBy
    });
  };

  const renderStars = (_rating: number, filledRating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar 
        key={i} 
        className={`w-3 h-3 ${i < filledRating ? 'text-yellow-400' : 'text-gray-600'}`} 
      />
    ));
  };

  const FilterSection: React.FC<{
    title: string;
    sectionKey: keyof typeof expandedSections;
    children: React.ReactNode;
  }> = ({ title, sectionKey, children }) => (
    <div className="border-b border-gray-800 pb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full text-left text-white font-oswald font-semibold text-sm uppercase tracking-wider mb-3 hover:text-[#93d200] transition-colors duration-200"
      >
        {title}
        {expandedSections[sectionKey] ? (
          <FaChevronUp className="w-3 h-3" />
        ) : (
          <FaChevronDown className="w-3 h-3" />
        )}
      </button>
      {expandedSections[sectionKey] && (
        <div className="space-y-2">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-lg p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-white font-UrbanJungle text-lg sm:text-xl">Filters</h3>
        {activeFiltersCount > 0 && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 text-[#93d200] text-xs sm:text-sm hover:text-[#7bb600] transition-colors duration-200"
          >
            <FaTimes className="w-3 h-3" />
            <span className="hidden sm:inline">Clear ({activeFiltersCount})</span>
            <span className="sm:hidden">Clear</span>
          </button>
        )}
      </div>

      {/* Sort By */}
      <div className="space-y-3">
        <h4 className="text-white font-oswald font-semibold text-xs sm:text-sm uppercase tracking-wider">Sort By</h4>
        <div className="space-y-2">
          {[
            { value: 'newest', label: 'Newest' },
            { value: 'price-low', label: 'Price: Low to High' },
            { value: 'price-high', label: 'Price: High to Low' },
            { value: 'rating', label: 'Highest Rated' },
            { value: 'bestseller', label: 'Best Seller' },
          ].map((sort) => (
            <label key={sort.value} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="sortBy"
                checked={filters.sortBy === sort.value}
                onChange={() => handleSortChange(sort.value as ProductFilters['sortBy'])}
                className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
              />
              <span className="text-gray-300 text-xs sm:text-sm">{sort.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Categories */}
      <FilterSection title="Categories" sectionKey="category">
        {categories.map((cat) => (
          <label key={cat.value} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.category === cat.value}
              onChange={() => handleCategoryChange(cat.value)}
              className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
            />
            <span className="text-gray-300 text-sm">{cat.label}</span>
          </label>
        ))}
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" sectionKey="price">
        {priceRanges.map((range) => (
          <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              checked={filters.minPrice === range.min && filters.maxPrice === range.max}
              onChange={() => handlePriceRangeChange(range.min, range.max)}
              className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
            />
            <span className="text-gray-300 text-sm">{range.label}</span>
          </label>
        ))}
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Rating" sectionKey="rating">
        {[5, 4, 3, 2, 1].map((rating) => (
          <label key={rating} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === rating}
              onChange={() => handleRatingChange(rating)}
              className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
            />
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {renderStars(5, rating)}
              </div>
              <span className="text-gray-300 text-sm">& up</span>
            </div>
          </label>
        ))}
      </FilterSection>

      {/* Sizes */}
      <FilterSection title="Sizes" sectionKey="sizes">
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <label key={size} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.sizes?.includes(size) || false}
                onChange={() => handleSizeChange(size)}
                className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
              />
              <span className="text-gray-300 text-xs">{size}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Colors */}
      <FilterSection title="Colors" sectionKey="colors">
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <label key={color.name} className="flex flex-col items-center space-y-1 cursor-pointer">
              <div className="relative">
                <div
                  className={`w-8 h-8 rounded-full border-2 ${
                    filters.colors?.includes(color.name) 
                      ? 'border-[#93d200]' 
                      : 'border-gray-600'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
                {filters.colors?.includes(color.name) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#93d200] rounded-full"></div>
                  </div>
                )}
              </div>
              <span className="text-gray-300 text-xs text-center">{color.name}</span>
              <input
                type="checkbox"
                checked={filters.colors?.includes(color.name) || false}
                onChange={() => handleColorChange(color.name)}
                className="sr-only"
              />
            </label>
          ))}
        </div>
      </FilterSection>

      {/* In Stock Only */}
      <div className="space-y-3">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock || false}
            onChange={(e) => onFiltersChange({
              ...filters,
              inStock: e.target.checked || undefined
            })}
            className="text-[#93d200] focus:ring-[#93d200] focus:ring-2"
          />
          <span className="text-gray-300 text-sm">In Stock Only</span>
        </label>
      </div>
    </div>
  );
};

export default ProductFiltersComponent;
