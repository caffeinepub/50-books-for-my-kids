import { Link } from '@tanstack/react-router';
import { BookEntry } from '../backend';
import { Calendar, ChevronRight, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface BookPreviewCardProps {
  entry: BookEntry;
  bookNumber?: number;
}

export default function BookPreviewCard({ entry, bookNumber }: BookPreviewCardProps) {
  const excerpt = entry.summary.length > 120
    ? entry.summary.slice(0, 120) + '…'
    : entry.summary;

  return (
    <Link to="/book/$id" params={{ id: entry.id }}>
      <article className="group bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-200 overflow-hidden flex flex-col h-full">
        {/* Cover image or placeholder */}
        <div className="relative h-44 bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden">
          {entry.coverImageURL ? (
            <img
              src={entry.coverImageURL}
              alt={`Cover of ${entry.title}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-amber-300" />
            </div>
          )}
          {bookNumber && (
            <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-terracotta text-white text-xs font-bold flex items-center justify-center shadow-sm">
              #{bookNumber}
            </div>
          )}
          <Badge className="absolute top-3 right-3 bg-forest text-white text-xs border-0">
            {entry.ageRange}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-display font-bold text-forest text-lg leading-tight mb-1 group-hover:text-terracotta transition-colors line-clamp-2">
            {entry.title}
          </h3>
          <p className="text-xs text-muted-foreground font-medium mb-2">by {entry.author}</p>
          <p className="text-sm text-foreground/70 leading-relaxed flex-1 line-clamp-3">{excerpt}</p>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-amber-100">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              <span>{entry.dateRead}</span>
            </div>
            <span className="text-xs font-semibold text-terracotta flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
              Read more <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
