import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FaStar, 
  FaHeart, 
  FaShoppingBag, 
  FaShare, 
  FaTruck, 
  FaShieldAlt, 
  FaUndo,
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaMinus
} from 'react-icons/fa';
import { useProduct, useProducts } from '../../hooks/useProducts';
import { useCartStore } from '../../store/cartStore';
import type { Size } from '../../types/product';
import type { ProductColor } from '../../types/product';
import ProductCard from '../../components/shop/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id!);
  const { data: allProducts = [] } = useProducts();
  
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');

  const { addItem, isItemInCart } = useCartStore();

  React.useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] || null);
      setSelectedSize(product.sizes.find(size => size.inStock) || null);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [allProducts, product]);

  const availableImages = useMemo(() => {
    if (!product) return [];
    if (!selectedColor) return product.images;
    
    const colorImages = product.images.filter(img => 
      img.colorId === selectedColor.id || !img.colorId
    );
    
    return colorImages.length > 0 ? colorImages : product.images;
  }, [product, selectedColor]);

  const currentImage = availableImages[selectedImageIndex] || availableImages[0];

  const handleAddToCart = () => {
    if (!product || !selectedSize || !selectedColor) return;
    
    addItem(product, selectedSize, selectedColor, quantity);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === availableImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? availableImages.length - 1 : prev - 1
    );
  };

  const canAddToCart = product?.inStock && selectedSize?.inStock && selectedColor;
  const isInCart = product && selectedSize && selectedColor 
    ? isItemInCart(product.id, selectedSize.id, selectedColor.id)
    : false;

  const discountPercentage = product?.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar 
        key={i} 
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-600'}`} 
      />
    ));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#93d200] mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-2xl mb-4">Product not found</h1>
          <Link 
            to="/shop" 
            className="bg-[#93d200] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center text-sm text-gray-400 space-x-2">
            <Link to="/" className="hover:text-[#93d200] transition-colors duration-200">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#93d200] transition-colors duration-200">Shop</Link>
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden">
              {currentImage && (
                <img
                  src={currentImage.url}
                  alt={currentImage.alt}
                  className="w-full h-full object-cover"
                />
              )}
              
              {/* Navigation Arrows */}
              {availableImages.length > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors duration-200"
                  >
                    <FaChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-colors duration-200"
                  >
                    <FaChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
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
              </div>
            </div>

            {/* Thumbnail Images */}
            {availableImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {availableImages.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-gray-900 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                      index === selectedImageIndex 
                        ? 'border-[#93d200]' 
                        : 'border-transparent hover:border-gray-600'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="space-y-6">
            {/* Brand & Category */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#93d200] font-oswald uppercase tracking-wider font-semibold">
                {product.brand}
              </span>
              <span className="text-gray-400 capitalize">
                {product.category.replace('-', ' ')}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="font-UrbanJungle text-white text-3xl md:text-4xl font-bold">
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-white font-semibold">{product.rating}</span>
              </div>
              <span className="text-gray-400">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-[#93d200] font-bold text-3xl">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-xl">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {discountPercentage > 0 && (
                <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                  Save {discountPercentage}%
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="text-gray-300 text-lg leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Color Selection */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold">
                Color: {selectedColor?.name}
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                      selectedColor?.id === color.id
                        ? 'border-[#93d200] scale-110'
                        : 'border-gray-600 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold">
                Size: {selectedSize?.name}
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    disabled={!size.inStock}
                    className={`py-3 px-2 border rounded-lg text-sm font-semibold transition-all duration-200 ${
                      selectedSize?.id === size.id
                        ? 'border-[#93d200] bg-[#93d200] text-black'
                        : size.inStock
                        ? 'border-gray-600 text-white hover:border-[#93d200]'
                        : 'border-gray-800 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {size.value}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
              <h3 className="text-white font-semibold">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-600 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="p-3 text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaMinus className="w-3 h-3" />
                  </button>
                  <span className="px-4 py-3 text-white font-semibold min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= 10}
                    className="p-3 text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaPlus className="w-3 h-3" />
                  </button>
                </div>
                <span className="text-gray-400 text-sm">
                  {product.stockCount} in stock
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                className="flex-1 bg-[#93d200] text-black font-bold py-4 px-6 rounded-lg transition-all duration-200 hover:bg-[#7bb600] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FaShoppingBag className="w-5 h-5" />
                {isInCart ? 'Update Cart' : 'Add to Cart'}
              </button>
              
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 border rounded-lg transition-all duration-200 ${
                  isWishlisted
                    ? 'border-red-500 bg-red-500 text-white'
                    : 'border-gray-600 text-gray-400 hover:border-red-500 hover:text-red-500'
                }`}
              >
                <FaHeart className="w-5 h-5" />
              </button>
              
              <button className="p-4 border border-gray-600 text-gray-400 rounded-lg hover:border-[#93d200] hover:text-[#93d200] transition-all duration-200">
                <FaShare className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-800">
              <div className="flex items-center gap-3 text-gray-300">
                <FaTruck className="w-5 h-5 text-[#93d200]" />
                <span className="text-sm">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FaShieldAlt className="w-5 h-5 text-[#93d200]" />
                <span className="text-sm">Secure Payment</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <FaUndo className="w-5 h-5 text-[#93d200]" />
                <span className="text-sm">30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mb-16">
          <div className="border-b border-gray-800 mb-8">
            <nav className="flex space-x-8">
              {[
                { key: 'description', label: 'Description' },
                { key: 'reviews', label: `Reviews (${product.reviewCount})` },
                { key: 'shipping', label: 'Shipping & Returns' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-1 font-semibold text-sm uppercase tracking-wider transition-colors duration-200 ${
                    activeTab === tab.key
                      ? 'text-[#93d200] border-b-2 border-[#93d200]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="text-gray-300 leading-relaxed">
            {activeTab === 'description' && (
              <div className="space-y-4">
                <p className="text-lg">{product.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h4 className="text-white font-semibold mb-3">Features</h4>
                    <ul className="space-y-2">
                      <li>• Premium quality materials</li>
                      <li>• Modern streetwear design</li>
                      <li>• Comfortable fit</li>
                      <li>• Durable construction</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-3">Care Instructions</h4>
                    <ul className="space-y-2">
                      <li>• Machine wash cold</li>
                      <li>• Do not bleach</li>
                      <li>• Tumble dry low</li>
                      <li>• Iron on low heat</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="text-center py-8">
                  <p className="text-lg">Reviews coming soon!</p>
                  <p className="text-gray-400">Be the first to review this product.</p>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-semibold mb-3">Shipping Information</h4>
                  <ul className="space-y-2">
                    <li>• Free standard shipping on orders over $75</li>
                    <li>• Standard delivery: 3-7 business days</li>
                    <li>• Express delivery: 1-3 business days</li>
                    <li>• International shipping available</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3">Returns & Exchanges</h4>
                  <ul className="space-y-2">
                    <li>• 30-day return policy</li>
                    <li>• Free returns on all orders</li>
                    <li>• Items must be in original condition</li>
                    <li>• Exchange for different size/color available</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-UrbanJungle text-white text-3xl font-bold mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
