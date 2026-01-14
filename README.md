# 🏠 Vacation Chat - Virtual Concierge

A modern, minimalist chat application that allows vacation rental guests to communicate with an AI-powered virtual concierge. Get instant answers about the property, local recommendations, restaurants, activities, and more!

## ✨ Features

- **AI-Powered Chat**: Integrated with Grok AI for intelligent, context-aware responses
- **Property Knowledge Base**: Pre-loaded with comprehensive property information
- **Local Recommendations**: Restaurants, cafes, beaches, hiking trails, and more
- **Weather-Based Suggestions**: Get activity ideas based on weather conditions
- **Chat History**: Persistent conversation history stored locally
- **Quick Actions**: One-tap access to common questions
- **Modern UI**: Clean, minimalist design with dark mode support
- **Mobile Responsive**: Works beautifully on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository and navigate to the project:
   ```bash
   cd vacation-chat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. (Optional) Add your Grok API key to `.env.local`:
   ```
   XAI_API_KEY=your_xai_api_key_here
   ```
   
   > **Note**: The app works without an API key using a built-in fallback response engine. For the best AI experience, get your API key from [console.x.ai](https://console.x.ai/)

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
vacation-chat/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts      # Grok AI API integration
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main chat page
│   ├── components/
│   │   ├── ChatHeader.tsx        # Header with property info
│   │   ├── ChatInput.tsx         # Message input component
│   │   ├── ChatMessage.tsx       # Individual message display
│   │   ├── QuickActions.tsx      # Quick action buttons
│   │   └── WelcomeScreen.tsx     # Initial welcome screen
│   ├── data/
│   │   └── propertyData.ts       # Sample property information
│   ├── lib/
│   │   └── chatEngine.ts         # Fallback response engine
│   └── types/
│       └── chat.ts               # TypeScript interfaces
├── .env.example                  # Environment variables template
└── README.md
```

## 🎨 Customization

### Adding Your Property Information

Edit `src/data/propertyData.ts` to add your own property details:

- Property name, address, and amenities
- WiFi credentials
- House rules
- Local restaurant recommendations
- Nearby activities and attractions
- Emergency contacts
- Check-in/check-out instructions

### Styling

The app uses Tailwind CSS. Customize the theme in:
- `src/app/globals.css` - Global styles and CSS variables
- Individual component files for component-specific styling

## 🔧 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Grok API (xAI)
- **State Management**: React hooks
- **Storage**: localStorage for chat history

## 📱 Features in Detail

### Chat Interface
- Real-time messaging with typing indicators
- Message timestamps
- Smooth scroll to latest messages
- Markdown-style formatting support

### Quick Actions
Pre-defined buttons for common queries:
- WiFi Password
- Restaurant Recommendations
- Beach Information
- Check-out Instructions
- Emergency Contacts
- House Rules

### Chat History
- Automatically saved to browser localStorage
- Persists across page refreshes
- Clear history option available

## 🚀 Deployment

Deploy easily on Vercel:

```bash
npm run build
```

Or deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Remember to add your `XAI_API_KEY` to your deployment environment variables.

## 📄 License

MIT License - feel free to use this for your vacation rental properties!
# vacation-chat
# vacation-chat
# vacation-chat
