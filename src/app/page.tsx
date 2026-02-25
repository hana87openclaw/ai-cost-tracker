export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-4">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">AI Cost Tracker</h1>
        <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </header>

      {/* Today's Cost Card */}
      <div className="bg-gray-900 rounded-2xl p-6 mb-6">
        <p className="text-gray-400 text-sm mb-2">今日の使用料</p>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-4xl font-bold">¥1,250</span>
            <span className="text-gray-400 ml-2">/ ¥5,000</span>
          </div>
          <div className="text-green-400 text-sm flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +12%
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-4 bg-gray-800 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full" style={{width: '25%'}}></div>
        </div>
        <p className="text-gray-400 text-xs mt-2">予算の 25% を使用</p>
      </div>

      {/* Provider Breakdown */}
      <div className="bg-gray-900 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">プロバイダ別</h2>
        
        {/* Claude */}
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-sm">Claude-3-Opus</span>
            <span className="text-sm text-gray-400">¥850</span>
          </div>
          <div className="bg-gray-800 rounded-full h-2">
            <div className="bg-orange-500 h-2 rounded-full" style={{width: '68%'}}></div>
          </div>
        </div>

        {/* GPT-4 */}
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-sm">GPT-4o</span>
            <span className="text-sm text-gray-400">¥320</span>
          </div>
          <div className="bg-gray-800 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{width: '26%'}}></div>
          </div>
        </div>

        {/* Gemini */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm">Gemini-1.5-Pro</span>
            <span className="text-sm text-gray-400">¥80</span>
          </div>
          <div className="bg-gray-800 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{width: '6%'}}></div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-900 rounded-2xl p-4">
          <p className="text-gray-400 text-xs mb-1">API呼び出し</p>
          <p className="text-2xl font-bold">156</p>
          <p className="text-gray-500 text-xs">回</p>
        </div>
        <div className="bg-gray-900 rounded-2xl p-4">
          <p className="text-gray-400 text-xs mb-1">トークン数</p>
          <p className="text-2xl font-bold">2.4M</p>
          <p className="text-gray-500 text-xs">tokens</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-2xl transition">
          APIキー設定
        </button>
        <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-medium py-4 rounded-2xl transition">
          詳細履歴
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 px-6 py-4">
        <div className="flex justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center text-blue-500">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs">ホーム</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-xs">履歴</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xs">設定</span>
          </button>
        </div>
      </nav>

      {/* Spacer for bottom nav */}
      <div className="h-20"></div>
    </main>
  );
}
