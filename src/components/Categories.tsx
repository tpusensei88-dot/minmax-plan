import { useAppStore } from '@/store/useAppStore';
import CategoryCard from './CategoryCard';

export default function Categories() {
  const { categories } = useAppStore();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">カテゴリ管理</h2>
        <p className="text-gray-600">
          各カテゴリをクリックして展開し、小カテゴリの詳細を管理できます。
        </p>
      </div>

      <div className="space-y-6">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            allCategories={categories}
          />
        ))}
      </div>
    </div>
  );
}

