import React, { useState } from 'react';
import { useNews } from '../hooks/useNews';
import { Search, ChevronDown, ChevronUp, ExternalLink, RefreshCw, AlertCircle, Filter } from 'lucide-react';
import NewsDistributionChart from './NewsDistributionChart';

export default function NewsSection({ theme }) {
  const { 
    articles, 
    rawArticles,
    loading, 
    error, 
    searchQuery, 
    setSearchQuery, 
    sortBy, 
    setSortBy, 
    categoryFilter,
    setCategoryFilter,
    clearFilter,
    refresh 
  } = useNews();

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (error) {
    return (
      <div className={`p-8 flex flex-col items-center justify-center text-center rounded-xl border ${
        theme === 'light' ? 'bg-red-50 border-red-100 text-red-900' : 'bg-red-950/20 border-red-900 text-red-200'
      }`}>
        <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
        <p className="font-bold mb-2">{error}</p>
        <button 
          onClick={refresh}
          className="px-4 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-all"
        >
          Retry Loading
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* News List Main Card */}
      <div className={`lg:col-span-3 rounded-2xl shadow-sm border overflow-hidden flex flex-col transition-all ${
        theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
      }`}>
        {/* Section Header */}
        <div className={`p-4 border-b flex items-center justify-between ${
          theme === 'light' ? 'border-cream-100' : 'border-slate-800'
        }`}>
          <div className="flex items-center gap-3">
            <h2 className={`text-base font-black uppercase tracking-tight ${theme === 'light' ? 'text-navy-900' : 'text-blue-400'}`}>Breaking News</h2>
            {categoryFilter && (
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                theme === 'light' ? 'bg-coral-50 text-coral-600 border-coral-100' : 'bg-coral-950/30 text-coral-400 border-coral-900'
              }`}>
                <Filter className="w-2.5 h-2.5" />
                {categoryFilter}
              </div>
            )}
          </div>
          <button 
            onClick={refresh}
            disabled={loading}
            className={`flex items-center gap-1.5 px-3 py-1 border rounded-lg text-[10px] font-bold uppercase transition-all disabled:opacity-50 ${
              theme === 'light' ? 'bg-white border-coral-500 text-coral-500 hover:bg-coral-50' : 'bg-transparent border-coral-500 text-coral-500 hover:bg-coral-500/10'
            }`}
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Toolbar: Search and Sort */}
        <div className={`p-3 border-b flex flex-col md:flex-row gap-2 ${
          theme === 'light' ? 'border-cream-100 bg-cream-50/20' : 'border-slate-800 bg-slate-950/20'
        }`}>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text"
              placeholder="Search title, source, author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-8 pr-4 py-1.5 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-coral-500/20 transition-all ${
                theme === 'light' ? 'bg-white border-cream-400 text-navy-900' : 'bg-slate-900 border-slate-800 text-cream-100'
              }`}
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3 py-1.5 border rounded-xl text-[10px] font-bold uppercase focus:outline-none focus:ring-2 focus:ring-coral-500/20 ${
                theme === 'light' ? 'bg-white border-cream-400 text-navy-900' : 'bg-slate-900 border-slate-800 text-cream-100'
              }`}
            >
              <option value="Date">By Date</option>
              <option value="Source">By Source</option>
            </select>
            {(categoryFilter || searchQuery) && (
              <button 
                onClick={clearFilter}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all ${
                  theme === 'light' ? 'bg-cream-100 text-navy-900 hover:bg-cream-200' : 'bg-slate-800 text-cream-100 hover:bg-slate-700'
                }`}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* News List */}
        <div className={`divide-y overflow-y-auto max-h-[500px] custom-scrollbar ${
          theme === 'light' ? 'divide-cream-100' : 'divide-slate-800'
        }`}>
          {loading && articles.length === 0 ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-3 flex gap-3 animate-pulse">
                <div className={`w-12 h-12 rounded-lg flex-shrink-0 ${theme === 'light' ? 'bg-cream-200' : 'bg-slate-800'}`} />
                <div className="flex-1 space-y-1.5">
                  <div className={`h-3 rounded w-3/4 ${theme === 'light' ? 'bg-cream-200' : 'bg-slate-800'}`} />
                  <div className={`h-2 rounded w-1/2 ${theme === 'light' ? 'bg-cream-100' : 'bg-slate-900'}`} />
                </div>
              </div>
            ))
          ) : articles.length > 0 ? (
            articles.map((article, index) => (
              <div key={index} className={`group transition-all ${
                theme === 'light' ? 'hover:bg-cream-50/30' : 'hover:bg-slate-950/30'
              }`}>
                <div 
                  className="p-3 flex items-center gap-3 cursor-pointer"
                  onClick={() => toggleExpand(index)}
                >
                  <div className={`w-12 h-12 rounded-lg overflow-hidden border flex-shrink-0 transition-all ${
                    theme === 'light' ? 'bg-cream-100 border-cream-400' : 'bg-slate-800 border-slate-700'
                  }`}>
                    {article.urlToImage ? (
                      <img src={article.urlToImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-lg">📰</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="flex-shrink-0 w-4 h-4 bg-coral-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                        {index + 1}
                      </span>
                      <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tight">
                        {article.category} · {new Date(article.publishedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <h3 className={`text-xs font-black uppercase leading-snug line-clamp-2 transition-colors ${
                      theme === 'light' ? 'text-navy-900 group-hover:text-blue-700' : 'text-cream-100 group-hover:text-blue-400'
                    }`}>
                      {article.title}
                    </h3>
                  </div>
                  <button className={`p-1 rounded-lg transition-all ${
                    theme === 'light' ? 'bg-cream-50 text-slate-400 hover:bg-cream-100' : 'bg-slate-800 text-slate-500 hover:bg-slate-700'
                  }`}>
                    {expandedId === index ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {expandedId === index && (
                  <div className="px-3 pb-3 pl-18 animate-fade-in border-t border-cream-50/50 mt-1 pt-2">
                    <div className="space-y-1.5 text-[11px]">
                      <p className={`font-bold uppercase tracking-tighter ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>
                        Source: <span className="font-normal text-slate-500 normal-case">{article.source?.name || 'Unknown'}</span>
                      </p>
                      {article.author && (
                        <p className={`font-bold uppercase tracking-tighter ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>
                          Author: <span className="font-normal text-slate-500 normal-case">{article.author}</span>
                        </p>
                      )}
                      <p className="text-slate-400 leading-relaxed italic line-clamp-3">
                        {article.description || 'No description available.'}
                      </p>
                      <a 
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 bg-navy-900 text-white rounded-lg text-[10px] font-bold uppercase hover:bg-navy-800 transition-all mt-1"
                      >
                        Read More <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500 italic text-xs">
              No articles found matching your criteria.
            </div>
          )}
        </div>
      </div>

      {/* Distribution Chart Sidebar */}
      <div className="lg:col-span-1 h-full">
        <NewsDistributionChart 
          rawArticles={rawArticles} 
          currentFilter={categoryFilter}
          onFilter={setCategoryFilter}
          onClear={clearFilter}
          theme={theme}
        />
      </div>
    </div>
  );
}
