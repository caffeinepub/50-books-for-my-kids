import { Link } from '@tanstack/react-router';
import { useGetAllPublishedEntries } from '../hooks/useQueries';
import ProgressTracker from '../components/ProgressTracker';
import BookPreviewCard from '../components/BookPreviewCard';
import MotivationalBanner from '../components/MotivationalBanner';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { data: entries = [], isLoading } = useGetAllPublishedEntries();

  // Sort by dateRead descending, show most recent 6
  const sortedEntries = [...entries].sort((a, b) =>
    new Date(b.dateRead).getTime() - new Date(a.dateRead).getTime()
  );
  const recentEntries = sortedEntries.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[480px] md:min-h-[560px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1440x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-amber-900/50" />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto py-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/30">
            <Sparkles className="w-4 h-4 text-amber-300" />
            A Parent's Reading Pledge
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
            50 Books for<br />
            <span className="text-amber-300">My Kids</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto drop-shadow">
            I pledged to read 50 books to my children. Join me on this journey of stories, 
            imagination, and the magic of reading together.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/archive">
              <Button size="lg" className="bg-terracotta hover:bg-terracotta-dark text-white gap-2 shadow-lg">
                <BookOpen className="w-5 h-5" />
                See All Books
              </Button>
            </Link>
            <a href="#recent">
              <Button size="lg" variant="outline" className="bg-white/20 backdrop-blur-sm border-white/50 text-white hover:bg-white/30 gap-2">
                Latest Reads
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Progress Tracker */}
      <section className="py-12 px-4 bg-gradient-to-b from-amber-50 to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-forest mb-2">
              My Reading Progress
            </h2>
            <p className="text-muted-foreground">
              Every book is a new adventure shared with my children
            </p>
          </div>
          <ProgressTracker count={entries.length} total={50} />
        </div>
      </section>

      {/* Motivational Banner */}
      <section className="py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <MotivationalBanner
            message="Reading to your child is the single most important thing you can do for their development."
            subMessage="Just 15 minutes of reading aloud each day can transform your child's language skills, emotional intelligence, and love of learning. You don't need to be perfect — you just need to start."
            ctaText="See the Book List"
            ctaLink="/archive"
            variant="warm"
          />
        </div>
      </section>

      {/* Recent Books */}
      <section id="recent" className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-forest mb-1">
                Recent Reads
              </h2>
              <p className="text-muted-foreground text-sm">The latest books from our reading journey</p>
            </div>
            <Link to="/archive">
              <Button variant="ghost" className="text-terracotta hover:text-terracotta-dark gap-1 hidden sm:flex">
                View all <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
          ) : recentEntries.length === 0 ? (
            <div className="text-center py-16 bg-amber-50 rounded-2xl border border-amber-100">
              <BookOpen className="w-12 h-12 text-amber-300 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-forest mb-2">
                The Journey is Just Beginning!
              </h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                No books have been posted yet. Check back soon as we start our reading adventure!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentEntries.map((entry, index) => (
                <BookPreviewCard
                  key={entry.id}
                  entry={entry}
                  bookNumber={sortedEntries.indexOf(entry) + 1}
                />
              ))}
            </div>
          )}

          {recentEntries.length > 0 && (
            <div className="text-center mt-8">
              <Link to="/archive">
                <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white gap-2">
                  <BookOpen className="w-4 h-4" />
                  View All {entries.length} Books
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Reading Matters */}
      <section className="py-12 px-4 bg-forest text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-amber-200 mb-3">
              Why I Made This Pledge
            </h2>
            <p className="text-green-200 max-w-2xl mx-auto leading-relaxed">
              Reading to children isn't just about books — it's about connection, imagination, 
              and giving them the greatest gift: a love of stories.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '📚',
                title: 'Build Vocabulary',
                desc: 'Children who are read to regularly develop richer vocabularies and stronger language skills.',
              },
              {
                icon: '🧠',
                title: 'Spark Imagination',
                desc: 'Stories open doors to worlds beyond our own, nurturing creativity and critical thinking.',
              },
              {
                icon: '❤️',
                title: 'Strengthen Bonds',
                desc: 'Shared reading creates precious memories and deepens the parent-child connection.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 rounded-2xl p-6 text-center backdrop-blur-sm border border-white/10">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-display font-bold text-amber-200 text-lg mb-2">{item.title}</h3>
                <p className="text-green-200 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
