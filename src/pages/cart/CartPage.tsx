import { Link } from 'react-router-dom';
import { FaPlus, FaMinus, FaTrash, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import { useCartStore } from '../../store/cartStore';

const CartPage = () => {
  const { 
    items, 
    updateQuantity, 
    removeItem, 
    clearCart,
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
  const shippingCost = totalPrice >= 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08; // 8% tax
  const finalTotal = totalPrice + shippingCost + tax;

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/shop"
            className="text-[#93d200] hover:text-[#7bb600] transition-colors duration-200"
          >
            <FaArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-UrbanJungle text-white text-3xl md:text-4xl font-bold">
            Shopping Cart ({itemCount} items)
          </h1>
        </div>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="text-center py-16">
            <FaShoppingBag className="w-24 h-24 text-gray-600 mx-auto mb-6" />
            <h2 className="text-white text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-400 text-lg mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link
              to="/shop"
              className="bg-[#93d200] text-black px-8 py-3 rounded-lg font-semibold text-lg hover:bg-[#7bb600] transition-colors duration-200"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {/* Clear Cart Button */}
              <div className="flex justify-between items-center">
                <h2 className="text-white text-xl font-semibold">Items in your cart</h2>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-400 transition-colors duration-200 text-sm"
                >
                  Clear Cart
                </button>
              </div>

              {/* Cart Items List */}
              <div className="space-y-6">
                {items.map((item) => (
                  <div 
                    key={`${item.productId}-${item.selectedSize.id}-${item.selectedColor.id}`}
                    className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6"
                  >
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                        <img
                          src={item.product.images[0]?.url}
                          alt={item.product.name}
                          className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg bg-gray-800"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <Link
                              to={`/product/${item.product.id}`}
                              className="text-white hover:text-[#93d200] transition-colors duration-200"
                            >
                              <h3 className="font-semibold text-lg mb-2">
                                {item.product.name}
                              </h3>
                            </Link>
                            <p className="text-gray-400 text-sm mb-1">
                              Brand: {item.product.brand}
                            </p>
                            <div className="flex gap-4 text-gray-400 text-sm">
                              <span>Color: {item.selectedColor.name}</span>
                              <span>Size: {item.selectedSize.value}</span>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeItem(
                              item.productId, 
                              item.selectedSize.id, 
                              item.selectedColor.id
                            )}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                          >
                            <FaTrash className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Price and Quantity Controls */}
                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4">
                            <span className="text-gray-400 text-sm">Quantity:</span>
                            <div className="flex items-center border border-gray-700 rounded-lg">
                              <button
                                onClick={() => handleUpdateQuantity(
                                  item.productId, 
                                  item.selectedSize.id, 
                                  item.selectedColor.id, 
                                  item.quantity - 1
                                )}
                                className="p-2 text-white hover:bg-gray-800 transition-colors duration-200"
                              >
                                <FaMinus className="w-3 h-3" />
                              </button>
                              <span className="px-4 py-2 text-white font-semibold min-w-[3rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateQuantity(
                                  item.productId, 
                                  item.selectedSize.id, 
                                  item.selectedColor.id, 
                                  item.quantity + 1
                                )}
                                className="p-2 text-white hover:bg-gray-800 transition-colors duration-200"
                              >
                                <FaPlus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-gray-400 text-sm">
                              ${item.product.price.toFixed(2)} each
                            </p>
                            <p className="text-[#93d200] font-bold text-xl">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 sticky top-24">
                <h2 className="text-white text-xl font-semibold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span>
                      {shippingCost === 0 ? (
                        <span className="text-[#93d200]">FREE</span>
                      ) : (
                        `$${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-gray-300">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  {totalPrice < 75 && (
                    <div className="text-sm text-[#93d200] bg-[#93d200]/10 p-3 rounded-lg">
                      Add ${(75 - totalPrice).toFixed(2)} more for free shipping!
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-700 pt-4 mb-6">
                  <div className="flex justify-between text-white text-lg font-bold">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="w-full bg-[#93d200] text-black py-3 px-4 rounded-lg font-semibold text-center hover:bg-[#7bb600] transition-colors duration-200 block mb-4"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/shop"
                  className="w-full text-[#93d200] py-3 px-4 rounded-lg font-semibold text-center hover:text-[#7bb600] transition-colors duration-200 block"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
