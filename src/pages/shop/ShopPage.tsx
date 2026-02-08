import { useState, useMemo } from 'react';
import { FaTh, FaList, FaSearch, FaThLarge } from 'react-icons/fa';
import { useProducts } from '../../hooks/useProducts';
import type { ProductFilters } from '../../types/product';
import ProductCard from '../../components/shop/ProductCard';
import ProductFiltersComponent from '../../components/shop/ProductFilters';

const ShopPage = () => {
  const [filters, setFilters] = useState<ProductFilters>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4' | 'list'>('grid-3');
  const [showFilters, setShowFilters] = useState(true);

  const combinedFilters = useMemo(() => ({
    ...filters,
    search: searchQuery.trim() || undefined
  }), [filters, searchQuery]);

  const { data: products = [], isLoading, error } = useProducts(combinedFilters);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.category) count++;
    if (filters.minPrice !== undefined) count++;
    if (filters.minRating) count++;
    if (filters.sizes?.length) count++;
    if (filters.colors?.length) count++;
    if (filters.inStock) count++;
    return count;
  }, [filters]);

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const getGridClasses = () => {
    switch (viewMode) {
      case 'grid-4':
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
      case 'grid-3':
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
      case 'list':
        return 'grid-cols-1';
      default:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <img 
          src="/website/images/home/streetwear_fashion_controversies_discussed_LE_upscale_strong_x4_light_ai_40.jpg"
          alt="Shop Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]">
          <div className="container mx-auto px-4 h-full flex items-center justify-center">
            <div className="text-center space-y-4 sm:space-y-6">
              <h1 className="font-UrbanJungle text-[#eeeeeefd] text-4xl sm:text-6xl md:text-8xl font-bold">
                SHOP
              </h1>
              <p className="font-oswald text-white text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto px-4">
                Discover the latest streetwear drops that define urban culture. From the streets to the scene.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-sm sm:max-w-md mx-auto relative px-4">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20 text-sm sm:text-base"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24">
                <ProductFiltersComponent
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  onClearFilters={handleClearFilters}
                  activeFiltersCount={activeFiltersCount}
                />
              </div>
            </div>
          )}

          {/* Products Section */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm"
                >
                  {showFilters ? 'Hide Filters' : 'Show Filters'}
                </button>
                
                <div className="text-white">
                  <span className="text-gray-400 text-sm sm:text-base">
                    {isLoading ? 'Loading...' : `${products.length} products`}
                  </span>
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 text-[#93d200] text-xs sm:text-sm">
                      ({activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} applied)
                    </span>
                  )}
                </div>
              </div>

              {/* View Mode Toggles */}
              <div className="flex items-center gap-1 sm:gap-2 bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid-3')}
                  className={`p-1.5 sm:p-2 rounded transition-colors duration-200 ${
                    viewMode === 'grid-3' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaThLarge className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid-4')}
                  className={`p-1.5 sm:p-2 rounded transition-colors duration-200 ${
                    viewMode === 'grid-4' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaTh className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 sm:p-2 rounded transition-colors duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaList className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-gray-800 rounded-lg animate-pulse">
                    <div className="aspect-square bg-gray-700 rounded-t-lg"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-700 rounded"></div>
                      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-red-500 text-lg mb-4">Error loading products</div>
                <p className="text-gray-400">Please try again later</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-white text-lg mb-4">No products found</div>
                <p className="text-gray-400 mb-6">
                  {searchQuery || activeFiltersCount > 0 
                    ? 'Try adjusting your search or filters' 
                    : 'Check back soon for new drops'
                  }
                </p>
                {(searchQuery || activeFiltersCount > 0) && (
                  <button
                    onClick={handleClearFilters}
                    className="bg-[#93d200] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <div className={`grid gap-6 ${getGridClasses()}`}>
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    className={viewMode === 'list' ? 'flex flex-row' : ''}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
