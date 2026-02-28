import { Link } from '@tanstack/react-router';
import AdminGuard from '../components/AdminGuard';
import { useGetAllEntriesForAdmin, useDeleteBookEntry } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2, BookOpen, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { BookEntry } from '../backend';

function AdminDashboardContent() {
  const { data: entries = [], isLoading, error } = useGetAllEntriesForAdmin();
  const deleteEntry = useDeleteBookEntry();

  const sortedEntries = [...entries].sort((a, b) =>
    new Date(b.dateRead).getTime() - new Date(a.dateRead).getTime()
  );

  const handleDelete = async (id: string, title: string) => {
    try {
      await deleteEntry.mutateAsync(id);
      toast.success(`"${title}" has been deleted.`);
    } catch {
      toast.error('Failed to delete the book entry. Please try again.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-forest mb-1">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Manage your reading journey posts
          </p>
        </div>
        <Link to="/admin/book/new">
          <Button className="bg-terracotta hover:bg-terracotta-dark text-white gap-2">
            <Plus className="w-4 h-4" />
            Add Book
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Posts', value: entries.length, icon: BookOpen, color: 'text-forest' },
          { label: 'Published', value: entries.filter(e => e.isPublished).length, icon: Eye, color: 'text-green-600' },
          { label: 'Drafts', value: entries.filter(e => !e.isPublished).length, icon: EyeOff, color: 'text-amber-600' },
          { label: 'Remaining', value: Math.max(0, 50 - entries.filter(e => e.isPublished).length), icon: BookOpen, color: 'text-terracotta' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-amber-100 p-4 shadow-sm">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="text-2xl font-bold text-forest">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-700 text-sm">
          Failed to load entries. Make sure you have admin access.
        </div>
      )}

      {/* Entries list */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : sortedEntries.length === 0 ? (
        <div className="text-center py-16 bg-amber-50 rounded-2xl border border-amber-100">
          <BookOpen className="w-12 h-12 text-amber-300 mx-auto mb-4" />
          <h3 className="font-display text-xl font-semibold text-forest mb-2">No Books Yet</h3>
          <p className="text-muted-foreground mb-6">Start adding books to your reading journey!</p>
          <Link to="/admin/book/new">
            <Button className="bg-terracotta hover:bg-terracotta-dark text-white gap-2">
              <Plus className="w-4 h-4" />
              Add Your First Book
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedEntries.map((entry: BookEntry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl border border-amber-100 p-4 shadow-sm flex items-center gap-4 hover:border-amber-200 transition-colors"
            >
              {/* Cover thumbnail */}
              <div className="w-12 h-16 rounded-lg bg-amber-50 border border-amber-100 flex-shrink-0 overflow-hidden">
                {entry.coverImageURL ? (
                  <img
                    src={entry.coverImageURL}
                    alt={entry.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-amber-300" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-semibold text-forest truncate">{entry.title}</h3>
                  <Badge
                    variant={entry.isPublished ? 'default' : 'secondary'}
                    className={entry.isPublished
                      ? 'bg-green-100 text-green-700 border-green-200 text-xs'
                      : 'bg-amber-100 text-amber-700 border-amber-200 text-xs'
                    }
                  >
                    {entry.isPublished ? 'Published' : 'Draft'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  by {entry.author} · {entry.dateRead} · Ages {entry.ageRange}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link to="/admin/book/$id/edit" params={{ id: entry.id }}>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-forest h-8 w-8">
                    <Pencil className="w-4 h-4" />
                  </Button>
                </Link>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive h-8 w-8">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-cream border-amber-200">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="font-display text-forest">Delete Book Post?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete <strong>"{entry.title}"</strong>? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-amber-200">Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(entry.id, entry.title)}
                        className="bg-destructive hover:bg-destructive/90 text-white"
                        disabled={deleteEntry.isPending}
                      >
                        {deleteEntry.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          'Delete'
                        )}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <AdminGuard>
      <AdminDashboardContent />
    </AdminGuard>
  );
}
