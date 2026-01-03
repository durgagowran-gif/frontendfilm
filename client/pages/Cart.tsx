import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';

export function Cart() {
  const { cart, removeFromCart, updateCartQuantity, clearCart, getCartTotal, user } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const total = getCartTotal();

  const handleCheckout = async () => {
    if (!user || cart.length === 0) {
      setError('Cart is empty or user not logged in');
      return;
    }

    setLoading(true);
    try {
      // Create rental for each item
      for (const item of cart) {
        await apiService.createRental({
          inventoryId: 0,
          customerId: user.id,
          rentalDate: item.rentalDate.toISOString().split('T')[0],
          returnDate: item.returnDate.toISOString().split('T')[0],
        });
      }
      clearCart();
      alert('Rental created successfully!');
      // Redirect would happen in parent component
    } catch (err: any) {
      setError(err.message || 'Failed to create rental');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
          <p className="text-gray-600">Add films to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Film</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Daily</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Days</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Qty</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Total</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      const days = Math.ceil(
                        (item.returnDate.getTime() - item.rentalDate.getTime()) / (1000 * 60 * 60 * 24)
                      );
                      const itemTotal = item.film.rentalRate * days * item.quantity;

                      return (
                        <tr key={item.film.filmId} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-800">{item.film.title}</td>
                          <td className="px-6 py-4 text-sm text-gray-800">
                            ${item.film.rentalRate.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-800">{days}</td>
                          <td className="px-6 py-4">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateCartQuantity(item.film.filmId, parseInt(e.target.value))
                              }
                              className="w-16 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                            ${itemTotal.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => removeFromCart(item.film.filmId)}
                              className="text-red-600 hover:text-red-800 font-medium text-sm"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax:</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-semibold text-gray-800">
                <span>Total:</span>
                <span>${(total * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Proceed to Checkout'}
            </button>

            <button
              onClick={() => window.history.back()}
              className="w-full mt-4 border border-gray-300 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
