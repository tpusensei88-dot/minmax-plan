import { useAppStore } from '@/store/useAppStore';
import { computeRates, computeStatus } from '@/lib/status';
import ProgressRing from './ProgressRing';

interface DashboardProps {
  onNavigateToCategory: (categoryId: string, subCategoryId: string) => void;
}

export default function Dashboard({ onNavigateToCategory }: DashboardProps) {
  const { categories } = useAppStore();
  const { total, done, pct } = computeRates(categories);

  // Get all required subcategories that are not purchased
  const uncompletedRequired = categories.flatMap(category =>
    category.subCategories
      .filter(subCategory => subCategory.importance === '必須' && !subCategory.purchased)
      .map(subCategory => ({
        categoryId: category.id,
        categoryName: category.name,
        subCategoryId: subCategory.id,
        subCategoryName: subCategory.name,
        status: computeStatus(subCategory, categories)
      }))
  );

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Overall Progress */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">全体進捗</h2>
        <div className="flex items-center justify-center">
          <ProgressRing percentage={pct} size={120} strokeWidth={8} />
          <div className="ml-8">
            <div className="text-3xl font-bold text-gray-900">{pct}%</div>
            <div className="text-lg text-gray-600">{done} / {total} 完了</div>
            <div className="text-sm text-gray-500">必須アイテム</div>
          </div>
        </div>
      </div>

      {/* Category Progress Rings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">カテゴリ別進捗</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => {
            const categoryRates = computeRates([category]);
            return (
              <div key={category.id} className="text-center">
                <ProgressRing 
                  percentage={categoryRates.pct} 
                  size={80} 
                  strokeWidth={4}
                  className="mx-auto mb-2"
                />
                <div className="text-sm font-medium text-gray-900">{category.name}</div>
                <div className="text-xs text-gray-500">
                  {categoryRates.done}/{categoryRates.total}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Uncompleted Required Items */}
      {uncompletedRequired.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            未達の必須アイテム
            <span className="ml-2 bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded-full">
              {uncompletedRequired.length}
            </span>
          </h2>
          <div className="space-y-3">
            {uncompletedRequired.map((item) => (
              <div
                key={`${item.categoryId}-${item.subCategoryId}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => onNavigateToCategory(item.categoryId, item.subCategoryId)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    item.status === 'URLあり' ? 'bg-blue-500' :
                    item.status === '保留' ? 'bg-yellow-500' :
                    item.status === '兼用' ? 'bg-purple-500' :
                    'bg-gray-300'
                  }`} />
                  <div>
                    <div className="font-medium text-gray-900">{item.subCategoryName}</div>
                    <div className="text-sm text-gray-500">{item.categoryName}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-2xl font-bold text-green-600">{done}</div>
          <div className="text-sm text-gray-600">購入済み必須アイテム</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-2xl font-bold text-red-600">{uncompletedRequired.length}</div>
          <div className="text-sm text-gray-600">未達必須アイテム</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-2xl font-bold text-blue-600">{total}</div>
          <div className="text-sm text-gray-600">必須アイテム総数</div>
        </div>
      </div>
    </div>
  );
}

