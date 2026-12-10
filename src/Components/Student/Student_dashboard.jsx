import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaBook,
  FaBookOpen,
  FaBookmark,
  FaBell,
  FaBars,
  FaXmark,
  FaMagnifyingGlass,
  FaChevronDown,
  FaArrowRight,
  FaCompass,
  FaClockRotateLeft,
  FaWallet,
  FaWandMagicSparkles,
  FaUser,
  FaGear,
  FaRightFromBracket,
  FaCalendar,
  FaClock,
  FaCreditCard,
  FaTableColumns,
} from 'react-icons/fa6'
import booksImg from '../../img/books.jpg'

const aiReplies = {
  'Recommend books for my semester.':
    'For BCA 3rd Semester, I recommend Database System Concepts (4 copies available) and Operating System Concepts (2 copies available).',
  'Find books about Machine Learning.':
    'Found 3 core titles: Pattern Recognition and Machine Learning (Shelf C-08) and Hands-On Machine Learning (2 copies available).',
  'Which books are available for Data Structures?':
    'Introduction to Algorithms (CLRS) has 3 copies on Shelf A-12, and Data Structures Using C is available for immediate borrowing.',
  'Suggest books for exam preparation.':
    'Quick-review guides for DBMS, Computer Networks, and Discrete Mathematics are available in the Reference Reserve section.',
}

const navItems = [
  { label: 'Dashboard', href: '#top', icon: <FaTableColumns className="w-4 h-4" />, active: true },
  { label: 'Browse Books', href: '#recent-books', icon: <FaCompass className="w-4 h-4" /> },
  { label: 'My Borrowed Books', href: '#due-dates', icon: <FaBookOpen className="w-4 h-4" /> },
  { label: 'My Reservations', href: '#reservations', icon: <FaBookmark className="w-4 h-4" /> },
  { label: 'Reading History', href: '#recommended', icon: <FaClockRotateLeft className="w-4 h-4" /> },
  { label: 'Fines & Payments', href: '#stats', icon: <FaWallet className="w-4 h-4" /> },
  { label: 'AI Book Assistant', href: '#ai-assistant', icon: <FaWandMagicSparkles className="w-4 h-4" /> },
  { label: 'Notifications', href: '#notifications', icon: <FaBell className="w-4 h-4" /> },
  { label: 'My Profile', href: '#profile', icon: <FaUser className="w-4 h-4" /> },
  { label: 'Settings', href: '#settings', icon: <FaGear className="w-4 h-4" /> },
]

