'use client';

interface WelcomeScreenProps {
  propertyName: string;
  onSelectSuggestion: (query: string) => void;
}

const suggestions = [
  { icon: '📶', text: 'What\'s the WiFi password?', query: 'What is the WiFi password?' },
  { icon: '🍽️', text: 'Best restaurants nearby', query: 'What are the best restaurants nearby?' },
  { icon: '🏖️', text: 'Beach recommendations', query: 'Tell me about the nearby beaches and activities' },
  { icon: '☀️', text: 'What to do today', query: 'What should I do today based on good weather?' },
];

export default function WelcomeScreen({ propertyName, onSelectSuggestion }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl mb-6">
        <span className="text-4xl md:text-5xl">🏠</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Welcome to {propertyName}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
        I'm your virtual concierge powered by AI. Ask me anything about the property, local recommendations, or how to make the most of your stay!
      </p>

      <div className="w-full max-w-md">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Try asking:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSelectSuggestion(suggestion.query)}
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all text-left group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {suggestion.icon}
              </span>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {suggestion.text}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
