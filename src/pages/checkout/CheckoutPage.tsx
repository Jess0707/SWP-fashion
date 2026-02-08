import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaLock, FaCreditCard, FaTruck, FaCheck } from 'react-icons/fa';
import { useCartStore } from '../../store/cartStore';

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardName: string;
}

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, getItemCount, clearCart } = useCartStore();
  
  const [currentStep, setCurrentStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });

  const totalPrice = getTotalPrice();
  const itemCount = getItemCount();
  const shippingCost = totalPrice >= 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shippingCost + tax;

  React.useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    clearCart();
    setIsProcessing(false);
    
    alert('Order placed successfully! Thank you for your purchase.');
    navigate('/shop');
  };

  const validateShippingForm = () => {
    return formData.email && formData.firstName && formData.lastName && 
           formData.address && formData.city && formData.state && 
           formData.zipCode && formData.phone;
  };

  const validatePaymentForm = () => {
    return formData.cardNumber && formData.expiryDate && 
           formData.cvv && formData.cardName;
  };

  const steps = [
    { key: 'shipping', label: 'Shipping', icon: FaTruck },
    { key: 'payment', label: 'Payment', icon: FaCreditCard },
    { key: 'review', label: 'Review', icon: FaCheck },
  ];

  if (items.length === 0) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/cart"
            className="text-[#93d200] hover:text-[#7bb600] transition-colors duration-200"
          >
            <FaArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-UrbanJungle text-white text-3xl md:text-4xl font-bold">
            Checkout
          </h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <React.Fragment key={step.key}>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                  currentStep === step.key 
                    ? 'border-[#93d200] bg-[#93d200] text-black' 
                    : steps.findIndex(s => s.key === currentStep) > index
                    ? 'border-[#93d200] bg-[#93d200] text-black'
                    : 'border-gray-600 text-gray-400'
                }`}>
                  <step.icon className="w-4 h-4" />
                </div>
                <span className={`ml-2 text-sm font-semibold ${
                  currentStep === step.key || steps.findIndex(s => s.key === currentStep) > index
                    ? 'text-[#93d200]' 
                    : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-px w-16 mx-4 ${
                  steps.findIndex(s => s.key === currentStep) > index
                    ? 'bg-[#93d200]' 
                    : 'bg-gray-600'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping Information */}
              {currentStep === 'shipping' && (
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6">
                  <h2 className="text-white text-xl font-semibold mb-6 flex items-center gap-2">
                    <FaTruck className="w-5 h-5 text-[#93d200]" />
                    Shipping Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                        placeholder="your@email.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                        placeholder="Street address"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end mt-6">
                    <button
                      type="button"
                      onClick={() => setCurrentStep('payment')}
                      disabled={!validateShippingForm()}
                      className="bg-[#93d200] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {/* Payment Information */}
              {currentStep === 'payment' && (
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6">
                  <h2 className="text-white text-xl font-semibold mb-6 flex items-center gap-2">
                    <FaLock className="w-5 h-5 text-[#93d200]" />
                    Payment Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        required
                        placeholder="123"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 text-sm font-semibold mb-2">
                        Name on Card *
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#93d200] focus:ring-2 focus:ring-[#93d200]/20"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-between mt-6">
                    <button
                      type="button"
                      onClick={() => setCurrentStep('shipping')}
                      className="text-[#93d200] px-6 py-3 rounded-lg font-semibold hover:text-[#7bb600] transition-colors duration-200"
                    >
                      Back to Shipping
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep('review')}
                      disabled={!validatePaymentForm()}
                      className="bg-[#93d200] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Review Order
                    </button>
                  </div>
                </div>
              )}

              {/* Order Review */}
              {currentStep === 'review' && (
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6">
                  <h2 className="text-white text-xl font-semibold mb-6 flex items-center gap-2">
                    <FaCheck className="w-5 h-5 text-[#93d200]" />
                    Review Your Order
                  </h2>
                  
                  {/* Shipping Address */}
                  <div className="mb-6">
                    <h3 className="text-white font-semibold mb-2">Shipping Address</h3>
                    <div className="text-gray-300 text-sm">
                      <p>{formData.firstName} {formData.lastName}</p>
                      <p>{formData.address}</p>
                      <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                      <p>{formData.phone}</p>
                    </div>
                  </div>
                  
                  {/* Payment Method */}
                  <div className="mb-6">
                    <h3 className="text-white font-semibold mb-2">Payment Method</h3>
                    <div className="text-gray-300 text-sm">
                      <p>Card ending in {formData.cardNumber.slice(-4)}</p>
                      <p>{formData.cardName}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep('payment')}
                      className="text-[#93d200] px-6 py-3 rounded-lg font-semibold hover:text-[#7bb600] transition-colors duration-200"
                    >
                      Back to Payment
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="bg-[#93d200] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#7bb600] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <FaLock className="w-4 h-4" />
                          Place Order
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 sticky top-24">
              <h2 className="text-white text-xl font-semibold mb-6">Order Summary</h2>
              
              {/* Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.selectedSize.id}-${item.selectedColor.id}`} className="flex gap-3">
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg bg-gray-800"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white text-sm font-semibold truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-gray-400 text-xs">
                        {item.selectedColor.name} • {item.selectedSize.value} • Qty {item.quantity}
                      </p>
                      <p className="text-[#93d200] text-sm font-semibold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="space-y-3 mb-6 border-t border-gray-700 pt-4">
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
              </div>

              <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between text-white text-lg font-bold">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
