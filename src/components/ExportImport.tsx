import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function ExportImport() {
  const { exportData, importData, resetToSeed } = useAppStore();
  const [importText, setImportText] = useState('');
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [showConfirmImport, setShowConfirmImport] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minimal-maximal-plan-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    if (!importText.trim()) return;
    
    try {
      const data = JSON.parse(importText);
      if (data.philosophy && data.categories && data.updatedAt) {
        setShowConfirmImport(true);
      } else {
        alert('無効なデータ形式です。正しいJSONファイルを選択してください。');
      }
    } catch {
      alert('JSONの解析に失敗しました。正しい形式のファイルを選択してください。');
    }
  };

  const confirmImport = () => {
    try {
      const data = JSON.parse(importText);
      importData(data);
      setImportText('');
      setShowConfirmImport(false);
      alert('データを正常にインポートしました。');
    } catch {
      alert('データのインポートに失敗しました。');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setImportText(content);
      };
      reader.readAsText(file);
    }
  };

  const confirmReset = () => {
    resetToSeed();
    setShowConfirmReset(false);
    alert('データを初期状態にリセットしました。');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">データ管理</h2>
        <p className="text-gray-600">データのエクスポート、インポート、リセットを行えます。</p>
      </div>

      {/* Export Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">データのエクスポート</h3>
        <p className="text-gray-600 mb-4">
          現在のデータをJSONファイルとしてダウンロードできます。バックアップとして保存しておくことをお勧めします。
        </p>
        <button
          onClick={handleExport}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          データをエクスポート
        </button>
      </div>

      {/* Import Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">データのインポート</h3>
        <p className="text-gray-600 mb-4">
          以前にエクスポートしたJSONファイルを読み込んでデータを復元できます。
        </p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ファイルを選択
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              または、JSONデータを直接貼り付け
            </label>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="JSONデータをここに貼り付けてください..."
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <button
            onClick={handleImport}
            disabled={!importText.trim()}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            データをインポート
          </button>
        </div>
      </div>

      {/* Reset Section */}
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

      {/* Confirmation Modals */}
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

      {showConfirmImport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">インポートの確認</h3>
            <p className="text-gray-600 mb-6">
              現在のデータが上書きされます。続行しますか？
            </p>
            <div className="flex space-x-3">
              <button
                onClick={confirmImport}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                インポート
              </button>
              <button
                onClick={() => setShowConfirmImport(false)}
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
