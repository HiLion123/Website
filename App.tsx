
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Page, User, QuoteData, UserRole, AirolaNotification } from './types';
import { db } from './db';
import LandingPage from './pages/LandingPage';
import QuotePage from './pages/QuotePage';
import PricingPage from './pages/PricingPage';
import QuoteReview from './pages/QuoteReview';
import { GiveawayPage } from './pages/GiveawayPage';
import { ThanksPage } from './pages/ThanksPage';
import { BonusPage } from './pages/BonusPage';
import AboutUs from './pages/AboutUs';
import ContactPage from './pages/ContactPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
// import NotificationCenter from './components/NotificationCenter';

const App: React.FC = () => {
  const [/*currentPageState*/, setCurrentPageState] = useState<Page>(Page.LANDING);
  const [user, setUser] = useState<User>({ name: '', email: '', isLoggedIn: false, role: 'owner' });
  const [notifications, setNotifications] = useState<AirolaNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [currentQuote, setCurrentQuote] = useState<QuoteData>({
    propertyName: '',
    address: '',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    beds: 1,
    baths: 1,
    cleaningType: 'standard',
    laundry: false,
    toiletries: [],
    frequency: 'one-time',
    basePrice: 49,
    totalPrice: 49,
    notes: ''
  });

  // Load Database Data
  const refreshData = async () => {
    const session = await db.getSession();
    if (session) {
      setUser(session);
      const notes = await db.getNotifications(session.role);
      setNotifications(notes);
    } else {
      setNotifications([]);
    }
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('storage_update', refreshData);
    return () => window.removeEventListener('storage_update', refreshData);
  }, []);

  // Sync currentQuote with logged in user
  useEffect(() => {
    if (user.isLoggedIn && !currentQuote.ownerName) {
      setCurrentQuote(prev => ({
        ...prev,
        ownerName: user.name,
        ownerPhone: prev.ownerPhone || '+44 7700 900000'
      }));
    }
  }, [user]);

  // Router helpers: map pages to paths and vice-versa
  const nav = useNavigate();
  const location = useLocation();

  const pageToPath = (p: Page) => {
    switch (p) {
      case Page.LANDING: return '/';
      case Page.QUOTE: return '/quote';
      case Page.PRICING: return '/pricing';
      case Page.REVIEW: return '/review';
      case Page.GIVEAWAY: return '/giveaway';
      case Page.THANKS: return '/thanks';
      case Page.BONUS: return '/bonus';
      case Page.ABOUT_US: return '/about';
      case Page.CONTACT: return '/contact';
      default: return '/';
    }
  };

  const pathToPage = (path: string) => {
    if (path.startsWith('/quote')) return Page.QUOTE;
    if (path.startsWith('/pricing')) return Page.PRICING;
    if (path.startsWith('/review')) return Page.REVIEW;
    if (path.startsWith('/giveaway')) return Page.GIVEAWAY;
    if (path.startsWith('/thanks')) return Page.THANKS;
    if (path.startsWith('/bonus')) return Page.BONUS;
    if (path.startsWith('/about')) return Page.ABOUT_US;
    if (path.startsWith('/contact')) return Page.CONTACT;
    return Page.LANDING;
  };

  const navigate = (page: Page) => {
    const to = pageToPath(page);
    if (to !== location.pathname) {
      nav(to);
      window.scrollTo(0, 0);
    }
  };

  const goBack = () => nav(-1);

  const handleLogout = async () => {
    const resetUser: User = { name: '', email: '', isLoggedIn: false, role: 'owner' };
    setUser(resetUser);
    await db.clearSession();
    navigate(Page.LANDING);
  };

  const markNotificationRead = async (id: string) => {
    await db.markNotificationRead(id);
    setNotifications(await db.getNotifications(user.role));
  };

  const deleteNotification = async (id: string) => {
    await db.deleteNotification(id);
    setNotifications(await db.getNotifications(user.role));
  };

  const currentPage = pathToPage(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar 
        currentPage={currentPage} 
        user={user} 
        onNavigate={navigate} 
        onLogout={handleLogout} 
        onGoBack={goBack}
        notifications={notifications}
        onToggleNotifications={() => setShowNotifications(!showNotifications)}
      />
      <main className="flex-grow pt-[90px]">
        <Routes>
          <Route path="/" element={<LandingPage onNavigate={navigate} user={user} />} />
          <Route path="/pricing" element={<PricingPage onNavigate={navigate} user={user} />} />
          <Route path="/giveaway" element={<GiveawayPage onNavigate={navigate} />} />
          <Route path="/about" element={<AboutUs onNavigate={navigate} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/quote" element={<QuotePage quote={currentQuote} setQuote={setCurrentQuote} onNavigate={navigate} user={user} />} />
          <Route path="/review" element={<QuoteReview quote={currentQuote} setQuote={setCurrentQuote} onNavigate={navigate} user={user} />} />
          <Route path="/thanks" element={<ThanksPage onNavigate={navigate} />} />
          <Route path="/bonus" element={<BonusPage onNavigate={navigate} />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer onNavigate={navigate} />
      {/* <NotificationCenter 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        userRole={user.role}
        user={user}
        onMarkRead={markNotificationRead}
        onDelete={deleteNotification} 
      />*/}
      <WhatsAppFAB />
    </div>
  );
};

export default App;
