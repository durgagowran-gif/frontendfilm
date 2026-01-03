import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import type { Rental } from '../types/index';

export function Rentals() {
  const { user } = useApp();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      loadRentals();
    }
  }, [user]);

  const loadRentals = async () => {
    try {
      setLoading(true);
      const data = await apiService.getRentalsByCustomer(user!.id);
      setRentals(data);
    } catch (err) {
      setError('Failed to load rentals');
    } finally {
      setLoading(false);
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
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Rental History</h1>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {rentals.length > 0 ? (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Film</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Rental Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Return Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rentals.map((rental) => (
                    <tr key={rental.rentalId} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800">
                        {rental.film?.title || 'Unknown'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        {new Date(rental.rentalDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        {new Date(rental.returnDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            new Date(rental.returnDate) > new Date()
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {new Date(rental.returnDate) > new Date() ? 'Active' : 'Returned'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No rental history</p>
          </div>
        )}
      </div>
    </div>
  );
}
