
import React from 'react';
import { ProductRecommendation } from '../types';
import { AFFILIATE_TAG, AMAZON_BASE_URL } from '../constants';

interface ProductCardProps {
  product: ProductRecommendation;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  // Construct the Amazon Search URL with the affiliate tag
  const searchUrl = `${AMAZON_BASE_URL}?k=${encodeURIComponent(product.searchKeyword)}&tag=${AFFILIATE_TAG}`;
  
  return (
    <div 
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full group/card"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-800 leading-tight mb-2">
            {product.name}
          </h3>
          <p className="text-2xl font-bold text-gray-900">
            {product.price}
          </p>
        </div>

        <div className="bg-orange-50 text-orange-800 px-3 py-1.5 rounded-md text-xs font-semibold inline-block self-start mb-4 border border-orange-100">
          おすすめ理由
        </div>
        
        <p className="text-gray-600 text-sm mb-4 italic">
          "{product.reason}"
        </p>

        <div className="mt-auto">
          <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-4">
            {product.description}
          </p>
          
          <a 
            href={searchUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full bg-[#FF9900] hover:bg-[#ffad33] text-white text-center font-bold py-3 px-4 rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            Amazonで見る
          </a>
          <p className="text-[10px] text-gray-400 text-center mt-2">
            ※Amazon検索ページへ移動します
          </p>
        </div>
      </div>
    </div>
  );
};