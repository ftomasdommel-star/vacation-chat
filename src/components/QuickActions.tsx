'use client';

import { QuickAction } from '@/types/chat';

interface QuickActionsProps {
  onSelectAction: (query: string) => void;
  isLoading: boolean;
}

const quickActions: QuickAction[] = [
  { id: '1', label: 'WiFi Password', icon: '📶', query: 'What is the WiFi password?' },
  { id: '2', label: 'Restaurants', icon: '🍽️', query: 'What restaurants do you recommend nearby?' },
  { id: '3', label: 'Beach Info', icon: '🏖️', query: 'Tell me about the nearby beaches' },
  { id: '4', label: 'Check-out', icon: '🔑', query: 'What are the checkout instructions?' },
  { id: '5', label: 'Emergency', icon: '🆘', query: 'What are the emergency contacts?' },
  { id: '6', label: 'House Rules', icon: '📋', query: 'What are the house rules?' },
];

export default function QuickActions({ onSelectAction, isLoading }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800">
      {quickActions.map((action) => (
        <button
          key={action.id}
          onClick={() => onSelectAction(action.query)}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <span>{action.icon}</span>
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  );
}
