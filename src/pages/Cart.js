import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = ({ cart, clearCart }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  // Calculate Total
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  // Handle Order Submission
  const handleOrder = (e) => {
    e.preventDefault();
    
    // 1. Clear the cart
    clearCart();
    
    // 2. Show success message
    alert("✅ Order Placed Successfully! Your food is on the way.");
    
    // 3. Redirect to Home
    navigate('/');
  };

  return (
    <div className="pt-32 min-h-screen bg-gray-100 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Your Order</h2>

        {/* EMPTY CART STATE */}
        {cart.length === 0 ? (
          <div className="text-center">
            <p className="text-xl mb-4">Your cart is empty.</p>
            <Link to="/menu">
              <button className="bg-primary text-white px-6 py-2 rounded">Go to Menu</button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* LEFT SIDE: Cart Items */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">Items</h3>
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center border-b py-4">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div>
                      <h4 className="font-bold">{item.name}</h4>
                      <p className="text-gray-600">${item.price}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="mt-4 text-right">
                <h3 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h3>
              </div>
            </div>

            {/* RIGHT SIDE: Checkout Form */}
            <div className="bg-white p-6 rounded-lg shadow-md h-fit">
              {!showCheckout ? (
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-4">Ready to eat?</h3>
                  <button 
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 transition">
                    Proceed to Checkout
                  </button>
                </div>
              ) : (
                <form onSubmit={handleOrder}>
                  <h3 className="text-xl font-bold mb-4">Delivery Details</h3>
                  
                  <input required type="text" placeholder="Full Name" className="w-full p-2 mb-3 border rounded" />
                  <input required type="text" placeholder="Address" className="w-full p-2 mb-3 border rounded" />
                  <input required type="text" placeholder="Phone Number" className="w-full p-2 mb-3 border rounded" />
                  
                  <div className="mb-4">
                    <h4 className="font-bold mb-2">Payment Method</h4>
                    {/* CHANGED: Fixed Input for Cash on Delivery */}
                    <input 
                      type="text" 
                      value="Cash on Delivery" 
                      readOnly 
                      className="w-full p-2 border rounded bg-gray-200 text-gray-600 cursor-not-allowed" 
                    />
                  </div>

                  <button className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-orange-700 transition">
                    Confirm Order ($ {total.toFixed(2)})
                  </button>
                  
                  <button 
                    type="button" 
                    onClick={() => setShowCheckout(false)}
                    className="w-full mt-2 text-gray-500 hover:text-black text-sm">
                    Cancel
                  </button>
                </form>
              )}
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;