function Student_dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [aiPrompt, setAiPrompt] = useState('Recommend books for my semester.')

  return (
    <div className="min-h-screen bg-[#F3EEE3] text-[#111111]">
      {/* Fixed Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#F5F0E5] border-r border-[#CAC6BC] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 p-5">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#111111] text-[#F3EEE3] flex items-center justify-center">
                <FaBook className="w-4 h-4" />
              </span>
              <span className="text-xl font-bold tracking-tight">SmartLib</span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-[#49473F] hover:text-[#111111] cursor-pointer"
              aria-label="Close sidebar"
            >
              <FaXmark className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  item.active
                    ? 'bg-[#D9541E] text-[#111111]'
                    : 'text-[#111111] hover:bg-[#E7E2D7]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div className="p-5 border-t border-[#CAC6BC]">
          <Link
            to="/login"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#111111] hover:bg-[#E7E2D7] transition-colors"
          >
            <FaRightFromBracket className="w-4 h-4" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div id="top" className="lg:pl-64 min-h-screen flex flex-col">
        {/* Sticky Top Navbar */}
        <header className="sticky top-0 z-30 bg-[#F3EEE3]/95 backdrop-blur-sm border-b border-[#CAC6BC]">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] flex items-center justify-center cursor-pointer"
                aria-label="Open sidebar"
              >
                <FaBars className="w-4 h-4" />
              </button>
              <div>
                <p className="font-semibold text-base">Good Morning, Aarav</p>
                <p className="hidden sm:block text-xs text-[#49473F] tracking-wider">BCA · SEMESTER 03</p>
              </div>
            </div>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <FaMagnifyingGlass className="w-4 h-4 text-[#49473F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  placeholder="Search books, authors, categories..."
                  className="w-full rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] pl-10 pr-4 py-2 text-sm text-[#111111] placeholder-[#49473F] focus:outline-none focus:border-[#D9541E]"
                />
              </div>
            </div>

            {/* Bell & Profile */}
            <div className="flex items-center gap-3">
              <a
                href="#notifications"
                className="relative w-10 h-10 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] flex items-center justify-center hover:border-[#D9541E] transition-colors"
                aria-label="Notifications"
              >
                <FaBell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D9541E]"></span>
              </a>
              <button
                type="button"
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg border border-[#CAC6BC] bg-[#F5F0E5] hover:border-[#111111] transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded bg-[#111111] text-[#F3EEE3] text-xs font-semibold flex items-center justify-center">
                  AM
                </span>
                <span className="hidden sm:inline text-sm font-semibold">Aarav Mehta</span>
                <FaChevronDown className="w-3 h-3 text-[#49473F]" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col gap-8">
          {/* Welcome Banner */}
          <section className="rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col items-start gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#AA3700]">
                STUDENT PORTAL · AUTUMN TERM
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">Welcome back, Aarav!</h1>
              <p className="text-[#49473F] text-base max-w-xl">
                Ready to discover something new today? Your next great read is waiting.
              </p>
              <a
                href="#recent-books"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9541E] text-[#111111] font-semibold text-sm hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors"
              >
                <span>Explore Books</span>
                <FaArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="lg:col-span-4">
              <img
                src={booksImg}
                alt="Curated stack of academic books"
                className="w-full h-44 object-cover rounded-lg border border-[#CAC6BC]"
              />
            </div>
          </section>

          {/* Stats Cards */}
          <section id="stats" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#49473F]">Currently Borrowed</span>
                <span className="w-9 h-9 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] flex items-center justify-center text-[#AA3700]">
                  <FaBookOpen className="w-4 h-4" />
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold">04 Books</p>
                <p className="text-xs text-[#49473F] mt-1">Books in your possession.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#49473F]">Active Reservations</span>
                <span className="w-9 h-9 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] flex items-center justify-center text-[#AA3700]">
                  <FaCalendar className="w-4 h-4" />
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold">02 Reservations</p>
                <p className="text-xs text-[#49473F] mt-1">Books waiting for collection.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#49473F]">Pending Fines</span>
                <span className="w-9 h-9 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] flex items-center justify-center text-[#AA3700]">
                  <FaWallet className="w-4 h-4" />
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#AA3700]">₹150</p>
                <p className="text-xs text-[#49473F] mt-1">Outstanding library dues.</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F0E5] border border-[#CAC6BC] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#49473F]">Upcoming Due Dates</span>
                <span className="w-9 h-9 rounded-lg bg-[#F3EEE3] border border-[#CAC6BC] flex items-center justify-center text-[#AA3700]">
                  <FaClock className="w-4 h-4" />
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#AA3700]">02 Due Soon</p>
                <p className="text-xs text-[#49473F] mt-1">Books approaching their due date.</p>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <a href="#recent-books" className="p-3.5 rounded-lg bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex items-center gap-2.5 text-sm font-semibold">
              <FaCompass className="w-4 h-4 text-[#AA3700] shrink-0" />
              <span>Browse All Books</span>
            </a>
            <a href="#due-dates" className="p-3.5 rounded-lg bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex items-center gap-2.5 text-sm font-semibold">
              <FaBookOpen className="w-4 h-4 text-[#AA3700] shrink-0" />
              <span>View Borrowed Books</span>
            </a>
            <a href="#reservations" className="p-3.5 rounded-lg bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex items-center gap-2.5 text-sm font-semibold">
              <FaBookmark className="w-4 h-4 text-[#AA3700] shrink-0" />
              <span>Check Reservations</span>
            </a>
            <a href="#stats" className="p-3.5 rounded-lg bg-[#F5F0E5] border border-[#CAC6BC] hover:border-[#D9541E] transition-colors flex items-center gap-2.5 text-sm font-semibold">
              <FaCreditCard className="w-4 h-4 text-[#AA3700] shrink-0" />
              <span>Pay Pending Fines</span>
            </a>
            <a href="#ai-assistant" className="col-span-2 sm:col-span-1 p-3.5 rounded-lg bg-[#111111] text-[#F3EEE3] hover:bg-[#1C1B1B] transition-colors flex items-center gap-2.5 text-sm font-semibold">
              <FaWandMagicSparkles className="w-4 h-4 shrink-0" />
              <span>Ask AI Assistant</span>
            </a>
          </section>

          {/* Upcoming Due Dates & Notifications */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <section id="due-dates" className="xl:col-span-8 rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Upcoming Due Dates</h2>
                <a href="#due-dates" className="text-sm font-semibold text-[#AA3700] hover:underline">View All</a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#CAC6BC] text-xs uppercase text-[#49473F]">
                      <th className="py-2.5 pr-4">Book</th>
                      <th className="py-2.5 px-4">Borrowed</th>
                      <th className="py-2.5 px-4">Due Date</th>
                      <th className="py-2.5 px-4">Remaining</th>
                      <th className="py-2.5 pl-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CAC6BC]">
                    <tr>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold">Database System Concepts</p>
                        <p className="text-xs text-[#49473F]">Silberschatz · Korth</p>
                      </td>
                      <td className="py-3.5 px-4 text-[#49473F]">Nov 26, 2026</td>
                      <td className="py-3.5 px-4">Dec 10, 2026</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#FFEDE8] border border-[#AA3700] text-xs font-semibold text-[#AA3700]">
                          2 DAYS LEFT
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <button type="button" className="px-3 py-1 rounded border border-[#7A776E] text-xs font-semibold hover:border-[#111111] cursor-pointer">
                          View Details
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold">Introduction to Algorithms</p>
                        <p className="text-xs text-[#49473F]">Cormen · Leiserson</p>
                      </td>
                      <td className="py-3.5 px-4 text-[#49473F]">Nov 29, 2026</td>
                      <td className="py-3.5 px-4">Dec 13, 2026</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#F3EEE3] border border-[#CAC6BC] text-xs font-semibold">
                          5 DAYS LEFT
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <button type="button" className="px-3 py-1 rounded border border-[#7A776E] text-xs font-semibold hover:border-[#111111] cursor-pointer">
                          View Details
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="notifications" className="xl:col-span-4 rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Notifications</h2>
                <a href="#notifications" className="text-xs font-semibold text-[#AA3700] hover:underline">View All</a>
              </div>
              <ul className="divide-y divide-[#CAC6BC] text-sm">
                <li className="py-3 flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D9541E] mt-1.5 shrink-0"></span>
                  <div>
                    <p className="font-medium">Return reminder: Database System Concepts due in 2 days.</p>
                    <span className="text-xs text-[#49473F]">1 HR AGO</span>
                  </div>
                </li>
                <li className="py-3 flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D9541E] mt-1.5 shrink-0"></span>
                  <div>
                    <p className="font-medium">Reservation approved: Pattern Recognition is ready for pickup.</p>
                    <span className="text-xs text-[#49473F]">YESTERDAY</span>
                  </div>
                </li>
                <li className="py-3 flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#7A776E] mt-1.5 shrink-0"></span>
                  <div>
                    <p className="text-[#49473F]">New titles added to Computer Science &amp; AI shelves.</p>
                    <span className="text-xs text-[#49473F]">2 DAYS AGO</span>
                  </div>
                </li>
                <li className="py-3 flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#7A776E] mt-1.5 shrink-0"></span>
                  <div>
                    <p className="text-[#49473F]">Fine reminder: ₹150 pending balance for late return.</p>
                    <span className="text-xs text-[#49473F]">3 DAYS AGO</span>
                  </div>
                </li>
              </ul>
            </section>
          </div>

          {/* Dark AI Library Assistant */}
          <section id="ai-assistant" className="rounded-xl bg-[#111111] text-[#F3EEE3] border border-[#323029] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1B1B] border border-[#323029] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#D9541E]"></span>
                SMARTLIB AI ASSISTANT
              </span>
              <h2 className="text-2xl md:text-3xl font-bold">Meet Your AI Library Assistant</h2>
              <p className="text-[#CAC6BC] text-sm md:text-base">
                Need help finding the right book? Ask our AI assistant for personalized book recommendations based on your subject, semester, and interests.
              </p>

              <div className="flex flex-wrap gap-2">
                {Object.keys(aiReplies).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setAiPrompt(q)}
                    className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      aiPrompt === q
                        ? 'border-[#D9541E] bg-[#1C1B1B] text-[#F3EEE3]'
                        : 'border-[#323029] bg-[#1C1B1B] text-[#CAC6BC] hover:border-[#D9541E]'
                    }`}
                  >
                    “{q}”
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9541E] text-[#111111] font-semibold text-sm hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors cursor-pointer"
              >
                <span>Chat with AI Assistant</span>
                <FaArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#1C1B1B] border border-[#323029] p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#323029] text-xs">
                <span className="font-semibold">LIVE PREVIEW</span>
                <span className="text-[#CAC6BC]">SYLLABUS AWARE</span>
              </div>
              <div className="flex flex-col gap-3 text-sm">
                <div className="self-end max-w-sm rounded-lg bg-[#D9541E] text-[#111111] px-3.5 py-2.5 font-medium">
                  {aiPrompt}
                </div>
                <div className="self-start max-w-sm rounded-lg bg-[#111111] border border-[#323029] text-[#F3EEE3] px-3.5 py-2.5">
                  {aiReplies[aiPrompt]}
                </div>
              </div>
            </div>
          </section>

          {/* Recently Added Books */}
          <section id="recent-books" className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recently Added Books</h2>
              <a href="#recent-books" className="text-sm font-semibold text-[#AA3700] hover:underline">View All Books</a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {[
                { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', tag: 'ALGORITHMS', available: true },
                { title: 'Pattern Recognition & ML', author: 'Christopher M. Bishop', tag: 'MACHINE LEARNING', available: true },
                { title: 'Operating System Concepts', author: 'Abraham Silberschatz', tag: 'SYSTEMS', available: false },
                { title: 'Design of Everyday Things', author: 'Don Norman', tag: 'HCI & DESIGN', available: true },
              ].map((book) => (
                <div key={book.title} className="rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-4 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <img src={booksImg} alt={book.title} className="w-full h-44 object-cover rounded-lg border border-[#CAC6BC]" />
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-[#49473F] font-semibold">{book.tag}</span>
                      <span className="flex items-center gap-1.5 font-semibold">
                        <span className={`w-2 h-2 rounded-full ${book.available ? 'bg-[#D9541E]' : 'bg-[#7A776E]'}`}></span>
                        {book.available ? 'AVAILABLE' : 'WAITLIST'}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm">{book.title}</h3>
                    <p className="text-xs text-[#49473F]">{book.author}</p>
                  </div>
                  <div className="flex flex-col gap-2 pt-3 border-t border-[#CAC6BC]">
                    <button type="button" className="w-full py-1.5 rounded-lg bg-[#D9541E] text-[#111111] text-xs font-semibold hover:bg-[#AA3700] hover:text-[#F3EEE3] transition-colors cursor-pointer">
                      Reserve Book
                    </button>
                    <button type="button" className="w-full py-1.5 rounded-lg border border-[#7A776E] text-xs font-semibold hover:border-[#111111] transition-colors cursor-pointer">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended & Active Reservations */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <section id="recommended" className="xl:col-span-7 flex flex-col gap-4">
              <div>
                <h2 className="text-2xl font-bold">Recommended For You</h2>
                <p className="text-sm text-[#49473F]">Discover books selected based on your interests and reading history.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFEDE8] border border-[#AA3700] font-semibold text-[#AA3700]">AI RECOMMENDED</span>
                      <span className="font-semibold">AVAILABLE</span>
                    </div>
                    <h3 className="font-semibold text-base mt-1">Designing Data-Intensive Apps</h3>
                    <p className="text-xs text-[#49473F]">Martin Kleppmann · Distributed Systems</p>
                    <p className="text-xs text-[#49473F]">Pairs directly with your current DBMS coursework and storage engine notes.</p>
                  </div>
                  <button type="button" className="w-full py-1.5 rounded-lg border border-[#7A776E] text-xs font-semibold hover:border-[#111111] cursor-pointer">
                    View Details
                  </button>
                </div>

                <div className="rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-5 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFEDE8] border border-[#AA3700] font-semibold text-[#AA3700]">AI RECOMMENDED</span>
                      <span className="font-semibold">AVAILABLE</span>
                    </div>
                    <h3 className="font-semibold text-base mt-1">Clean Architecture</h3>
                    <p className="text-xs text-[#49473F]">Robert C. Martin · Software Engineering</p>
                    <p className="text-xs text-[#49473F]">Recommended from your recent borrowing history in software design.</p>
                  </div>
                  <button type="button" className="w-full py-1.5 rounded-lg border border-[#7A776E] text-xs font-semibold hover:border-[#111111] cursor-pointer">
                    View Details
                  </button>
                </div>
              </div>
            </section>

            <section id="reservations" className="xl:col-span-5 rounded-xl border border-[#CAC6BC] bg-[#F5F0E5] p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">My Active Reservations</h2>
                <a href="#reservations" className="text-xs font-semibold text-[#AA3700] hover:underline">View All</a>
              </div>
              <div className="divide-y divide-[#CAC6BC]">
                <div className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm">Pattern Recognition &amp; ML</p>
                    <p className="text-xs text-[#49473F]">Reserved Dec 05 · Collect by Dec 10</p>
                    <span className="inline-block mt-1 text-xs font-semibold text-[#AA3700]">READY FOR PICKUP</span>
                  </div>
                  <button type="button" className="px-3 py-1 rounded border border-[#7A776E] text-xs font-semibold hover:border-[#111111] shrink-0 cursor-pointer">
                    View Details
                  </button>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm">Operating System Concepts</p>
                    <p className="text-xs text-[#49473F]">Reserved Dec 07 · Queue #2</p>
                    <span className="inline-block mt-1 text-xs font-semibold text-[#49473F]">PENDING</span>
                  </div>
                  <button type="button" className="px-3 py-1 rounded border border-[#7A776E] text-xs font-semibold hover:border-[#111111] shrink-0 cursor-pointer">
                    View Details
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-[#CAC6BC] bg-[#F5F0E5]">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#49473F]">
            <span className="font-bold text-[#111111]">SmartLib</span>
            <div className="flex items-center gap-6">
              <a href="#help" className="hover:text-[#111111]">Help &amp; Support</a>
              <a href="#privacy" className="hover:text-[#111111]">Privacy Policy</a>
              <a href="#terms" className="hover:text-[#111111]">Terms &amp; Conditions</a>
            </div>
            <span>© 2026 SmartLib.</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default Student_dashboard
