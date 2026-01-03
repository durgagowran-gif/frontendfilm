import { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { useApp } from '../context/AppContext';
import type { Film, Language } from '../types/index';

export function Films() {
  const { addToCart } = useApp();
  const [films, setFilms] = useState<Film[]>([]);
  const [filteredFilms, setFilteredFilms] = useState<Film[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    language: '',
    maxPrice: '',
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
      setFilteredFilms(filmsData);
      setLanguages(languagesData);
    } catch (err) {
      setError('Failed to load films');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let results = films;

    if (filters.search) {
      results = results.filter(
        (f) =>
          f.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          f.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.language) {
      results = results.filter((f) => f.language?.languageId === parseInt(filters.language));
    }

    if (filters.maxPrice) {
      results = results.filter((f) => f.rentalRate <= parseFloat(filters.maxPrice));
    }

    setFilteredFilms(results);
  };

  const handleAddToCart = (film: Film) => {
    const rentalDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 7);
    addToCart(film, 1, rentalDate, returnDate);
    alert(`${film.title} added to cart!`);
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Reapply filters with new values
    let results = films;
    if (newFilters.search) {
      results = results.filter(
        (f) =>
          f.title.toLowerCase().includes(newFilters.search.toLowerCase()) ||
          f.description.toLowerCase().includes(newFilters.search.toLowerCase())
      );
    }
    if (newFilters.language) {
      results = results.filter((f) => f.language?.languageId === parseInt(newFilters.language));
    }
    if (newFilters.maxPrice) {
      results = results.filter((f) => f.rentalRate <= parseFloat(newFilters.maxPrice));
    }
    setFilteredFilms(results);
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
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Browse Films</h1>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search films..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={filters.language}
              onChange={(e) => handleFilterChange('language', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Languages</option>
              {languages.map((lang) => (
                <option key={lang.languageId} value={lang.languageId}>
                  {lang.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Films Grid */}
        {filteredFilms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFilms.map((film) => (
              <div key={film.filmId} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{film.title}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {film.rating}
                    </span>
                  </div>

                  <div className="flex gap-2 mb-3 text-sm text-gray-600">
                    <span>{film.releaseYear}</span>
                    <span>•</span>
                    <span>{film.length} min</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{film.description}</p>

                  <div className="mb-4">
                    {film.language && (
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Language:</span> {film.language.name}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">${film.rentalRate.toFixed(2)}</span>
                    <button
                      onClick={() => handleAddToCart(film)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No films found</p>
          </div>
        )}
      </div>
    </div>
  );
}
