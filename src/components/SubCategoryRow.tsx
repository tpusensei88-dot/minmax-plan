import { useState } from 'react';
import { SubCategory, Category } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { computeStatus, getStatusColor, getImportanceColor, getDuplicateInfo } from '@/lib/status';

interface SubCategoryRowProps {
  categoryId: string;
  subCategory: SubCategory;
  allCategories: Category[];
}

export default function SubCategoryRow({ categoryId, subCategory, allCategories }: SubCategoryRowProps) {
  const { 
    addUrl, 
    removeUrl, 
    togglePurchased, 
    toggleOnHold, 
    updateMemo, 
    addTag, 
    removeTag 
  } = useAppStore();

  const [newUrl, setNewUrl] = useState('');
  const [newTag, setNewTag] = useState('');
  const [showDuplicateInfo, setShowDuplicateInfo] = useState(false);

  const status = computeStatus(subCategory, allCategories);
  const duplicateInfo = getDuplicateInfo(subCategory, allCategories);

  const handleAddUrl = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newUrl.trim()) {
      addUrl(categoryId, subCategory.id, newUrl.trim());
      setNewUrl('');
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTag.trim()) {
      addTag(categoryId, subCategory.id, newTag.trim());
      setNewTag('');
    }
  };

  return (
    <div id={`${categoryId}-${subCategory.id}`} className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          {/* Status Dot */}
          <div className={`w-3 h-3 rounded-full ${getStatusColor(status)}`} />
          
          {/* Name and Importance Badge */}
          <div className="flex items-center space-x-2">
            <h3 className="font-medium text-gray-900">{subCategory.name}</h3>
            <span className={`px-2 py-1 text-xs rounded-full ${getImportanceColor(subCategory.importance)}`}>
              {subCategory.importance}
            </span>
            {status === '兼用' && (
              <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                兼用
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <label className="flex items-center space-x-1 text-sm">
            <input
              type="checkbox"
              checked={subCategory.purchased}
              onChange={() => togglePurchased(categoryId, subCategory.id)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span>購入済</span>
          </label>
          
          <label className="flex items-center space-x-1 text-sm">
            <input
              type="checkbox"
              checked={subCategory.onHold || false}
              onChange={() => toggleOnHold(categoryId, subCategory.id)}
              className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
            />
            <span>保留</span>
          </label>
        </div>
      </div>

      {/* URLs */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-2">URL</label>
        <div className="space-y-2">
          {subCategory.urls.map((url, index) => (
            <div key={index} className="flex items-center space-x-2">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-sm text-blue-600 hover:text-blue-800 truncate"
              >
                {url}
              </a>
              <button
                onClick={() => removeUrl(categoryId, subCategory.id, index)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                削除
              </button>
            </div>
          ))}
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            onKeyDown={handleAddUrl}
            placeholder="URLを入力してEnterで追加"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Tags */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-2">タグ</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {subCategory.tags?.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800"
            >
              {tag}
              <button
                onClick={() => removeTag(categoryId, subCategory.id, index)}
                className="ml-1 text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyDown={handleAddTag}
          placeholder="タグを入力してEnterで追加"
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Memo */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">メモ</label>
        <textarea
          value={subCategory.memo || ''}
          onChange={(e) => updateMemo(categoryId, subCategory.id, e.target.value)}
          placeholder="メモを入力..."
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Duplicate Info Tooltip */}
      {status === '兼用' && duplicateInfo.length > 0 && (
        <div className="mt-2">
          <button
            onClick={() => setShowDuplicateInfo(!showDuplicateInfo)}
            className="text-xs text-purple-600 hover:text-purple-800"
          >
            {showDuplicateInfo ? '兼用情報を隠す' : '兼用情報を表示'}
          </button>
          {showDuplicateInfo && (
            <div className="mt-1 p-2 bg-purple-50 rounded text-xs">
              <p className="font-medium text-purple-800">以下の小カテゴリと兼用:</p>
              <ul className="mt-1 space-y-1">
                {duplicateInfo.map((info, index) => (
                  <li key={index} className="text-purple-700">
                    {info.categoryName} - {info.subCategoryName}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
