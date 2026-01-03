import { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import type { Film, Language } from '../types/index';

export function ManageFilms() {
  const [films, setFilms] = useState<Film[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    releaseYear: new Date().getFullYear(),
    rentalDuration: 7,
    rentalRate: 3.99,
    length: 90,
    replacementCost: 19.99,
    rating: 'G',
    languageId: 1,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [filmsData, languagesData] = await Promise.all([
        apiService.getAllFilms(),
        apiService.getAllLanguages(),
      ]);
      setFilms(filmsData);
      setLanguages(languagesData);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: isNaN(Number(value)) ? value : Number(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.createFilm(formData);
      alert('Film created successfully!');
      setFormData({
        title: '',
        description: '',
        releaseYear: new Date().getFullYear(),
        rentalDuration: 7,
        rentalRate: 3.99,
        length: 90,
        replacementCost: 19.99,
        rating: 'G',
        languageId: 1,
      });
      loadData();
    } catch (err: any) {
      setError(err.message || 'Failed to create film');
    }
  };

  const handleDelete = async (filmId: number) => {
    if (confirm('Are you sure you want to delete this film?')) {
      try {
        await apiService.deleteFilm(filmId);
        setFilms(films.filter((f) => f.filmId !== filmId));
        alert('Film deleted successfully!');
      } catch (err: any) {
        setError(err.message || 'Failed to delete film');
      }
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
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Manage Films</h1>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Add Film Form */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Add New Film</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="releaseYear"
                placeholder="Release Year"
                value={formData.releaseYear}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="rentalRate"
                placeholder="Rental Rate"
                step="0.01"
                value={formData.rentalRate}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="length"
                placeholder="Length (minutes)"
                value={formData.length}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                name="replacementCost"
                placeholder="Replacement Cost"
                step="0.01"
                value={formData.replacementCost}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>G</option>
                <option>PG</option>
                <option>PG-13</option>
                <option>R</option>
                <option>NC-17</option>
              </select>
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Add Film
            </button>
          </form>
        </div>

        {/* Films List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Year</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Rating</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Rental Rate</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Action</th>
                </tr>
              </thead>
              <tbody>
                {films.map((film) => (
                  <tr key={film.filmId} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{film.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{film.releaseYear}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{film.rating}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">${film.rentalRate.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(film.filmId)}
                        className="text-red-600 hover:text-red-800 font-medium text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
