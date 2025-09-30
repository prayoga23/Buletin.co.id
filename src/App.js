/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
      import { recommendationArticles, subscribedArticles, trendingArticles, technologyArticles, educationArticles, financeArticles } from './data.js';
import TampilanPost from './pages/post/tampilan-post';
import WritingPage from './pages/writing';
import WritingDashboardPage from './pages/post/post';

gsap.registerPlugin(ScrollTrigger);

// Error Boundary Component
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong</h1>
            <p className="text-slate-600 mb-4">An unexpected error occurred</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// (removed unused createTimeline)

// --- ICONS dengan Animasi GSAP ---
const ChevronDownIcon = () => {
  const iconRef = useRef(null);
  
  useEffect(() => {
    const icon = iconRef.current;
    if (icon) {
      const handleMouseEnter = () => {
        gsap.to(icon, { rotation: 180, duration: 0.3, ease: "power2.out" });
      };
      const handleMouseLeave = () => {
        gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
      };
      
      icon.addEventListener('mouseenter', handleMouseEnter);
      icon.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        icon.removeEventListener('mouseenter', handleMouseEnter);
        icon.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <svg ref={iconRef} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-slate-600 cursor-pointer" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
};

const BookmarkIcon = () => {
  const iconRef = useRef(null);
  
  useEffect(() => {
    const icon = iconRef.current;
    if (icon) {
      const handleMouseEnter = () => {
        gsap.to(icon, { 
          scale: 1.2, 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "back.out(1.7)" 
        });
      };
      const handleMouseLeave = () => {
        gsap.to(icon, { 
          scale: 1, 
          color: "#94A3B8", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      icon.addEventListener('mouseenter', handleMouseEnter);
      icon.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        icon.removeEventListener('mouseenter', handleMouseEnter);
        icon.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <svg ref={iconRef} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  );
};

const BuletinLogo = () => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMouseEnter = () => {
      gsap.to(el, { scale: 1.05, duration: 0.2, ease: 'power2.out' });
    };
    const handleMouseLeave = () => {
      gsap.to(el, { scale: 1, duration: 0.2, ease: 'power2.out' });
    };
    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  return (
    <div ref={containerRef} className="flex items-center gap-2 cursor-pointer">
      <img src="/image/logo.svg" alt="Buletin Logo" className="w-9 h-9" />
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-slate-800">Buletin.co</span>
        <span className="px-2 py-1 text-xs font-bold text-red-600 bg-red-50 rounded-full border border-red-200">
          Beta 1.0
        </span>
      </div>
    </div>
  );
};

// --- COMPONENTS ---
const Header = ({ activePage, onNavigate }) => {
  const headerRef = useRef(null);
  
  useEffect(() => {
    const header = headerRef.current;
    if (header) {
      let lastScrollY = window.scrollY;
      
      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          gsap.to(header, { 
            y: -100, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        } else {
          gsap.to(header, { 
            y: 0, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        }
        
        lastScrollY = currentScrollY;
      };
      
      window.addEventListener('scroll', handleScroll);
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);
  
  return (
    <header 
      ref={headerRef}
      className="relative bg-white/95 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-50 shadow-lg shadow-slate-900/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center">
      <BuletinLogo />
    </div>
          {/* Centered Navigation */}
          <div className="flex items-center justify-center">
            <div className="flex items-center bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shadow-lg shadow-black/5">
              <button 
                onClick={() => onNavigate('reading')} 
                className={`glass-button flex items-center px-6 py-3 rounded-full font-semibold text-sm gap-2 transition-all duration-300 ${
                  activePage === 'reading' 
                    ? 'bg-white/20 text-blue-600 shadow-lg shadow-blue-500/20 border border-white/30' 
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white/10'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Reading
              </button>
              <button 
                onClick={() => onNavigate('writing')} 
                className={`glass-button flex items-center px-6 py-3 rounded-full font-semibold text-sm gap-2 transition-all duration-300 ${
                  activePage === 'writing' 
                    ? 'bg-white/20 text-blue-600 shadow-lg shadow-blue-500/20 border border-white/30' 
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white/10'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Writing
              </button>
            </div>
          </div>

          {/* User Profile Section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold rounded-xl text-sm flex items-center justify-center shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 cursor-pointer hover:scale-105">
          P
    </div>
            <button className="hidden sm:flex items-center text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors duration-200 group">
              <span className="mr-1">Prayoga Nugroho Pangestu</span>
        <ChevronDownIcon />
      </button>
          </div>
        </div>
    </div>
  </header>
);
};

// CategoryPill tidak digunakan

// Fungsi untuk mengekstrak inisial dari nama author (hanya 1 huruf)
const getInitials = (name) => {
  if (!name) return '?';
  
  // Ambil huruf pertama dari nama (kata pertama)
  const words = name.trim().split(' ');
  return words[0].charAt(0).toUpperCase();
};

const RecommendationCard = ({ number, author, title, date, readTime, className, onClick }) => {
  const cardRef = useRef(null);
  const numberRef = useRef(null);
  const titleRef = useRef(null);
  const initials = getInitials(author);
  
  useEffect(() => {
    const card = cardRef.current;
    const number = numberRef.current;
    const title = titleRef.current;
    
    if (card && number && title) {
      const handleMouseEnter = () => {
        gsap.to(card, { 
          scale: 1.02, 
          y: -5, 
          backgroundColor: "rgba(248, 250, 252, 0.8)",
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(number, { 
          scale: 1.1, 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "back.out(1.7)" 
        });
        gsap.to(title, { 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(card, { 
          scale: 1, 
          y: 0, 
          backgroundColor: "transparent",
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(number, { 
          scale: 1, 
          color: "#CBD5E1", 
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(title, { 
          color: "#0F172A", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <div 
      ref={cardRef}
      onClick={onClick}
      className={`flex items-start space-x-4 group p-4 rounded-xl transition-all duration-300 cursor-pointer ${className}`}
    >
      <div ref={numberRef} className="text-4xl font-bold text-slate-200 mt-1">{number}</div>
    <div>
        <div className="text-sm font-semibold flex items-center gap-2 text-slate-800">
          <div className="w-5 h-5 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center text-xs">
            {initials}
          </div> 
          {author}
      </div>
        <h3 ref={titleRef} className="text-lg font-bold mt-1 text-slate-900 transition-colors duration-300">
          {title}
        </h3>
        <div className="text-sm text-slate-500 mt-2">{date} &middot; {readTime}</div>
    </div>
  </div>
);
};

const ArticleCard = React.forwardRef(({ imageUrl, title, small, className, onClick }, ref) => {
    const cardRef = useRef(null);
    const imageRef = useRef(null);
    const titleRef = useRef(null);
    const buttonRef = useRef(null);

    // GSAP Hover Animation
    useEffect(() => {
        const card = cardRef.current;
        const image = imageRef.current;
        const title = titleRef.current;
        const button = buttonRef.current;
        
        if (card && image && title && button) {
            const handleMouseEnter = () => {
                gsap.to(card, { 
                    y: -8, 
                    scale: 1.02,
                    boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.15)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
                gsap.to(image, { 
                    scale: 1.05, 
                    duration: 0.4, 
                    ease: 'power2.out' 
                });
                gsap.to(title, { 
                    color: '#3B82F6', 
                    duration: 0.2, 
                    ease: 'power2.out' 
                });
                gsap.to(button, { 
                    scale: 1.02, 
                    duration: 0.2, 
                    ease: 'power2.out' 
                });
            };
            
            const handleMouseLeave = () => {
                gsap.to(card, { 
                    y: 0, 
                    scale: 1,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
                gsap.to(image, { 
                    scale: 1, 
                    duration: 0.4, 
                    ease: 'power2.out' 
                });
                gsap.to(title, { 
                    color: '#0F172A', 
                    duration: 0.2, 
                    ease: 'power2.out' 
                });
                gsap.to(button, { 
                    scale: 1, 
                    duration: 0.2, 
                    ease: 'power2.out' 
                });
            };

            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);

            return () => {
                card.removeEventListener('mouseenter', handleMouseEnter);
                card.removeEventListener('mouseleave', handleMouseLeave);
            };
        }
    }, []);

    return (
      <div ref={cardRef} onClick={onClick} className={`flex flex-col group ${className} bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-lg hover:shadow-slate-900/10 transition-all duration-300 overflow-hidden cursor-pointer`}>
        <div className="relative overflow-hidden rounded-t-2xl">
          <img 
            ref={imageRef}
            src={imageUrl} 
            alt={title} 
            className="w-full h-48 object-cover transition-transform duration-500 ease-out" 
            onError={(e) => {
              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPgo=';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
        <div className="p-6 flex flex-col flex-grow">
            <h3 ref={titleRef} className={`font-bold ${small ? 'text-lg' : 'text-xl'} text-slate-900 transition-colors duration-200 leading-tight`}>
              {title}
            </h3>
            {!small && (
              <p className="text-slate-600 mt-3 flex-grow line-clamp-2 leading-relaxed">
                Platform digital untuk berbagi wawasan dan cerita yang berarti. Temukan konten berkualitas dari berbagai topik menarik.
              </p>
            )}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100/80">
              <button 
                ref={buttonRef}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-all duration-200 group"
              >
                Read More
                <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
              </button>
      <BookmarkIcon />
            </div>
    </div>
  </div>
);
});

// Interest Popup Component
const InterestPopup = ({ isOpen, onClose, selectedInterests, onInterestToggle, onUpdateInterests }) => {
  const allInterests = [
    'Culture', 'Technology', 'Business', 'Finance', 'Sports', 
    'Faith & Spirituality', 'News', 'Music', 'Comics', 'Crypto', 
    'International', 'Science', 'Design', 'Education', 'Humor',
    'Politics', 'Food & Drink', 'Art & Illustration', 'Climate', 
    'Health & Wellness', 'Literature', 'Fiction', 'Parenting', 
    'Travel', 'Philosophy', 'History'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 flex-shrink-0">
          <h2 className="text-2xl font-bold text-slate-900">Select Interests</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors duration-200"
          >
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 min-h-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allInterests.map((interest) => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => onInterestToggle(interest)}
                  className={`px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 flex-shrink-0">
          <button
            onClick={onUpdateInterests}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            Update Interests
          </button>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  const footerRef = useRef(null);
  
  useEffect(() => {
    const footer = footerRef.current;
    if (footer) {
      ScrollTrigger.create({
        trigger: footer,
        start: "top 90%",
        end: "bottom bottom",
        onEnter: () => {
          gsap.fromTo(footer, 
            { y: 50, opacity: 0 }, 
            { 
              y: 0, 
              opacity: 1, 
              duration: 0.6, 
              ease: "power2.out" 
            }
          );
        }
      });
    }
  }, []);
  
  return (
    <footer ref={footerRef} className="bg-gradient-to-br from-slate-50 to-white border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BuletinLogo />
            </div>
              <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                Digital platform for sharing insights, ideas, and meaningful stories. 
                Connect with like-minded individuals and discover content that matters.
              </p>
              <div className="flex space-x-4 pt-2">
                {/* Facebook */}
                <a href="#" className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                
                {/* X (formerly Twitter) */}
                <a href="#" className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                
                {/* Instagram */}
                <a href="#" className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                
                {/* YouTube */}
                <a href="#" className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                
                {/* TikTok */}
                <a href="#" className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
          </div>
            </div>
          </div>
          
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-6 uppercase tracking-wider">Pages</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Home <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Pricing <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Blog <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Demo <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-6 uppercase tracking-wider">Services</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Platform <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Integrations <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">API <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-6 uppercase tracking-wider">Resources</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Guides <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Tutorials <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Documentation <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
              </ul>
            </div>
          <div>
              <h3 className="font-bold text-slate-900 text-sm mb-6 uppercase tracking-wider">Company</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">About <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Careers <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
                <li><a href="#" className="text-slate-600 hover:text-blue-600 text-sm transition-colors duration-200 group">Privacy <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block"></span></a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center text-slate-500 mt-16 border-t border-slate-200/60 pt-8 text-sm">
          © {new Date().getFullYear()} Buletin.co.
        </div>
      </div>
    </footer>
  );
};





// --- MAIN APP COMPONENT ---
function App() {
  const ARTICLES_PER_PAGE = 4;
  const [activePage, setActivePage] = useState('reading');
  const [writingView, setWritingView] = useState('setup'); // 'setup' | 'dashboard'
  const [visibleArticles, setVisibleArticles] = useState(ARTICLES_PER_PAGE);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [newRecommendations, setNewRecommendations] = useState([
    {
      number: '01',
      author: 'Prayoga Nugroho Pangestu',
      title: 'Keresahan, Buku Tahunan, dan Ruang Kelas Berubah Menjadi Canva',
      date: 'Aug 29, 2025',
      readTime: '5 min read'
    }
  ]);
  const [recommendationArticlesState, setRecommendationArticlesState] = useState(recommendationArticles);
  const [showInterestPopup, setShowInterestPopup] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState([
    'Culture', 'Technology', 'Business', 'Finance', 'Sports', 
    'Faith & Spirituality', 'News', 'Music', 'Comics', 'Crypto', 
    'International', 'Science', 'Design', 'Education', 'Humor'
  ]);
  const [showPostView, setShowPostView] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  
  // Arrow visibility states
  const [subscribedArrows, setSubscribedArrows] = useState({ left: false, right: false });
  const [recommendationArrows, setRecommendationArrows] = useState({ left: false, right: false });
  const [technologyArrows, setTechnologyArrows] = useState({ left: false, right: false });
  const [educationArrows, setEducationArrows] = useState({ left: false, right: false });
  const [financeArrows, setFinanceArrows] = useState({ left: false, right: false });
  const [trendingArrows, setTrendingArrows] = useState({ left: false, right: false });
  
  
  // Refs for scrollable containers
  const categoryScrollRef = useRef(null);
  const subscribedScrollRef = useRef(null);
  const recommendationScrollRef = useRef(null);
  const technologyScrollRef = useRef(null);
  const educationScrollRef = useRef(null);
  const financeScrollRef = useRef(null);
  const trendingScrollRef = useRef(null);
  const mainRef = useRef(null);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    // Delay untuk memastikan semua elements sudah di-render
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Hero Section Animations dengan error handling
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const categoryPills = document.querySelectorAll('.category-pill');
        
        if (heroTitle) {
          gsap.fromTo(heroTitle, 
            { opacity: 0, y: -30, scale: 0.9 }, 
            { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
          );
        }
        
        if (heroSubtitle) {
          gsap.fromTo(heroSubtitle, 
            { opacity: 0, y: -20 }, 
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 }
          );
        }
        
        if (categoryPills.length > 0) {
          gsap.fromTo(categoryPills, 
            { opacity: 0, y: 30, scale: 0.8, rotation: 5 }, 
            { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(1.7)', delay: 0.8 }
          );
        }

      // Simple animation untuk recommendation cards
      const recommendationCards = document.querySelectorAll('.recommendation-card');
      if (recommendationCards.length > 0) {
        // Set cards visible immediately
        recommendationCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk subscribed cards
      const subscribedCards = document.querySelectorAll('.subscribed-card');
      if (subscribedCards.length > 0) {
        subscribedCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk trending cards
      const trendingCards = document.querySelectorAll('.trending-card');
      if (trendingCards.length > 0) {
        // Set cards visible immediately
        trendingCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk education cards
      const educationCards = document.querySelectorAll('.education-card');
      if (educationCards.length > 0) {
        // Set cards visible immediately
        educationCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk image cards
      const imageCards = document.querySelectorAll('.image-card');
      if (imageCards.length > 0) {
        imageCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Parallax effect untuk background (dihapus karena element tidak ada)
      // gsap.to('.hero-bg', {
      //   scrollTrigger: {
      //     trigger: 'body',
      //     start: 'top top',
      //     end: 'bottom bottom',
      //     scrub: 1
      //   },
      //   y: -100,
      //   ease: 'none'
      // });

      }, mainRef);
      return () => ctx.revert();
    }, 100); // Delay untuk memastikan DOM ready
    
    // Set loading to false setelah animations selesai
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    // Fallback untuk memastikan cards muncul
    const fallbackTimer = setTimeout(() => {
      const allCards = document.querySelectorAll('.recommendation-card, .trending-card, .education-card');
      allCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.visibility = 'visible';
        card.style.display = 'block';
        card.classList.add('gsap-animated');
      });
    }, 1000);
    
    // Fallback kedua yang lebih agresif
    const aggressiveFallbackTimer = setTimeout(() => {
      const allCards = document.querySelectorAll('.recommendation-card, .trending-card, .education-card');
      allCards.forEach(card => {
        card.style.setProperty('opacity', '1', 'important');
        card.style.setProperty('transform', 'translateY(0)', 'important');
        card.style.setProperty('visibility', 'visible', 'important');
        card.style.setProperty('display', 'block', 'important');
      });
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(loadingTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(aggressiveFallbackTimer);
    };
  }, []);

  // Effect to set up scroll listeners for all sections
  useEffect(() => {
    const setupScrollListener = (containerRef, setArrows) => {
      const container = containerRef.current;
      if (container) {
        const handleScroll = () => checkScrollPosition(containerRef, setArrows);
        container.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        
        return () => {
          container.removeEventListener('scroll', handleScroll);
        };
      }
    };

    const cleanupFunctions = [
      setupScrollListener(subscribedScrollRef, setSubscribedArrows),
      setupScrollListener(recommendationScrollRef, setRecommendationArrows),
      setupScrollListener(technologyScrollRef, setTechnologyArrows),
      setupScrollListener(educationScrollRef, setEducationArrows),
      setupScrollListener(financeScrollRef, setFinanceArrows),
      setupScrollListener(trendingScrollRef, setTrendingArrows)
    ].filter(Boolean);

    return () => {
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  }, []);

  const handleLoadMore = () => {
    // Animasi button saat diklik
    if (loadMoreRef.current) {
      gsap.to(loadMoreRef.current, {
        scale: 0.95,
        duration: 0.1,
        ease: "power2.out",
        yoyo: true,
        repeat: 1
      });
    }
    
    setVisibleArticles(prev => prev + ARTICLES_PER_PAGE);
    
    // Animasi untuk card baru yang dimuat
    setTimeout(() => {
      const newCards = document.querySelectorAll('.education-card, .finance-card');
      if (newCards.length > 0) {
        gsap.from(newCards, {
          opacity: 0,
          y: 30,
          scale: 0.9,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out'
        });
      }
    }, 100);
  };

  // Function to check scroll position and update arrow visibility
  const checkScrollPosition = (containerRef, setArrows) => {
    const container = containerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setArrows({
        left: scrollLeft > 0,
        right: scrollLeft < scrollWidth - clientWidth - 10
      });
    }
  };

  // Scroll functions for each section
  const scrollSubscribed = (direction) => {
    const container = subscribedScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollRecommendation = (direction) => {
    const container = recommendationScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollTechnology = (direction) => {
    const container = technologyScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollEducation = (direction) => {
    const container = educationScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollFinance = (direction) => {
    const container = financeScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollTrending = (direction) => {
    const container = trendingScrollRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const handleNewPost = (postData) => {
    const newRecommendation = {
      number: '01', // Artikel baru selalu mendapat nomor 01
      author: postData.author || 'Prayoga Nugroho Pangestu',
      title: postData.title || 'New Post',
      date: postData.date || new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      readTime: postData.readTime || '5 min read'
    };
    
    // Update nomor artikel lama (geser ke bawah)
    setNewRecommendations(prev => {
      const updatedPrev = prev.map((article, index) => ({
        ...article,
        number: String(index + 2).padStart(2, '0') // 02, 03, 04, dst.
      }));
      return [newRecommendation, ...updatedPrev];
    });
    
    // Update recommendationArticles dengan nomor yang disesuaikan
    setRecommendationArticlesState(prev => {
      const updatedPrev = prev.map((article, index) => ({
        ...article,
        number: String(index + 2).padStart(2, '0') // Mulai dari 02, 03, 04, dst.
      }));
      return updatedPrev;
    });
  };

  // Interest popup handlers
  const handleOpenInterestPopup = () => {
    setShowInterestPopup(true);
  };

  const handleCloseInterestPopup = () => {
    setShowInterestPopup(false);
  };

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev => {
      if (prev.includes(interest)) {
        return prev.filter(item => item !== interest);
      } else {
        return [...prev, interest];
      }
    });
  };

  const handleUpdateInterests = () => {
    // Here you can add logic to save interests to backend
    console.log('Updated interests:', selectedInterests);
    setShowInterestPopup(false);
  };

  const handleArticleClick = (article) => {
    // Convert article data to post format
    const postData = {
      id: article.id || Date.now(),
      title: article.title,
      author: article.author || 'Unknown Author',
      content: article.content || `This is the content for "${article.title}". This is a sample article content that would normally be much longer and more detailed.`,
      date: article.date || new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      readTime: article.readTime || '5 min read'
    };
    
    setSelectedPost(postData);
    setShowPostView(true);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    
    if (category === 'subscribed') {
      // Navigate to Subscribed page
      window.location.href = '/subscribed';
    } else if (category === 'for-you') {
      // Navigate to For You page (index.js)
      window.location.href = '/for-you';
    } else if (category === 'more') {
      // Navigate to More categories page
      window.location.href = '/more';
    }
  };




  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 font-sans min-h-screen" ref={mainRef}>
      {isLoading && (
        <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-400 rounded-full animate-spin mx-auto" style={{animationDirection: 'reverse', animationDuration: '0.8s'}}></div>
            </div>
            <div className="space-y-2">
              <p className="text-slate-700 font-medium">Loading Buletin</p>
              <p className="text-slate-500 text-sm">Preparing your personalized content...</p>
            </div>
          </div>
        </div>
      )}
      {/* Header hanya ditampilkan jika tidak di post view */}
      {!showPostView && (
        <Header activePage={activePage} onNavigate={(page) => {
          setActivePage(page);
          if (page === 'writing') setWritingView('setup');
        }} />
      )}
      
      {/* Main content hanya ditampilkan jika tidak di post view */}
      {!showPostView && (
        <>
            {activePage === 'writing' ? (
              <main>
                {writingView === 'setup' ? (
                  <WritingPage onStartWriting={() => setWritingView('dashboard')} />
                ) : (
                  <WritingDashboardPage 
                    onNewPost={handleNewPost} 
                    onViewPost={handleArticleClick}
                  />
                )}
              </main>
            ) : (
        <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">
        <section className="mt-8 text-center sm:text-left">
          <div className="space-y-4">
            <h1 className={`hero-title text-4xl lg:text-6xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-transparent leading-tight ${!isLoading ? 'loaded' : ''}`}>
              Good to see you, <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Prayoga!</span>
            </h1>
            <p className={`hero-subtitle text-lg text-slate-600 max-w-2xl mx-auto sm:mx-0 leading-relaxed ${!isLoading ? 'loaded' : ''}`}>
            Stay updated with the latest posts from your favorite buletins.
            </p>
          </div>
          
          {/* Category Navigation */}
          <div className="mt-12">
            <div className="flex items-center gap-2">
            <div 
              ref={categoryScrollRef}
                className="category-container flex no-scrollbar snap-x snap-mandatory overflow-x-auto flex-1 gap-2"
              style={{ 
                scrollbarWidth: 'none', 
                msOverflowStyle: 'none',
                  WebkitOverflowScrolling: 'touch',
                  minHeight: '40px',
                  display: 'flex',
                  visibility: 'visible',
                  opacity: 1
                }}
              >
                {/* More Button with Grid Icon */}
                <button 
                  onClick={handleOpenInterestPopup}
                  className="flex items-center justify-center w-12 h-12 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors duration-200 p-3"
                >
                  <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('subscribed')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'subscribed' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Subscribed
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('for-you')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'for-you' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-600 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  For You
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('technology')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'technology' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Technology
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('design')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'design' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Design
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('science')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'science' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Science
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('international')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'international' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  International
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('finance')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'finance' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Finance
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('news')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'news' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  News
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('education')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'education' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Education
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('humor')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'humor' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Humor
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('faith-spirituality')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'faith-spirituality' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-600 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Faith & Spirituality
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('crypto')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'crypto' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Crypto
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('comics')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'comics' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Comics
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('music')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'music' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Music
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('sports')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'sports' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Sports
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('business')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'business' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Business
                </button>
                
                <button 
                  onClick={() => handleCategoryClick('culture')}
                  className={`px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === 'culture' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-slate-700 hover:bg-blue-100 hover:text-blue-700'
                  }`}
                  style={{ display: 'inline-block', visibility: 'visible', opacity: 1 }}
                >
                  Culture
                </button>
              </div>
              
              {/* Search Button */}
              <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors duration-200">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <hr className="my-8 lg:my-10 border-slate-200/60" />
        <section id="subscribed-section">
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-2">
              <h2 className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent ${!isLoading ? 'loaded' : ''}`}>
                Subscribed
              </h2>
              <p className="text-slate-600 text-sm">Content from your favorite buletins</p>
            </div>
            <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 hover:underline transition-colors duration-200 group">
              View more articles 
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
            </button>
          </div>
          <div className="relative">
            <div 
              ref={subscribedScrollRef}
              className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pr-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {subscribedArticles.map(rec => (
                <RecommendationCard 
                  key={rec.number} 
                  {...rec} 
                  className="subscribed-card shrink-0 snap-start w-[320px]" 
                  onClick={() => handleArticleClick(rec)}
                />
              ))}
            </div>
            {subscribedArrows.left && (
              <button 
                onClick={() => scrollSubscribed('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {subscribedArrows.right && (
              <button 
                onClick={() => scrollSubscribed('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </section>
        <hr className="my-6 lg:my-8 border-slate-200" />
        <section id="recommendation-section">
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-2">
              <h2 className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent ${!isLoading ? 'loaded' : ''}`}>
                Recommendation
              </h2>
              <p className="text-slate-600 text-sm">Personalized content for you</p>
            </div>
            <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 hover:underline transition-colors duration-200 group">
              View more articles 
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
            </button>
          </div>
          <div className="relative">
            <div 
              ref={recommendationScrollRef}
              className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pr-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {[...newRecommendations, ...recommendationArticlesState]
                .slice(0, 6)
                .map((rec, index) => (
                  <RecommendationCard
                    key={`${rec.number}-${rec.title}`}
                    {...rec}
                    className="recommendation-card shrink-0 snap-start w-[320px]"
                    onClick={() => handleArticleClick(rec)}
                  />
                ))}
            </div>
            {recommendationArrows.left && (
              <button 
                onClick={() => scrollRecommendation('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {recommendationArrows.right && (
              <button 
                onClick={() => scrollRecommendation('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </section>
        <hr className="my-6 lg:my-8 border-slate-200" />
        <section id="trending-section">
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-2">
              <h2 className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent ${!isLoading ? 'loaded' : ''}`}>
                Trending
              </h2>
              <p className="text-slate-600 text-sm">Most popular content right now</p>
            </div>
            <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 hover:underline transition-colors duration-200 group">
              View more articles 
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
            </button>
          </div>
          <div className="relative">
            <div 
              ref={trendingScrollRef}
              className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pr-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {trendingArticles.map(article => (
                <ArticleCard 
                  key={article.id} 
                  {...article} 
                  className="trending-card shrink-0 snap-start w-[280px]" 
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </div>
            {trendingArrows.left && (
              <button 
                onClick={() => scrollTrending('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {trendingArrows.right && (
              <button 
                onClick={() => scrollTrending('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </section>
        <hr className="my-6 lg:my-8 border-slate-200" />
        <section id="technology-section">
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-2">
              <h2 className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent ${!isLoading ? 'loaded' : ''}`}>
                Technology
              </h2>
              <p className="text-slate-600 text-sm">Latest tech insights and innovations</p>
            </div>
            <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 hover:underline transition-colors duration-200 group">
              View more articles 
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
            </button>
          </div>
          <div className="relative">
            <div 
              ref={technologyScrollRef}
              className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pr-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {technologyArticles.map(article => (
                <ArticleCard 
                  key={article.id} 
                  {...article} 
                  className="technology-card shrink-0 snap-start w-[280px]" 
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </div>
            {technologyArrows.left && (
              <button 
                onClick={() => scrollTechnology('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {technologyArrows.right && (
              <button 
                onClick={() => scrollTechnology('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </section>
        <hr className="my-6 lg:my-8 border-slate-200" />
        <section id="education-section">
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-2">
              <h2 className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent ${!isLoading ? 'loaded' : ''}`}>
                Finance
              </h2>
              <p className="text-slate-600 text-sm">Financial insights and market analysis</p>
            </div>
            <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 hover:underline transition-colors duration-200 group">
              View more articles 
              <span className="ml-1 group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
            </button>
          </div>
          <div className="relative">
            <div 
              ref={educationScrollRef}
              className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pr-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {financeArticles.map(article => (
                <ArticleCard 
                  key={article.id} 
                  {...article} 
                  className="education-card shrink-0 snap-start w-[280px]" 
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </div>
            {educationArrows.left && (
              <button 
                onClick={() => scrollEducation('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {educationArrows.right && (
              <button 
                onClick={() => scrollEducation('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full p-2 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </section>
              <hr className="my-6 lg:my-8 border-slate-200" />
              {/* Finance section dihilangkan agar sesuai dengan tampilan gambar */}
            </main>
            )}
          </>
        )}
        
        {/* Interest Popup hanya ditampilkan jika tidak di post view */}
        {!showPostView && (
          <InterestPopup
            isOpen={showInterestPopup}
            onClose={handleCloseInterestPopup}
            selectedInterests={selectedInterests}
            onInterestToggle={handleInterestToggle}
            onUpdateInterests={handleUpdateInterests}
          />
        )}
        
        {/* Post View */}
        {showPostView && selectedPost ? (
          <TampilanPost
            postData={selectedPost}
            onBack={() => {
              setShowPostView(false);
              setSelectedPost(null);
            }}
          />
        ) : (
          /* Footer hanya ditampilkan jika tidak di post view dan tidak di writing setup */
          !showPostView && !(activePage === 'writing' && writingView === 'setup') && (
            <Footer />
          )
        )}
    </div>
  );
}

// Export dengan Error Boundary
export default function AppWithErrorBoundary() {
  return (
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}