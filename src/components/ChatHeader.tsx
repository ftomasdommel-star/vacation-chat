'use client';

interface ChatHeaderProps {
  propertyName: string;
  onClearHistory: () => void;
}

export default function ChatHeader({ propertyName, onClearHistory }: ChatHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
          <span className="text-xl md:text-2xl">🏠</span>
        </div>
        <div>
          <h1 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
            {propertyName}
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Virtual Concierge • Online
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onClearHistory}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          title="Clear chat history"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
