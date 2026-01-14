'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { propertyData } from '@/data/propertyData';
import { mockCurrentBooking, fetchCurrentBooking, type BookingData } from '@/data/mockAirbnbData';
import ThemeToggle from '@/components/ThemeToggle';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateCountdown(checkOutDate: string): CountdownTime {
  const now = new Date();
  const checkOut = new Date(checkOutDate + 'T11:00:00'); // Check-out at 11 AM
  const diff = checkOut.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
        <span className="text-2xl md:text-3xl font-bold text-white">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-2 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

function CalendarGrid({ checkIn, checkOut }: { checkIn: string; checkOut: string }) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Get the month to display (current month or check-in month)
  const displayMonth = new Date(Math.max(checkInDate.getTime(), today.getTime()));
  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first day of month and total days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Create calendar days array
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const isInStay = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    const checkInNorm = new Date(checkIn);
    checkInNorm.setHours(0, 0, 0, 0);
    const checkOutNorm = new Date(checkOut);
    checkOutNorm.setHours(0, 0, 0, 0);
    return date >= checkInNorm && date <= checkOutNorm;
  };

  const isToday = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date.getTime() === today.getTime();
  };

  const isCheckIn = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    const checkInNorm = new Date(checkIn);
    checkInNorm.setHours(0, 0, 0, 0);
    return date.getTime() === checkInNorm.getTime();
  };

  const isCheckOut = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    const checkOutNorm = new Date(checkOut);
    checkOutNorm.setHours(0, 0, 0, 0);
    return date.getTime() === checkOutNorm.getTime();
  };

  const isPast = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
        {monthNames[month]} {year}
      </h3>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <div
            key={index}
            className={`
              aspect-square flex items-center justify-center text-sm rounded-lg relative
              ${day === null ? '' : 'cursor-default'}
              ${day && isInStay(day) ? 'bg-blue-100 dark:bg-blue-900/40' : ''}
              ${day && isCheckIn(day) ? 'bg-green-500 text-white font-bold rounded-l-full' : ''}
              ${day && isCheckOut(day) ? 'bg-red-500 text-white font-bold rounded-r-full' : ''}
              ${day && isToday(day) && !isCheckIn(day) && !isCheckOut(day) ? 'ring-2 ring-blue-500 font-bold' : ''}
              ${day && isPast(day) && !isInStay(day) ? 'text-gray-300 dark:text-gray-600' : ''}
              ${day && !isInStay(day) && !isPast(day) ? 'text-gray-700 dark:text-gray-300' : ''}
              ${day && isInStay(day) && !isCheckIn(day) && !isCheckOut(day) ? 'text-blue-700 dark:text-blue-300' : ''}
            `}
          >
            {day}
            {day && isToday(day) && (
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Check-in</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Check-out</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-100 dark:bg-blue-900/40 rounded"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Your stay</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-blue-500 rounded"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Today</span>
        </div>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [countdown, setCountdown] = useState<CountdownTime>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooking() {
      try {
        const data = await fetchCurrentBooking();
        setBooking(data);
        setCountdown(calculateCountdown(data.checkOut));
      } catch (error) {
        console.error('Error loading booking:', error);
        setBooking(mockCurrentBooking);
        setCountdown(calculateCountdown(mockCurrentBooking.checkOut));
      } finally {
        setLoading(false);
      }
    }
    loadBooking();
  }, []);

  // Update countdown every second
  useEffect(() => {
    if (!booking) return;

    const timer = setInterval(() => {
      setCountdown(calculateCountdown(booking.checkOut));
    }, 1000);

    return () => clearInterval(timer);
  }, [booking]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const calculateStayDuration = () => {
    if (!booking) return 0;
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateDaysElapsed = () => {
    if (!booking) return 0;
    const checkIn = new Date(booking.checkIn);
    const today = new Date();
    const elapsed = Math.floor((today.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, elapsed);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your stay...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 -ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-xl">📅</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                Your Stay
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {propertyData.property.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Chat
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Banner */}
        {booking && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-blue-100 text-sm mb-1">Welcome,</p>
                <h2 className="text-2xl md:text-3xl font-bold">{booking.guestName}</h2>
                <p className="text-blue-100 mt-2">
                  Confirmation: <span className="font-mono font-semibold text-white">{booking.confirmationCode}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-sm">Party size</p>
                <p className="text-3xl font-bold">{booking.guests} guests</p>
              </div>
            </div>
          </div>
        )}

        {/* Countdown Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            ⏰ Time Remaining in Paradise
          </h2>
          <div className="flex justify-center gap-4 md:gap-6">
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Minutes" />
            <CountdownUnit value={countdown.seconds} label="Seconds" />
          </div>
          <p className="text-center text-gray-500 dark:text-gray-400 mt-4">
            Make every moment count! 🌴
          </p>
        </section>

        {/* Stay Progress */}
        {booking && (
          <section className="mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Stay Progress
              </h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>Day {calculateDaysElapsed() + 1} of {calculateStayDuration()}</span>
                  <span>{Math.round(((calculateDaysElapsed() + 1) / calculateStayDuration()) * 100)}% complete</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, ((calculateDaysElapsed() + 1) / calculateStayDuration()) * 100)}%` }}
                  ></div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white">🛬</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Check-in</p>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                      {formatDate(booking.checkIn)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white">🛫</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Check-out</p>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                      {formatDate(booking.checkOut)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Calendar */}
        {booking && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              📅 Your Stay Calendar
            </h2>
            <CalendarGrid checkIn={booking.checkIn} checkOut={booking.checkOut} />
          </section>
        )}

        {/* Quick Tips */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            💡 Make the Most of Your Stay
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/chat"
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-3">💬</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Ask the Concierge
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get personalized recommendations and answers to any questions.
              </p>
            </Link>
            <Link
              href="/contact"
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Read Reviews
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                See what other guests loved about their stay.
              </p>
            </Link>
            <Link
              href="/"
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-3">🗺️</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Explore the Area
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View the map and discover nearby attractions.
              </p>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© 2024 {propertyData.property.name}. Virtual Concierge powered by AI.</p>
        </div>
      </footer>
    </div>
  );
}
