import React from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { BookOpen, Library, Menu, X } from 'lucide-react';
import { useState } from 'react';
import LoginButton from './LoginButton';
import ProfileSetupModal from './ProfileSetupModal';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const isAuthenticated = !!identity;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 bg-cream border-b border-amber-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/assets/generated/blog-logo.dim_256x256.png"
                alt="50 Books for My Kids logo"
                className="w-10 h-10 rounded-full object-cover shadow-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="hidden sm:block">
                <span className="font-display text-lg font-bold text-terracotta leading-tight block">
                  50 Books
                </span>
                <span className="text-xs text-amber-700 font-medium tracking-wide">for My Kids</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-medium text-foreground hover:text-terracotta transition-colors [&.active]:text-terracotta [&.active]:font-semibold"
              >
                Home
              </Link>
              <Link
                to="/archive"
                className="text-sm font-medium text-foreground hover:text-terracotta transition-colors [&.active]:text-terracotta [&.active]:font-semibold flex items-center gap-1.5"
              >
                <Library className="w-4 h-4" />
                All Books
              </Link>
              {isAuthenticated && isAdmin && (
                <Link
                  to="/admin"
                  className="text-sm font-medium text-foreground hover:text-terracotta transition-colors [&.active]:text-terracotta [&.active]:font-semibold"
                >
                  Admin
                </Link>
              )}
              <LoginButton />
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-foreground hover:bg-amber-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-amber-200 bg-cream px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block text-sm font-medium text-foreground hover:text-terracotta transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/archive"
              className="block text-sm font-medium text-foreground hover:text-terracotta transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Books
            </Link>
            {isAuthenticated && isAdmin && (
              <Link
                to="/admin"
                className="block text-sm font-medium text-foreground hover:text-terracotta transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            )}
            <div className="pt-2">
              <LoginButton />
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-forest text-cream py-10 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-amber-300" />
              <div>
                <p className="font-display font-bold text-lg text-amber-200">50 Books for My Kids</p>
                <p className="text-sm text-green-200 mt-0.5">A parent's reading journey</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-green-200">
                © {new Date().getFullYear()} · Built with{' '}
                <span className="text-red-400">♥</span> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'unknown-app')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors"
                >
                  caffeine.ai
                </a>
              </p>
              <p className="text-xs text-green-300 mt-1">
                Inspiring parents to read to their children, one book at a time.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <ProfileSetupModal />
    </div>
  );
}
