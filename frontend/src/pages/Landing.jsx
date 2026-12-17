import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/ScholarBridgeLogo.jpeg';
import ctaBg from '../assets/community.jpg';
import campusHero from '../assets/campus.png';
import {
  ArrowRight,
  Search,
  ShieldCheck,
  MessageSquare,
  MapPin,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Clock,
  Tag,
  Heart,
} from 'lucide-react';

const POPULAR_SEARCHES = [
  'Computer Science',
  'Calculus',
  'Physics',
  'Economics',
  'Novels',
];

const DEPARTMENTS = [
  'Computer Science',
  'Engineering',
  'Mathematics',
  'Physics',
  'Economics',
  'Law & Legal Studies',
  'Architecture',
  'Commerce',
  'Humanities',
  'Literature',
];

const SHOWCASE_BOOKS = [
  {
    title: 'Data Structures & Algorithms',
    author: 'Narasimha Karumanchi',
    price: '₹320',
    tag: 'CS • 3rd Sem',
    campus: 'Main Library',
  },
  {
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    price: '₹350',
    tag: 'Math • 1st Year',
    campus: 'Science Block',
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    price: '₹190',
    tag: 'General Reading',
    campus: 'Student Union',
  },
];

const FAQS = [
  {
    q: 'Is ScholarBridge free for students?',
    a: 'Yes. Listing, browsing, and requesting books on ScholarBridge is free—no platform fees or commissions.',
  },
  {
    q: 'How do I exchange a book after my request is accepted?',
    a: 'Once the seller accepts your request, a private real-time chat opens inside ScholarBridge. Agree on a safe public campus spot like the library or canteen to hand over the book.',
  },
  {
    q: 'Can I use this if I am not an engineering student?',
    a: 'Absolutely. Students from Science, Law, Commerce, Arts, Humanities, and every other stream share textbooks and novels on ScholarBridge.',
  },
  {
    q: 'Is my phone number or personal address visible?',
    a: 'Never. We keep your contact details private. All communication happens securely through the built-in Socket.IO chat.',
  },
];

