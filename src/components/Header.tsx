import { useAppStore } from '@/store/useAppStore';
import { computeRates } from '@/lib/status';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const { philosophy, categories } = useAppStore();
  const { total, done, pct } = computeRates(categories);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'categories', label: 'Categories' },
    { id: 'export-import', label: 'Export-Import' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* App Title and Philosophy */}
        <div className="py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            ミニマム＆マキシマム計画
          </h1>
          <p className="mt-2 text-sm text-gray-600 max-w-4xl">
            {philosophy}
          </p>
        </div>

        {/* Overall Progress Bar */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">全体達成率</span>
            <span className="text-sm font-semibold text-gray-900">
              {pct}% ({done}/{total})
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-in-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

