import React from "react";
import { useCart } from "./CartContext";
import { Plus, Minus, Trash2 } from "lucide-react";


function CartPage() {
  const { cart, removeFromCart, updateCartItem } = useCart();

  // ✅ Calculate Total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">🛒 Shopping Cart</h1>


      {cart.length === 0 ? (
         <div className="text-center mt-10">
               <h1 className="text-gray-600 text-lg">Your Cart is Empty.</h1>
               <p className="text-gray-500 text-sm mt-2">Add Some Product!</p>
        </div>
        ) : (
          <>
          {/* Cart Items */}
          <div className="space-y-6 max-w-4xl mx-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between hover:shadow-lg transition duration-300"
              >
                {/* Product Image */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain rounded-lg bg-gray-100 p-2"
                  />

                  {/* Product Info */}
                  <div>
                    <h2 className="font-semibold text-lg text-gray-800 line-clamp-2">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                      Unit Price: ${item.price.toFixed(2)}
                    </p>
                    {/* Subtotal = unit price × quantity */}
                    <p className="text-gray-700 font-semibold mt-1 text-lg">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Controls (Quantity + Remove) */}
                <div className="flex items-center justify-between sm:justify-end gap-6 mt-4 sm:mt-0">
                  {/* Quantity */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateCartItem(item.id, item.quantity - 1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4 text-gray-700" />
                    </button>

                    <span className="font-bold text-gray-800 w-6 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateCartItem(item.id, item.quantity + 1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 bg-red-100 rounded-full hover:bg-red-200 transition"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Summary */}
          <div className="mt-12 flex justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
              <h2 className="text-xl font-semibold text-gray-700 mb-3">
                Total Amount:
              </h2>
              <p className="text-3xl font-bold text-gray-800 mb-6">
                ${total.toFixed(2)}
              </p>
              <button className="w-full py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 font-semibold shadow-md transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

export default CartPage;