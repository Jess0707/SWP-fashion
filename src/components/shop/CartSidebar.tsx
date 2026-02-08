import { Link } from 'react-router-dom';
import { FaTimes, FaPlus, FaMinus, FaShoppingBag, FaTrash } from 'react-icons/fa';
import { useCartStore } from '../../store/cartStore';

const CartSidebar = () => {
  const { 
    items, 
    isOpen, 
    setCartOpen, 
    updateQuantity, 
    removeItem, 
    getTotalPrice, 
    getItemCount 
  } = useCartStore();

  const handleUpdateQuantity = (productId: string, sizeId: string, colorId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId, sizeId, colorId);
    } else {
      updateQuantity(productId, sizeId, colorId, newQuantity);
    }
  };

  const totalPrice = getTotalPrice();
  const itemCount = getItemCount();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={() => setCartOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm sm:max-w-md bg-gray-900 border-l border-gray-800 z-50 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-800">
          <h2 className="font-UrbanJungle text-white text-lg sm:text-xl font-bold">
            <span className="hidden sm:inline">Shopping Cart ({itemCount})</span>
            <span className="sm:hidden">Cart ({itemCount})</span>
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {items.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <FaShoppingBag className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-base sm:text-lg mb-4">Your cart is empty</p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="bg-[#93d200] text-black px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200 text-sm sm:text-base"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {items.map((item) => (
                <div key={`${item.productId}-${item.selectedSize.id}-${item.selectedColor.id}`} className="flex gap-3 sm:gap-4">
                  {/* Product Image */}
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={() => setCartOpen(false)}
                    className="flex-shrink-0"
                  >
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg bg-gray-800"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="text-white hover:text-[#93d200] transition-colors duration-200"
                    >
                      <h3 className="font-semibold text-xs sm:text-sm leading-tight mb-1 truncate">
                        {item.product.name}
                      </h3>
                    </Link>
                    
                    <div className="text-gray-400 text-xs space-y-1">
                      <p>Color: {item.selectedColor.name}</p>
                      <p>Size: {item.selectedSize.value}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-700 rounded">
                        <button
                          onClick={() => handleUpdateQuantity(
                            item.productId, 
                            item.selectedSize.id, 
                            item.selectedColor.id, 
                            item.quantity - 1
                          )}
                          className="p-1 text-white hover:bg-gray-800 transition-colors duration-200"
                        >
                          <FaMinus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </button>
                        <span className="px-2 sm:px-3 py-1 text-white text-xs sm:text-sm min-w-[1.5rem] sm:min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(
                            item.productId, 
                            item.selectedSize.id, 
                            item.selectedColor.id, 
                            item.quantity + 1
                          )}
                          className="p-1 text-white hover:bg-gray-800 transition-colors duration-200"
                        >
                          <FaPlus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-[#93d200] font-semibold text-xs sm:text-sm">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(
                      item.productId, 
                      item.selectedSize.id, 
                      item.selectedColor.id
                    )}
                    className="text-gray-400 hover:text-red-500 transition-colors duration-200 self-start"
                  >
                    <FaTrash className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-800 p-6 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-lg">
              <span className="text-white font-semibold">Subtotal:</span>
              <span className="text-[#93d200] font-bold">${totalPrice.toFixed(2)}</span>
            </div>

            {/* Shipping Note */}
            <p className="text-gray-400 text-sm text-center">
              Shipping calculated at checkout
            </p>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="w-full bg-gray-800 text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-200 block text-center"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="w-full bg-[#93d200] text-black py-3 px-4 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200 block text-center"
              >
                Checkout
              </Link>
            </div>

            {/* Continue Shopping */}
            <Link
              to="/shop"
              onClick={() => setCartOpen(false)}
              className="text-[#93d200] text-sm hover:text-[#7bb600] transition-colors duration-200 block text-center"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