const Landing = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/home?search=${encodeURIComponent(q)}` : '/home');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-brand-100 selection:text-brand-700">
      
      <div className="sticky top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-gray-200/80 bg-white/85 px-4 shadow-sm backdrop-blur-xl sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5">
            <img
              src={logo}
              alt="ScholarBridge Logo"
              className="h-8 w-auto rounded-lg object-contain transition-transform group-hover:scale-105"
            />
            <span className="text-lg font-black tracking-tight text-gray-900">
              ScholarBridge
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-semibold text-gray-500 md:flex">
            <a href="#preview" className="transition hover:text-gray-900">
              Explore
            </a>
            <a href="#bento" className="transition hover:text-gray-900">
              How it works
            </a>
            <a href="#faq" className="transition hover:text-gray-900">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/login"
              className="rounded-xl px-3 py-1.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-brand-200 transition hover:bg-brand-700 active:scale-95"
            >
              Join Free
            </Link>
          </div>
        </nav>
      </div>

      <header className="relative overflow-hidden bg-white px-6 pb-16 pt-10 sm:pt-14">
        <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[560px] w-[560px] rounded-full bg-gradient-to-bl from-brand-100/50 via-indigo-50/30 to-transparent blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/60 px-4 py-1.5 text-xs font-bold text-brand-700">
              <Sparkles size={13} />
              <span>Peer-to-peer campus book exchange</span>
            </div>

            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
              Pass your textbooks{' '}
              <span className="relative inline-block bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                forward on campus.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 lg:mx-0">
              Buy, sell, or share textbooks directly with fellow students in
              your college. Zero platform fees, no middlemen, and instant campus
              meetups.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="mx-auto mt-7 flex max-w-xl items-center gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg shadow-gray-200/50 transition focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-100/70 lg:mx-0"
            >
              <Search size={18} className="ml-3 shrink-0 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, or course..."
                className="w-full bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700 active:scale-95"
              >
                Search
                <ArrowRight size={15} />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="text-xs font-bold text-gray-400">Popular:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() =>
                    navigate(`/home?search=${encodeURIComponent(term)}`)
                  }
                  className="rounded-full border border-gray-200/90 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-600 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-500 lg:justify-start">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-500" />
                Free for students
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-brand-600" />
                Private in-app chat
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={15} className="text-indigo-500" />
                Safe campus meetups
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <img
              src={campusHero}
              alt="Students exchanging college textbooks on campus"
              className="mx-auto w-full max-w-lg rounded-3xl object-contain lg:max-w-none"
            />
          </div>
        </div>

        <div id="preview" className="mx-auto mt-16 max-w-5xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-gray-200/90 bg-white shadow-2xl shadow-gray-200/70">
           
            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/80 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              </div>
              <div className="rounded-lg border border-gray-200 bg-white px-4 py-1 text-[11px] font-medium text-gray-400">
                scholarbridge / marketplace
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Live
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <div className="relative mb-6 overflow-hidden rounded-2xl border border-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200"
                  alt="Students collaborating"
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/55 via-gray-900/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-100">
                      Campus Network
                    </p>
                    <p className="text-lg font-black text-white sm:text-xl">
                      Built by students, for the global student community
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 shadow-md backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-gray-800">
                      Book Requested!
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    'All Books',
                    'Engineering',
                    'Science',
                    'Economics',
                    'Novels',
                  ].map((pill, idx) => (
                    <span
                      key={pill}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        idx === 0
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <Link
                  to="/home"
                  className="text-xs font-bold text-brand-600 hover:underline"
                >
                  Browse full marketplace →
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {SHOWCASE_BOOKS.map((book) => (
                  <div
                    key={book.title}
                    className="group rounded-2xl border border-gray-100 bg-[#FAFAFC] p-4 transition hover:border-brand-200 hover:bg-white hover:shadow-md"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-lg bg-brand-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-brand-700">
                        {book.tag}
                      </span>
                      <Heart
                        size={15}
                        className="text-gray-300 transition group-hover:text-rose-400"
                      />
                    </div>
                    <h3 className="line-clamp-1 text-sm font-black text-gray-900">
                      {book.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500">{book.author}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-lg font-black text-gray-900">
                        {book.price}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-400">
                        <MapPin size={11} />
                        {book.campus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="border-y border-gray-200/70 bg-[#FAFAFC] py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6">
          {DEPARTMENTS.map((dept) => (
            <span
              key={dept}
              className="text-xs font-bold uppercase tracking-wider text-gray-400"
            >
              {dept}
            </span>
          ))}
        </div>
      </section>

      <section id="bento" className="bg-[#FAFAFC] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-brand-600">
              How it works
            </p>
            <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-5xl">
              Everything you need to exchange books safely.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="group overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-4 shadow-sm transition hover:shadow-lg">
              <div className="relative mb-4 overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600"
                  alt="List Book"
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-black text-brand-700 shadow-sm">
                  01
                </span>
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-lg font-black text-gray-900">
                  List Your Book
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  Snap a photo and list your textbook in under a minute.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-4 shadow-sm transition hover:shadow-lg">
              <div className="relative mb-4 overflow-hidden rounded-2xl">
                <img
                  src="https://imgs.search.brave.com/r7ZFt0XXJk4lByzMY3WOwM9ETS3LRMPgzNjjD7PiRSw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMw/NzI4ODQ0OC9waG90/by9oaWdoLXNjaG9v/bC1vci1jb2xsZWdl/LXN0dWRlbnQtcmV0/dXJpbmctbGlicmFy/eS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9VHZ6TnB1XzFv/ZEJGX2J6ZldKWnlM/TWUyTTM1cWdtR2ti/bEt5Um5sTGpqWT0"
                  alt="Connect"
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-black text-brand-700 shadow-sm">
                  02
                </span>
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-lg font-black text-gray-900">
                  Connect Locally
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  Peers in your city or college request to borrow or buy.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-4 shadow-sm transition hover:shadow-lg">
              <div className="relative mb-4 overflow-hidden rounded-2xl">
                <img
                  src="https://i.pinimg.com/1200x/82/15/a1/8215a110c414247cb1ce0b4897eaf740.jpg"
                  alt="Chat"
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-black text-brand-700 shadow-sm">
                  03
                </span>
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-lg font-black text-gray-900">
                  Chat & Exchange
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  Use our secure real-time chat to finalize the hand-off.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-7 shadow-sm md:col-span-2">
              <div className="max-w-md">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <MessageSquare size={20} />
                </div>
                <h3 className="text-xl font-black text-gray-900">
                  Private real-time chat—no phone numbers shared
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Accept a request to unlock a dedicated chat room powered by
                  Socket.IO. Pick a safe public meetup spot without exposing
                  personal contact details.
                </p>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-gray-100 bg-[#FAFAFC] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="https://i.pinimg.com/736x/50/06/87/50068703160128325513ab5525066d70.jpg"
                      alt="Rosy K."
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-brand-100"
                    />
                    <div>
                      <p className="text-xs font-black text-gray-900">
                        Rosy K.
                      </p>
                      <p className="flex items-center gap-1 text-[10px] text-gray-400">
                        <Clock size={10} /> Active Request
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase text-emerald-700">
                    Accepted
                  </span>
                </div>
                <div className="rounded-2xl rounded-tl-sm border border-gray-100 bg-white px-4 py-2.5 text-xs text-gray-700 shadow-sm">
                  &ldquo;Hey! I&apos;m interested in the Data Structures book.
                  Is it available for pickup tomorrow?&rdquo;
                </div>
                <div className="flex justify-end">
                  <div className="rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-xs font-medium text-white shadow-sm">
                    Yes! We can meet near the main library at 4 PM.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-indigo-50 p-7 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                <Tag size={20} />
              </div>
              <div className="mt-10">
                <p className="text-5xl font-black tracking-tight text-brand-600">
                  ₹0
                </p>
                <h3 className="mt-2 text-lg font-black text-gray-900">
                  Zero commission
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                  Keep everything you earn when you pass down your semester
                  books to juniors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="border-t border-gray-200/70 bg-white px-6 py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-brand-600">
              FAQ
            </p>
            <h2 className="text-3xl font-black tracking-tight text-gray-900">
              Common questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Everything you need to know about listing, requesting, and
              exchanging books safely.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-brand-200 bg-brand-50/30'
                      : 'border-gray-200/80 bg-white hover:border-gray-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-bold text-gray-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-gray-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-20">
        <div
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand-600 bg-cover bg-center px-8 py-20 text-center text-white shadow-xl shadow-brand-200/50 sm:px-12"
          style={{ backgroundImage: `url(${ctaBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-300/65 via-brand-200/60 to-indigo-300/65" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-brand-600">
              Ready to clear your shelf?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-brand-700 sm:text-lg">
              List your first textbook in under a minute and connect with
              students right on your campus.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-3.5 text-sm font-black text-brand-700 shadow-md transition hover:bg-brand-50 active:scale-95"
              >
                Create Free Account
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/home"
                className="inline-flex items-center justify-center rounded-2xl border border-white/40 bg-white px-8 py-3.5 text-sm font-bold text-brand-700 backdrop-blur-sm transition hover:bg-white/20"
              >
                Browse Books
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200/70 bg-[#FAFAFC] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="ScholarBridge Logo"
              className="h-8 w-auto rounded-lg object-contain"
            />
            <span className="text-base font-black text-gray-900">
              ScholarBridge
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-500">
            <Link to="/home" className="transition hover:text-brand-600">
              Marketplace
            </Link>
            <Link to="/register" className="transition hover:text-brand-600">
              Join
            </Link>
            <a href="#bento" className="transition hover:text-brand-600">
              Features
            </a>
            <a href="#faq" className="transition hover:text-brand-600">
              FAQ
            </a>
          </div>

          <p className="text-xs text-gray-400">
            © 2026 ScholarBridge. Built for students.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;