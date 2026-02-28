import { Link } from '@tanstack/react-router';
import { Heart, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MotivationalBannerProps {
  message?: string;
  subMessage?: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: 'warm' | 'forest' | 'amber';
}

export default function MotivationalBanner({
  message = 'Every book you read to your child is a gift that lasts a lifetime.',
  subMessage = 'Research shows that reading aloud to children builds vocabulary, sparks imagination, and creates lasting bonds. Start your reading journey today!',
  ctaText,
  ctaLink = '/archive',
  variant = 'warm',
}: MotivationalBannerProps) {
  const bgClass = {
    warm: 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200',
    forest: 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200',
    amber: 'bg-gradient-to-r from-amber-100 to-yellow-50 border-amber-300',
  }[variant];

  const iconClass = {
    warm: 'text-terracotta',
    forest: 'text-forest',
    amber: 'text-amber-600',
  }[variant];

  return (
    <div className={`rounded-2xl border p-6 md:p-8 ${bgClass}`}>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-white/70 flex items-center justify-center shadow-sm">
            <Heart className={`w-6 h-6 ${iconClass} fill-current`} />
          </div>
        </div>
        <div className="flex-1">
          <p className="font-display font-bold text-forest text-lg md:text-xl leading-snug mb-2">
            {message}
          </p>
          <p className="text-sm text-foreground/70 leading-relaxed">{subMessage}</p>
        </div>
        {ctaText && (
          <div className="flex-shrink-0">
            <Link to={ctaLink as '/archive'}>
              <Button className="bg-terracotta hover:bg-terracotta-dark text-white gap-2 whitespace-nowrap">
                <BookOpen className="w-4 h-4" />
                {ctaText}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
