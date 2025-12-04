import { useTelegram } from './hooks/useTelegram';
import { useClock } from './hooks/useClock';

function App() {
  const { user, isReady } = useTelegram();
  const { formattedTime, formattedDate } = useClock();

  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.first_name?.charAt(0) || '?'}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.first_name || 'Guest'} {user?.last_name || ''}
              </h1>
              {user?.username && (
                <p className="text-gray-500">@{user.username}</p>
              )}
              {user?.is_premium && (
                <span className="inline-block mt-1 px-2 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-semibold rounded-full">
                  Premium
                </span>
              )}
            </div>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              User ID: <span className="font-mono font-semibold">{user?.id || 'N/A'}</span>
            </p>
            {user?.language_code && (
              <p className="text-sm text-gray-600 mt-1">
                Language: <span className="font-semibold">{user.language_code.toUpperCase()}</span>
              </p>
            )}
          </div>
        </div>

        {/* Clock */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center">
            <div className="mb-2">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
                {formattedTime}
              </div>
            </div>
            <div className="text-gray-600 text-lg">
              {formattedDate}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>TMA Advanced Search</p>
          <p className="mt-1">Powered by Telegram Mini Apps</p>
        </div>
      </div>
    </div>
  );
}

export default App;
