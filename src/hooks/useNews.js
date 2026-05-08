import { useState, useCallback, useEffect } from 'react';
import { fetchBreakingNews, getCachedNews, setCachedNews } from '../services/newsService';
import toast from 'react-hot-toast';

export function useNews() {
  const [articles, setArticles]           = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [searchQuery, setSearchQuery]     = useState('');
  const [sortBy, setSortBy]               = useState('Date');
  const [categoryFilter, setCategoryFilter] = useState(null);

  const loadNews = useCallback(async (isRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      if (!isRefresh) {
        const cached = getCachedNews();
        if (cached && cached.length > 0) {
          setArticles(cached);
          setLoading(false);
          return;
        }
      }

      const data = await fetchBreakingNews(); // never throws — has built-in fallback
      setArticles(data);
      setCachedNews(data);
      if (isRefresh) toast.success('News updated!');
    } catch (err) {
      // Should not reach here due to fallback, but just in case
      console.error('[useNews] unexpected error:', err);
      setError('Failed to load news.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadNews(); }, [loadNews]);

  const filteredArticles = articles
    .filter(a => {
      if (categoryFilter && a.category !== categoryFilter) return false;
      const q = (searchQuery || '').toLowerCase();
      if (!q) return true;
      return (
        a.title?.toLowerCase().includes(q) ||
        a.source?.name?.toLowerCase().includes(q) ||
        a.author?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'Date') return new Date(b.publishedAt) - new Date(a.publishedAt);
      return (a.source?.name || '').localeCompare(b.source?.name || '');
    });

  const refresh     = () => loadNews(true);
  const clearFilter = () => { setCategoryFilter(null); setSearchQuery(''); };

  return {
    articles: filteredArticles,
    rawArticles: articles,
    rawCount: articles.length,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    categoryFilter,
    setCategoryFilter,
    clearFilter,
    refresh,
  };
}
