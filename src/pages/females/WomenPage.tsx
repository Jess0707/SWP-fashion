import { useState, useMemo } from 'react';
import { FaTh, FaList, FaSearch, FaThLarge } from 'react-icons/fa';
import { useProductsByGender } from '../../hooks/useProducts';
import type { ProductFilters } from '../../types/product';
import ProductCard from '../../components/shop/ProductCard';
import ProductFiltersComponent from '../../components/shop/ProductFilters';

const WomenPage = () => {
  const [filters, setFilters] = useState<ProductFilters>({ gender: 'women' });
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4' | 'list'>('grid-3');
  const [showFilters, setShowFilters] = useState(true);

  const combinedFilters = useMemo(() => ({
    ...filters,
    gender: 'women' as const,
    search: searchQuery.trim() || undefined
  }), [filters, searchQuery]);

  const { data: products = [], isLoading, error } = useProductsByGender('women');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (combinedFilters.category) {
      result = result.filter(p => p.category === combinedFilters.category);
    }

    if (combinedFilters.minPrice !== undefined && combinedFilters.maxPrice !== undefined) {
      result = result.filter(p => p.price >= combinedFilters.minPrice! && p.price <= combinedFilters.maxPrice!);
    }

    if (combinedFilters.minRating) {
      result = result.filter(p => p.rating >= combinedFilters.minRating!);
    }

    if (combinedFilters.sizes?.length) {
      result = result.filter(p => 
        p.sizes.some(size => combinedFilters.sizes!.includes(size.value))
      );
    }

    if (combinedFilters.colors?.length) {
      result = result.filter(p => 
        p.colors.some(color => combinedFilters.colors!.includes(color.name))
      );
    }

    if (combinedFilters.inStock) {
      result = result.filter(p => p.inStock);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (combinedFilters.sortBy) {
      switch (combinedFilters.sortBy) {
        case 'price-low':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
        case 'bestseller':
          result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
          break;
      }
    }

    return result;
  }, [products, combinedFilters, searchQuery]);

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
    setFilters({ ...newFilters, gender: 'women' });
  };

  const handleClearFilters = () => {
    setFilters({ gender: 'women' });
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
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="/website/images/home/models-hero/Couple Outfits.png"
          alt="Women's Streetwear"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]">
          <div className="container mx-auto px-4 h-full flex items-center justify-center">
            <div className="text-center space-y-6">
              <h1 className="font-UrbanJungle text-[#eeeeeefd] text-6xl md:text-8xl font-bold">
                WOMEN'S
              </h1>
              <p className="font-oswald text-white text-xl md:text-2xl max-w-2xl mx-auto">
                Fierce streetwear for the queens of the concrete jungle. Style that speaks volumes.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-md mx-auto relative">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search women's products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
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
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                >
                  {showFilters ? 'Hide Filters' : 'Show Filters'}
                </button>
                
                <div className="text-white">
                  <span className="text-gray-400">
                    {isLoading ? 'Loading...' : `${filteredProducts.length} women's products`}
                  </span>
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 text-[#93d200] text-sm">
                      ({activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} applied)
                    </span>
                  )}
                </div>
              </div>

              {/* View Mode Toggles */}
              <div className="flex items-center gap-2 bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid-3')}
                  className={`p-2 rounded transition-colors duration-200 ${
                    viewMode === 'grid-3' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaThLarge className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid-4')}
                  className={`p-2 rounded transition-colors duration-200 ${
                    viewMode === 'grid-4' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaTh className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-[#93d200] text-black' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FaList className="w-4 h-4" />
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
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-white text-lg mb-4">No women's products found</div>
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
                {filteredProducts.map((product) => (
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

export default WomenPage;
