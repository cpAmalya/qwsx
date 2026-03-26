
import React, { useState } from 'react';
import { CreditCard, Truck, ShieldCheck, CheckCircle, Package, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CheckoutProps {
  cartItems: CartItem[];
  onClearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cartItems, onClearCart }) => {
  const [step, setStep] = useState(1);
  const [isFinished, setIsFinished] = useState(false);
  
  // Controlled form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 1500 ? 0 : 100;
  const total = subtotal + shipping;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else {
      onClearCart();
      setIsFinished(true);
    }
  };

  const handleCompletePurchase = () => {
    onClearCart();
    setIsFinished(true);
  };

  if (isFinished) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center animate-in zoom-in duration-700">
        <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-200">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 mb-10 text-lg">Thank you for your purchase. We've sent a detailed confirmation to your email. Your hobby gear is being packed with care.</p>
        <div className="flex flex-col space-y-4">
           <Link to="/" className="bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">Continue Shopping</Link>
           <button className="text-indigo-600 font-bold hover:underline">Track My Order</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-center mb-12">
        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>1</div>
          <div className={`w-12 h-0.5 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-100'}`}></div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>2</div>
          <div className={`w-12 h-0.5 ${step >= 3 ? 'bg-indigo-600' : 'bg-gray-100'}`}></div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>3</div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] premium-shadow border border-gray-100 overflow-hidden relative">
        <div className="p-8 md:p-12 relative z-10">
          {step === 1 && (
            <form onSubmit={handleNext} className="animate-in fade-in duration-500 space-y-8">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center">
                  <Truck className="w-6 h-6 mr-3 text-indigo-600" />
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last Name" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  <input required name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 md:col-span-2 text-gray-900" />
                  <div className="relative md:col-span-2">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                    <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="Mobile Number" className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  </div>
                  <input required name="address" value={formData.address} onChange={handleInputChange} placeholder="Address" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 md:col-span-2 text-gray-900" />
                  <input required name="city" value={formData.city} onChange={handleInputChange} placeholder="City" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  <input required name="postalCode" value={formData.postalCode} onChange={handleInputChange} placeholder="Postal Code" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">Next: Payment Details</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext} className="animate-in fade-in duration-500 space-y-8">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center">
                  <CreditCard className="w-6 h-6 mr-3 text-indigo-600" />
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <div className="p-4 border-2 border-indigo-600 bg-indigo-50 rounded-xl flex justify-between items-center cursor-pointer">
                    <span className="font-bold text-gray-900">Credit / Debit Card</span>
                    <div className="flex space-x-2">
                       <ShieldCheck className="w-5 h-5 text-indigo-600" />
                    </div>
                  </div>
                  <input required name="cardName" value={formData.cardName} onChange={handleInputChange} placeholder="Cardholder Name" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  <div className="relative">
                    <input required name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} placeholder="Card Number" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required name="expiry" value={formData.expiry} onChange={handleInputChange} placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                    <input required name="cvc" value={formData.cvc} onChange={handleInputChange} placeholder="CVC" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-gray-900" />
                  </div>
                </div>
              </div>
              <div className="flex space-x-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">Next: Final Review</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="animate-in fade-in duration-500 space-y-8">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center">
                  <Package className="w-6 h-6 mr-3 text-indigo-600" />
                  Review & Confirm
                </h2>
                <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
                   <div className="flex justify-between font-medium">
                      <span className="text-gray-500">Items ({cartItems.length})</span>
                      <span className="text-gray-900 font-bold">${subtotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between font-medium">
                      <span className="text-gray-500">Shipping</span>
                      <span className={`font-bold ${shipping === 0 ? 'text-green-600' : 'text-indigo-600'}`}>
                        {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                      </span>
                   </div>
                   <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                      <span className="text-xl font-black text-gray-900">Total</span>
                      <span className="text-3xl font-black text-indigo-600">${total.toFixed(2)}</span>
                   </div>
                </div>
              </div>
              <div className="flex space-x-4">
                <button onClick={() => setStep(2)} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                <button onClick={handleCompletePurchase} className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">Complete Purchase</button>
              </div>
              <p className="text-center text-xs text-gray-400">By clicking Complete Purchase, you agree to ScaleCraze terms of service.</p>
            </div>
          )}
        </div>
        
        {/* Decorative elements with pointer-events-none to prevent blocking inputs */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default Checkout;
