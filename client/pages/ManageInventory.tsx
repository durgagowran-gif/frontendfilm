import { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import type { Inventory } from '../types/index';

export function ManageInventory() {
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    filmId: '',
    storeId: '1',
    quantity: '5',
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const data = await apiService.getInventoryByStore(1);
      setInventories(data);
    } catch (err) {
      setError('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.createInventory({
        filmId: parseInt(formData.filmId),
        storeId: parseInt(formData.storeId),
        quantity: parseInt(formData.quantity),
      });
      alert('Inventory added successfully!');
      setFormData({ filmId: '', storeId: '1', quantity: '5' });
      loadInventory();
    } catch (err: any) {
      setError(err.message || 'Failed to add inventory');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Manage Inventory</h1>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Add Inventory Form */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Add Stock</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="number"
                name="filmId"
                placeholder="Film ID"
                value={formData.filmId}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="storeId"
                placeholder="Store ID"
                value={formData.storeId}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Add Stock
            </button>
          </form>
        </div>

        {/* Inventory List */}
        {inventories.length > 0 ? (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Film ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Store ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {inventories.map((item) => (
                    <tr key={item.inventoryId} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800">{item.filmId}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{item.storeId}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-800">{item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No inventory items</p>
          </div>
        )}
      </div>
    </div>
  );
}
