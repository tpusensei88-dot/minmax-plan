import { useState } from 'react';
import { Category } from '@/types';
import { computeRates } from '@/lib/status';
import ProgressRing from './ProgressRing';
import SubCategoryRow from './SubCategoryRow';

interface CategoryCardProps {
  category: Category;
  allCategories: Category[];
}

export default function CategoryCard({ category, allCategories }: CategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const { total, done, pct } = computeRates([category]);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Category Header */}
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {category.name}
            </h2>
            <span className="text-sm text-gray-500">
              {done}/{total} 完了
            </span>
          </div>
          
          <div className="flex items-center space-x-3">
            <ProgressRing percentage={pct} size={50} strokeWidth={3} />
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{pct}%</div>
              <div className="text-xs text-gray-500">達成率</div>
            </div>
            <div className="text-gray-400">
              {isExpanded ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SubCategories */}
      {isExpanded && (
        <div className="border-t border-gray-200 p-4 space-y-4">
          {category.subCategories.map((subCategory) => (
            <SubCategoryRow
              key={subCategory.id}
              categoryId={category.id}
              subCategory={subCategory}
              allCategories={allCategories}
            />
          ))}
        </div>
      )}
    </div>
  );
}

