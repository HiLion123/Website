
import React, { useEffect, useState } from 'react';
import { Page, User, AirolaNotification } from '../types';
import { ShieldCheck, User as UserIcon, LogOut, Menu, LayoutDashboard, Briefcase, Bell, ArrowLeft, X, Home, Package, Gift, Info, Phone, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  user: User;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  onGoBack: () => void;
  notifications: AirolaNotification[];
  onToggleNotifications: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, user, onNavigate, onLogout, onGoBack, notifications, onToggleNotifications }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read && n.recipientRole === user.role).length;

  const closeMenuAndNavigate = (page: Page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-50 h-[100px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex items-center">
            {currentPage !== Page.LANDING && (
              <button 
                onClick={onGoBack}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors group hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]"
                title="Go Back"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600 group-hover:text-[rgb(61,141,122)]" />
              </button>
            )}
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => onNavigate(Page.LANDING)}
            >
              <img 
                src="/Final_logo-removebg-preview.png" 
                alt="Airola Logo" 
                className="w-[110px] md:w-[160px] h-auto transition-transform duration-300 ease-in-out hover:scale-105 p-3"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate(Page.LANDING)}
              className={`${currentPage === Page.LANDING ? 'text-[rgb(61,141,122)]' : 'text-slate-600'} hover:text-[rgb(61,141,122)] font-medium transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_5px_rgba(172,216,206,0.7)]`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate(Page.PRICING)}
              className={`${currentPage === Page.PRICING ? 'text-[rgb(61,141,122)]' : 'text-slate-600'} hover:text-[rgb(61,141,122)] font-medium transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_5px_rgba(172,216,206,0.7)]`}
            >
              Packages
            </button>
            <button 
              onClick={() => {
                if (currentPage === Page.LANDING) {
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  onNavigate(Page.LANDING);
                  setTimeout(() => {
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className={`text-slate-600 hover:text-[rgb(61,141,122)] font-medium transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_5px_rgba(172,216,206,0.7)]`}
            >
              Services
            </button>
            <button 
              onClick={() => onNavigate(Page.GIVEAWAY)}
              className={`${currentPage === Page.GIVEAWAY ? 'text-[rgb(61,141,122)]' : 'text-slate-600'} hover:text-[rgb(61,141,122)] font-medium transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_5px_rgba(172,216,206,0.7)]`}
            >
              Giveaway
            </button>
            <button 
              onClick={() => onNavigate(Page.ABOUT_US)}
              className={`${currentPage === Page.ABOUT_US ? 'text-[rgb(61,141,122)]' : 'text-slate-600'} hover:text-[rgb(61,141,122)] font-medium transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 hover:drop-shadow-[0_0_5px_rgba(172,216,206,0.7)]`}
            >
              About Us
            </button>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onNavigate(Page.QUOTE)}
                className="bg-[rgb(61,141,122)] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[rgb(45,110,95)] transition-all shadow-lg shadow-[rgb(61,141,122)]/20 hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(172,216,206,0.7)]"
              >
                Check Availability
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              aria-expanded={menuOpen}
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className={`p-2 rounded-full transition-all ${menuOpen ? 'text-[rgba(253, 253, 253, 1)] brightness-110 shadow-lg' : 'text-slate-600 hover:bg-slate-100 hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]'}`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 z-[9999] ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          className={`absolute top-0 left-0 bottom-0 h-[100dvh] w-[90%] max-w-[360px] bg-white shadow-2xl rounded-r-3xl ring-1 ring-slate-200 transform transition-transform duration-300 ease-in-out overflow-hidden ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="relative p-4 flex items-center justify-between border-b border-slate-200">
            <div onClick={() => { setMenuOpen(false); onNavigate(Page.LANDING); }} className="flex items-center">
              <img src="/Final_logo-removebg-preview.png" alt="Airola Logo" className="w-[120px] h-auto p-1" />
            </div>
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-full hover:bg-slate-100">
              <X className="w-5 h-5 text-slate-700" />
            </button>
            <div className="absolute -right-10 -top-10 w-28 h-28 bg-[rgb(172,216,206)]/20 blur-2xl rounded-full pointer-events-none" />
          </div>
          <nav
            className="p-4 sm:p-6 space-y-2 overflow-y-auto overflow-x-hidden h-[calc(100dvh-88px)]"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <button onClick={() => closeMenuAndNavigate(Page.LANDING)} className="w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-2xl text-slate-900 font-semibold hover:bg-white shadow-sm hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
              <span className="flex items-center gap-3 min-w-0">
                <Home className="w-5 h-5 shrink-0 text-[rgb(61,141,122)]" />
                <span className="truncate">Home</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            <button onClick={() => closeMenuAndNavigate(Page.PRICING)} className="w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-2xl text-slate-900 font-semibold hover:bg-white shadow-sm hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
              <span className="flex items-center gap-3 min-w-0">
                <Package className="w-5 h-5 shrink-0 text-[rgb(61,141,122)]" />
                <span className="truncate">Packages</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            <button onClick={() => { closeMenuAndNavigate(Page.LANDING); setTimeout(() => { document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }, 120); }} className="w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-2xl text-slate-900 font-semibold hover:bg-white shadow-sm hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
              <span className="flex items-center gap-3 min-w-0">
                <ShieldCheck className="w-5 h-5 shrink-0 text-[rgb(61,141,122)]" />
                <span className="truncate">Services</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            <button onClick={() => closeMenuAndNavigate(Page.GIVEAWAY)} className="w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-2xl text-slate-900 font-semibold hover:bg-white shadow-sm hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
              <span className="flex items-center gap-3 min-w-0">
                <Gift className="w-5 h-5 shrink-0 text-[rgb(61,141,122)]" />
                <span className="truncate">Giveaway</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            <button onClick={() => closeMenuAndNavigate(Page.ABOUT_US)} className="w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-2xl text-slate-900 font-semibold hover:bg-white shadow-sm hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
              <span className="flex items-center gap-3 min-w-0">
                <Info className="w-5 h-5 shrink-0 text-[rgb(61,141,122)]" />
                <span className="truncate">About Us</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
            <div className="pt-4">
              <button onClick={() => closeMenuAndNavigate(Page.QUOTE)} className="w-full bg-gradient-to-r from-[rgb(61,141,122)] to-[rgb(45,110,95)] text-white px-5 py-3 rounded-2xl font-bold shadow-lg hover:shadow-[0_10px_30px_rgba(61,141,122,0.4)] transition-all text-base sm:text-lg">
                <span className="block truncate">Check Availability</span>
              </button>
            </div>
            <div className="pt-6 border-t border-slate-200 mt-6">
              <button onClick={() => { setMenuOpen(false); onNavigate(Page.CONTACT); }} className="w-full flex items-center gap-3 text-left text-slate-700 py-2 px-2 rounded-xl hover:bg-white">
                <Phone className="w-5 h-5 text-[rgb(61,141,122)]" />
                <span className="truncate">Contact</span>
              </button>
            </div>
          </nav>
        </aside>
      </div>
    </nav>
  );
};

export default Navbar;
