import React, { useState } from 'react';
import { Search, RotateCw, Menu, X, PlusCircle, MessageSquare, Repeat, Bookmark, User, LogOut, LogIn, UserPlus } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  unreadChatCount?: number;
  currentUser: UserProfile | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  unreadChatCount = 1,
  currentUser,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (activeTab !== 'marketplace') {
      setActiveTab('marketplace');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'sell', label: 'Sell an Item', icon: PlusCircle },
    { id: 'wanted', label: 'Wanted Board', icon: Bookmark },
    { id: 'exchange', label: 'Exchange', icon: Repeat },
    { id: 'chat', label: 'LoopChat', icon: MessageSquare, badge: unreadChatCount },
    { id: 'profile', label: currentUser ? 'My Profile' : 'Student ID', icon: User }
  ];

  const userInitials = currentUser?.name
    ? currentUser.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'ID';

  const userFirstName = currentUser?.name ? currentUser.name.split(' ')[0] : 'Guest';

  return (
    <header className="sticky top-0 z-40 bg-[#0B1633]/90 backdrop-blur-xl border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            setActiveTab('home');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 text-white font-bold text-xl tracking-tight cursor-pointer group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-lime-400 group-hover:rotate-180 transition-transform duration-500 shadow-md shadow-blue-500/20">
            <RotateCw className="w-4 h-4" />
          </div>
          <span className="font-extrabold tracking-tight">
            UNI<span className="text-cyan-400">LOOP</span>
          </span>
        </button>

        {/* Global Desktop Search Input */}
        <div className="hidden md:flex flex-1 max-w-md relative items-center">
          <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search textbooks, calculators, dorm gear..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-lime-400 bg-white/10 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
                {item.badge ? (
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-[10px] text-white flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Auth State */}
        <div className="flex items-center gap-2">
{/* Conditional User Profile vs Log In / Sign Up */}
          {currentUser ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-white/10 hover:border-white/20 transition-all cursor-pointer ${
                  activeTab === 'profile' ? 'bg-white/15 border-lime-400/40' : 'bg-white/5'
                }`}
                title="View your profile"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt={userFirstName} className="w-full h-full object-cover" />
                  ) : (
                    userInitials
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-200">{userFirstName}</span>
              </button>

              <button
                onClick={onLogout}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 text-xs font-semibold transition-colors cursor-pointer"
                title="Log out or switch student account"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="text-[11px]">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab('login')}
                className="px-3 py-1.5 rounded-lg border border-white/15 hover:border-white/30 text-xs font-semibold text-slate-200 hover:text-white bg-white/5 transition-all cursor-pointer flex items-center gap-1"
              >
                <LogIn className="w-3.5 h-3.5 text-cyan-400" />
                <span>Log In</span>
              </button>

              <button
                onClick={() => setActiveTab('signup')}
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-xs font-bold text-white shadow-md transition-all cursor-pointer flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5 text-lime-400" />
                <span>Add Your ID</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 border-t border-white/10 bg-[#070D20] space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="relative pt-2 pb-1">
            <Search className="w-4 h-4 absolute left-3 top-4.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search textbooks, calculators, dorm gear..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-lg text-xs font-semibold text-left flex items-center justify-between ${
                  activeTab === item.id
                    ? 'bg-blue-600/30 text-lime-400 border border-blue-500/30'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="px-1.5 py-0.2 bg-blue-600 rounded text-[10px] text-white font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          {/* Mobile Auth Actions */}
          <div className="pt-2 border-t border-white/10 flex gap-2">
            {currentUser ? (
              <div className="w-full flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    {userInitials}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">{currentUser.name}</span>
                    <span className="text-[10px] text-lime-400 font-mono">{currentUser.studentId || currentUser.regNumber}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-300 text-xs font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2 w-full">
                <button
                  onClick={() => {
                    setActiveTab('login');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    setActiveTab('signup');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-xs font-bold text-white"
                >
                  Add Your ID
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
