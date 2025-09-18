import { SubCategory, Category, ItemStatus, ProgressRate, DuplicateInfo } from '@/types';

export const normalizeUrl = (url: string): string => {
  return url
    .trim()
    .toLowerCase()
    .replace(/\/$/, '')
    .replace(/(\?|&)utm_[^=]+=[^&]*/g, '');
};

export function computeStatus(subCategory: SubCategory, allCategories: Category[]): ItemStatus {
  const hasUrl = subCategory.urls.length > 0;
  
  if (subCategory.purchased) return "購入済";
  
  if (hasUrl) {
    const normalizedUrls = new Set(subCategory.urls.map(normalizeUrl));
    const isDuplicated = allCategories.some(category =>
      category.subCategories.some(sc =>
        sc !== subCategory && sc.urls.some(url => normalizedUrls.has(normalizeUrl(url)))
      )
    );
    
    if (isDuplicated) return "兼用";
  }
  
  if (subCategory.onHold) return "保留";
  if (hasUrl) return "URLあり";
  return "未";
}

export function computeRates(categories: Category[]): ProgressRate {
  const required = categories.flatMap(c => c.subCategories)
    .filter(sc => sc.importance === "必須");
  const done = required.filter(sc => sc.purchased);
  const total = required.length;
  const pct = total ? Math.round((done.length / total) * 100) : 0;
  
  return { total, done: done.length, pct };
}

export function getDuplicateInfo(subCategory: SubCategory, allCategories: Category[]): DuplicateInfo[] {
  if (!subCategory.urls.length) return [];
  
  const normalizedUrls = new Set(subCategory.urls.map(normalizeUrl));
  const duplicates: DuplicateInfo[] = [];
  
  allCategories.forEach(category => {
    category.subCategories.forEach(sc => {
      if (sc !== subCategory && sc.urls.some(url => normalizedUrls.has(normalizeUrl(url)))) {
        duplicates.push({
          categoryName: category.name,
          subCategoryName: sc.name
        });
      }
    });
  });
  
  return duplicates;
}

export function getStatusColor(status: ItemStatus): string {
  switch (status) {
    case "購入済": return "bg-green-500";
    case "兼用": return "bg-purple-500";
    case "保留": return "bg-yellow-500";
    case "URLあり": return "bg-blue-500";
    case "未": return "bg-gray-300";
    default: return "bg-gray-300";
  }
}

export function getImportanceColor(importance: string): string {
  switch (importance) {
    case "必須": return "bg-red-500 text-white";
    case "準必須": return "bg-blue-500 text-white";
    case "選択": return "bg-gray-500 text-white";
    default: return "bg-gray-500 text-white";
  }
}

