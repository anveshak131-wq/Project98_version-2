import React, { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ArticleResults from './components/ArticleResults';
import LoadingSpinner from './components/LoadingSpinner';
import { searchArticles } from './services/aiService';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (searchQuery, subject, difficulty) => {
    setLoading(true);
    setError(null);
    setArticles([]);

    try {
      const results = await searchArticles(searchQuery, subject, difficulty);
      setArticles(results);
    } catch (err) {
      setError('Failed to search articles. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              AI Article Finder
            </h1>
            <p className="text-lg text-gray-600">
              Find the perfect academic articles to solve your study problems with AI assistance
            </p>
          </div>

          <SearchForm onSearch={handleSearch} />

          {loading && <LoadingSpinner />}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {articles.length > 0 && <ArticleResults articles={articles} />}
        </div>
      </main>
    </div>
  );
}

export default App;

