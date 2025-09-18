import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function Settings() {
  const { philosophy, resetToSeed } = useAppStore();
  const [newPhilosophy, setNewPhilosophy] = useState(philosophy);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const handleUpdatePhilosophy = () => {
    // This would need to be added to the store
    console.log('Philosophy update not implemented yet');
  };

  const confirmReset = () => {
    resetToSeed();
    setShowConfirmReset(false);
    alert('データを初期状態にリセットしました。');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">設定</h2>
        <p className="text-gray-600">アプリの設定を変更できます。</p>
      </div>

      {/* Philosophy Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">基本理念の編集</h3>
        <p className="text-gray-600 mb-4">
          ヘッダーに表示される基本理念を編集できます。
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              基本理念
            </label>
            <textarea
              value={newPhilosophy}
              onChange={(e) => setNewPhilosophy(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="基本理念を入力してください..."
            />
          </div>
          <button
            onClick={handleUpdatePhilosophy}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            基本理念を更新
          </button>
        </div>
      </div>

      {/* Tag Presets */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">タグプリセット</h3>
        <p className="text-gray-600 mb-4">
          よく使用するタグのプリセットを管理できます。
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              プリセットタグ（カンマ区切り）
            </label>
            <input
              type="text"
              defaultValue="USB-C,兼用,MUJI,無印良品,Amazon,楽天,ヨドバシ,ビックカメラ"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="タグをカンマ区切りで入力..."
            />
          </div>
          <button
            onClick={() => console.log('Tag presets update not implemented yet')}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            プリセットを保存
          </button>
        </div>
      </div>

      {/* Color Palette */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">カラーパレット</h3>
        <p className="text-gray-600 mb-4">
          ステータス表示の色をカスタマイズできます。
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { name: '購入済', color: 'bg-green-500', description: '緑' },
            { name: '兼用', color: 'bg-purple-500', description: '紫' },
            { name: '保留', color: 'bg-yellow-500', description: '黄' },
            { name: 'URLあり', color: 'bg-blue-500', description: '青' },
            { name: '未', color: 'bg-gray-300', description: '灰' }
          ].map((item) => (
            <div key={item.name} className="text-center">
              <div className={`w-12 h-12 rounded-full ${item.color} mx-auto mb-2`} />
              <div className="text-sm font-medium text-gray-900">{item.name}</div>
              <div className="text-xs text-gray-500">{item.description}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => console.log('Color palette update not implemented yet')}
          className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
        >
          カラーパレットをカスタマイズ
        </button>
      </div>

      {/* Reset Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">データのリセット</h3>
        <p className="text-gray-600 mb-4">
          すべてのデータを初期状態にリセットします。この操作は取り消せません。
        </p>
        <button
          onClick={() => setShowConfirmReset(true)}
          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
        >
          データをリセット
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">リセットの確認</h3>
            <p className="text-gray-600 mb-6">
              すべてのデータが初期状態にリセットされます。この操作は取り消せません。続行しますか？
            </p>
            <div className="flex space-x-3">
              <button
                onClick={confirmReset}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                リセット
              </button>
              <button
                onClick={() => setShowConfirmReset(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
