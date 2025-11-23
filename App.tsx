
import React, { useState, FormEvent } from 'react';
import { getProductRecommendations } from './services/geminiService';
import { ProductRecommendation, SearchState } from './types';
import { ProductCard } from './components/ProductCard';
import { Spinner } from './components/Spinner';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle',
    data: [],
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearchState({ status: 'loading', data: [] });

    try {
      const results = await getProductRecommendations(query);
      setSearchState({ status: 'success', data: results });
    } catch (err) {
      setSearchState({ 
        status: 'error', 
        data: [], 
        error: 'ごめんなさい、おすすめ商品を見つけることができませんでした。もう一度お試しください。' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg flex items-center justify-center text-white font-bold">
              Ai
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">
              Amazon Advisor
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Hero / Search Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            何をお探しですか？
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
            欲しい商品や、利用用途、解決したい悩みを教えてください。<br className="hidden sm:block" />
            AIがAmazonのおすすめ商品をピックアップします。
          </p>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto relative">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="例：在宅勤務で腰が痛くならない椅子が欲しい、予算は2万円以内"
                className="relative w-full bg-white text-gray-900 rounded-xl border-0 px-6 py-4 shadow-sm ring-1 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-orange-500 focus:outline-none text-base resize-none h-32 transition-shadow"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
            </div>
            <button
              type="submit"
              disabled={searchState.status === 'loading' || !query.trim()}
              className="mt-4 w-full sm:w-auto bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {searchState.status === 'loading' ? 'AIが考え中...' : 'おすすめを探す'}
            </button>
          </form>
        </div>

        {/* Content Area */}
        <div className="min-h-[200px]">
          {searchState.status === 'loading' && (
            <div className="py-20 text-center">
              <Spinner />
              <p className="mt-4 text-gray-500 animate-pulse">
                最適な商品を検索しています...
              </p>
            </div>
          )}

          {searchState.status === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-600 max-w-2xl mx-auto">
              <p>{searchState.error}</p>
            </div>
          )}

          {searchState.status === 'success' && searchState.data.length > 0 && (
            <div className="animate-fadeIn">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="text-orange-500">★</span> あなたへのおすすめ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchState.data.map((product, index) => (
                  <ProductCard key={index} product={product} index={index} />
                ))}
              </div>
              <div className="mt-12 text-center text-gray-400 text-sm">
                <p>※Amazonのアソシエイトとして、適格販売により収入を得ています。</p>
              </div>
            </div>
          )}
          
          {searchState.status === 'idle' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto opacity-60 mt-12">
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-2xl mb-2">🎮</div>
                <div className="text-sm font-medium">ゲーム・ホビー</div>
                <div className="text-xs text-gray-500 mt-1">「PS5におすすめのモニター」</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-2xl mb-2">🍳</div>
                <div className="text-sm font-medium">キッチン</div>
                <div className="text-xs text-gray-500 mt-1">「一人暮らし用の時短調理器具」</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-2xl mb-2">🏕️</div>
                <div className="text-sm font-medium">アウトドア</div>
                <div className="text-xs text-gray-500 mt-1">「初心者向けのキャンプセット」</div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
