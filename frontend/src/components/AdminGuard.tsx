import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Link } from '@tanstack/react-router';
import { ShieldX, Loader2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoginButton from './LoginButton';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  if (isInitializing || adminLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-terracotta mx-auto" />
          <p className="text-muted-foreground">Checking access…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8 text-terracotta" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-forest mb-2">Admin Access Required</h2>
            <p className="text-muted-foreground">
              Please log in to access the admin dashboard and manage your reading journey.
            </p>
          </div>
          <LoginButton />
          <Link to="/">
            <Button variant="ghost" className="text-terracotta hover:text-terracotta-dark">
              ← Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <ShieldX className="w-8 h-8 text-destructive" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-forest mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              You don't have admin privileges to access this area.
            </p>
          </div>
          <Link to="/">
            <Button className="bg-terracotta hover:bg-terracotta-dark text-white">
              ← Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
