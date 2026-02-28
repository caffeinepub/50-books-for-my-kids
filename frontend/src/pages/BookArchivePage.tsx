import { Link } from '@tanstack/react-router';
import { useGetAllPublishedEntries } from '../hooks/useQueries';
import BookPreviewCard from '../components/BookPreviewCard';
import MotivationalBanner from '../components/MotivationalBanner';
import ProgressTracker from '../components/ProgressTracker';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Lock } from 'lucide-react';

const TOTAL_BOOKS = 50;

export default function BookArchivePage() {
  const { data: entries = [], isLoading } = useGetAllPublishedEntries();

  const sortedEntries = [...entries].sort((a, b) =>
    new Date(a.dateRead).getTime() - new Date(b.dateRead).getTime()
  );

  const emptySlots = TOTAL_BOOKS - sortedEntries.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
          <BookOpen className="w-4 h-4" />
          The Complete Reading Journey
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-3">
          All 50 Books
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Every book I've pledged to read to my children. Each one is a story shared, 
          a memory made, and a love of reading passed on.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-10">
        <ProgressTracker count={entries.length} total={TOTAL_BOOKS} />
      </div>

      {/* Motivational Banner */}
      <div className="mb-10">
        <MotivationalBanner
          message="Building a reading tradition, one book at a time."
          subMessage="Each book on this list represents a moment of connection — snuggled up together, voices bringing characters to life, imaginations running wild. This is what reading to your kids looks like."
          variant="amber"
        />
      </div>

      {/* Books Grid */}
      <section>
        <h2 className="font-display text-xl font-bold text-forest mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-terracotta" />
          Books Read ({entries.length})
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-amber-100">
                <Skeleton className="h-44 w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : sortedEntries.length === 0 ? (
          <div className="text-center py-12 bg-amber-50 rounded-2xl border border-amber-100 mb-8">
            <BookOpen className="w-12 h-12 text-amber-300 mx-auto mb-3" />
            <p className="text-muted-foreground">No books have been posted yet. The journey is just beginning!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {sortedEntries.map((entry, index) => (
              <BookPreviewCard
                key={entry.id}
                entry={entry}
                bookNumber={index + 1}
              />
            ))}
          </div>
        )}

        {/* Empty slots */}
        {!isLoading && emptySlots > 0 && (
          <>
            <h2 className="font-display text-xl font-bold text-muted-foreground mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Coming Soon ({emptySlots} books remaining)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: emptySlots }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] rounded-xl border-2 border-dashed border-amber-200 bg-amber-50/50 flex flex-col items-center justify-center gap-2 text-center p-3"
                >
                  <BookOpen className="w-6 h-6 text-amber-200" />
                  <span className="text-xs text-amber-300 font-medium">
                    Book #{sortedEntries.length + i + 1}
                  </span>
                  <span className="text-xs text-amber-200">Coming soon…</span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Bottom CTA */}
      <div className="mt-12">
        <MotivationalBanner
          message="Inspired to start your own reading journey?"
          subMessage="You don't need to pledge 50 books — start with one. Pick up a book tonight, snuggle up with your little one, and read. That's all it takes to begin a tradition that will last a lifetime."
          variant="forest"
        />
      </div>
    </div>
  );
}
