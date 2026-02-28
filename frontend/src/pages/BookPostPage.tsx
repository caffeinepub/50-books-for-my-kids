import { useParams, Link } from '@tanstack/react-router';
import { useGetBookEntry } from '../hooks/useQueries';
import MotivationalBanner from '../components/MotivationalBanner';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, BookOpen, Star, Baby } from 'lucide-react';

export default function BookPostPage() {
  const { id } = useParams({ from: '/book/$id' });
  const { data: entry, isLoading, error } = useGetBookEntry(id);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (error || !entry) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-8 h-8 text-amber-400" />
        </div>
        <h2 className="font-display text-2xl font-bold text-forest mb-2">Book Not Found</h2>
        <p className="text-muted-foreground mb-6">
          This book post doesn't exist or hasn't been published yet.
        </p>
        <Link to="/">
          <Button className="bg-terracotta hover:bg-terracotta-dark text-white">
            ← Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      {/* Back navigation */}
      <div className="flex items-center gap-3 mb-8">
        <Link to="/">
          <Button variant="ghost" size="sm" className="text-terracotta hover:text-terracotta-dark gap-1.5 -ml-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
        <span className="text-muted-foreground/40">|</span>
        <Link to="/archive">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-forest gap-1.5">
            <BookOpen className="w-4 h-4" />
            All Books
          </Button>
        </Link>
      </div>

      {/* Cover image */}
      {entry.coverImageURL && (
        <div className="mb-8 rounded-2xl overflow-hidden shadow-md max-h-80 bg-amber-50">
          <img
            src={entry.coverImageURL}
            alt={`Cover of ${entry.title}`}
            className="w-full h-full object-contain max-h-80"
            onError={(e) => {
              (e.target as HTMLImageElement).parentElement!.style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className="bg-forest text-white border-0 gap-1.5">
            <Baby className="w-3.5 h-3.5" />
            {entry.ageRange}
          </Badge>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest leading-tight mb-3">
          {entry.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <span>by <strong className="text-foreground">{entry.author}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>Read on {entry.dateRead}</span>
          </div>
        </div>
      </header>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent mb-8" />

      {/* Summary */}
      <section className="mb-8">
        <h2 className="font-display text-xl font-bold text-forest mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-terracotta" />
          About This Book
        </h2>
        <div className="bg-amber-50 rounded-xl p-5 border border-amber-100">
          <p className="text-foreground/80 leading-relaxed">{entry.summary}</p>
        </div>
      </section>

      {/* Personal Review */}
      <section className="mb-8">
        <h2 className="font-display text-xl font-bold text-forest mb-3 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
          Our Reading Experience
        </h2>
        <div className="prose prose-stone max-w-none">
          <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">{entry.personalReview}</p>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent mb-8" />

      {/* Motivational CTA */}
      <section className="mb-8">
        <MotivationalBanner
          message={`Have you read "${entry.title}" to your kids?`}
          subMessage="Every book you share with your child plants a seed of curiosity and wonder. Whether this is your first read-aloud or your hundredth, you're doing something truly special. Keep going — your kids will remember these moments forever."
          variant="forest"
        />
      </section>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <Link to="/">
          <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
        <Link to="/archive">
          <Button className="bg-forest hover:bg-forest/90 text-white gap-2">
            <BookOpen className="w-4 h-4" />
            See All Books
          </Button>
        </Link>
      </div>
    </article>
  );
}
