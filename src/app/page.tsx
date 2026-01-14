import Link from "next/link";
import { propertyData } from "@/data/propertyData";
import PropertyMap from "@/components/PropertyMap";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
            {/* Header */}
            <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <span className="text-xl">🏠</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {propertyData.property.name}
                            </h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Virtual Concierge
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Navigation Links */}
                        <nav className="hidden md:flex items-center gap-1 mr-2">
                            <Link
                                href="/calendar"
                                className="px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            >
                                📅 My Stay
                            </Link>
                            <Link
                                href="/contact"
                                className="px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            >
                                ⭐ Reviews
                            </Link>
                        </nav>
                        <ThemeToggle />
                        <Link
                            href="/chat"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium text-sm"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                />
                            </svg>
                            Open Chat
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-4 py-12 md:py-20">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Welcome to Paradise 🌺
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Your AI-powered concierge is here to help you make the
                        most of your stay. Ask anything about the property,
                        local recommendations, or activities!
                    </p>
                </div>

                {/* Property Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                        <div className="text-3xl mb-3">🛏️</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            Accommodations
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {propertyData.property.bedrooms} Bedrooms •{" "}
                            {propertyData.property.bathrooms} Bathrooms • Up to{" "}
                            {propertyData.property.maxGuests} Guests
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                        <div className="text-3xl mb-3">🕐</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            Check-in / Check-out
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Check-in: {propertyData.property.checkIn} •
                            Check-out: {propertyData.property.checkOut}
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                        <div className="text-3xl mb-3">📍</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            Location
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {propertyData.property.address}
                        </p>
                    </div>
                </div>

                {/* Map Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden mb-12">
                    <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                            <span>📍</span> Property Location
                        </h3>
                    </div>
                    <PropertyMap
                        lat={propertyData.property.coordinates.lat}
                        lng={propertyData.property.coordinates.lng}
                        address={propertyData.property.address}
                    />
                </div>

                {/* Quick Info Section */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {/* WiFi Card */}
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-3xl">📶</span>
                            <h3 className="font-semibold text-xl">
                                WiFi Information
                            </h3>
                        </div>
                        <div className="space-y-2">
                            <p>
                                <span className="opacity-75">Network:</span>{" "}
                                <span className="font-mono font-semibold">
                                    {propertyData.wifi.networkName}
                                </span>
                            </p>
                            <p>
                                <span className="opacity-75">Password:</span>{" "}
                                <span className="font-mono font-semibold">
                                    {propertyData.wifi.password}
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-3xl">🆘</span>
                            <h3 className="font-semibold text-xl">
                                Emergency Contacts
                            </h3>
                        </div>
                        <div className="space-y-1 text-sm">
                            {propertyData.emergencyContacts
                                .slice(0, 2)
                                .map((contact, idx) => (
                                    <p key={idx}>
                                        <span className="opacity-75">
                                            {contact.name}:
                                        </span>{" "}
                                        <span className="font-semibold">
                                            {contact.phone}
                                        </span>
                                    </p>
                                ))}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        Have Questions? 💬
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">
                        Our AI concierge can help with restaurant
                        recommendations, local activities, house instructions,
                        and anything else you need during your stay.
                    </p>
                    <Link
                        href="/chat"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                        </svg>
                        Start Chatting
                    </Link>
                </div>
            </section>

            {/* Mobile Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-50">
                <div className="flex justify-around py-2">
                    <Link
                        href="/"
                        className="flex flex-col items-center gap-1 px-3 py-2 text-blue-600 dark:text-blue-400"
                    >
                        <span className="text-xl">🏠</span>
                        <span className="text-xs font-medium">Home</span>
                    </Link>
                    <Link
                        href="/chat"
                        className="flex flex-col items-center gap-1 px-3 py-2 text-gray-600 dark:text-gray-400"
                    >
                        <span className="text-xl">💬</span>
                        <span className="text-xs font-medium">Chat</span>
                    </Link>
                    <Link
                        href="/calendar"
                        className="flex flex-col items-center gap-1 px-3 py-2 text-gray-600 dark:text-gray-400"
                    >
                        <span className="text-xl">📅</span>
                        <span className="text-xs font-medium">My Stay</span>
                    </Link>
                    <Link
                        href="/contact"
                        className="flex flex-col items-center gap-1 px-3 py-2 text-gray-600 dark:text-gray-400"
                    >
                        <span className="text-xl">⭐</span>
                        <span className="text-xs font-medium">Reviews</span>
                    </Link>
                </div>
            </nav>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-6 mb-16 md:mb-0">
                <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex flex-wrap justify-center gap-4 mb-4">
                        <Link
                            href="/chat"
                            className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        >
                            Chat with Concierge
                        </Link>
                        <Link
                            href="/calendar"
                            className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        >
                            My Stay
                        </Link>
                        <Link
                            href="/contact"
                            className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                        >
                            Contact & Reviews
                        </Link>
                    </div>
                    <p>
                        © 2024 {propertyData.property.name}. Virtual Concierge
                        powered by AI.
                    </p>
                </div>
            </footer>
        </div>
    );
}
