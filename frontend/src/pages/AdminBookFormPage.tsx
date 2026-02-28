import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from '@tanstack/react-router';
import AdminGuard from '../components/AdminGuard';
import {
  useGetBookEntry,
  useCreateBookEntry,
  useUpdateBookEntry,
} from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Loader2, BookOpen, Save } from 'lucide-react';
import { toast } from 'sonner';

function generateId(): string {
  return `book-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface FormData {
  title: string;
  author: string;
  coverImageURL: string;
  dateRead: string;
  summary: string;
  personalReview: string;
  ageRange: string;
  isPublished: boolean;
}

const defaultForm: FormData = {
  title: '',
  author: '',
  coverImageURL: '',
  dateRead: new Date().toISOString().split('T')[0],
  summary: '',
  personalReview: '',
  ageRange: '',
  isPublished: false,
};

function AdminBookFormContent() {
  const params = useParams({ strict: false });
  const editId = params?.id as string | undefined;
  const isEditMode = !!editId;
  const navigate = useNavigate();

  const { data: existingEntry, isLoading: entryLoading } = useGetBookEntry(editId || '');
  const createEntry = useCreateBookEntry();
  const updateEntry = useUpdateBookEntry();

  const [form, setForm] = useState<FormData>(defaultForm);

  useEffect(() => {
    if (isEditMode && existingEntry) {
      setForm({
        title: existingEntry.title,
        author: existingEntry.author,
        coverImageURL: existingEntry.coverImageURL ?? '',
        dateRead: existingEntry.dateRead,
        summary: existingEntry.summary,
        personalReview: existingEntry.personalReview,
        ageRange: existingEntry.ageRange,
        isPublished: existingEntry.isPublished,
      });
    }
  }, [existingEntry, isEditMode]);

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim() || !form.summary.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    try {
      if (isEditMode && editId) {
        await updateEntry.mutateAsync({
          id: editId,
          title: form.title.trim(),
          author: form.author.trim(),
          coverImageURL: form.coverImageURL.trim() || undefined,
          dateRead: form.dateRead,
          summary: form.summary.trim(),
          personalReview: form.personalReview.trim(),
          ageRange: form.ageRange.trim(),
          isPublished: form.isPublished,
        });
        toast.success('Book post updated successfully!');
      } else {
        await createEntry.mutateAsync({
          id: generateId(),
          title: form.title.trim(),
          author: form.author.trim(),
          coverImageURL: form.coverImageURL.trim() || undefined,
          dateRead: form.dateRead,
          summary: form.summary.trim(),
          personalReview: form.personalReview.trim(),
          ageRange: form.ageRange.trim(),
          isPublished: form.isPublished,
        });
        toast.success('Book post created successfully!');
      }
      navigate({ to: '/admin' });
    } catch {
      toast.error('Failed to save the book post. Please try again.');
    }
  };

  const isPending = createEntry.isPending || updateEntry.isPending;

  if (isEditMode && entryLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link to="/admin">
          <Button variant="ghost" size="sm" className="text-terracotta hover:text-terracotta-dark gap-1.5 -ml-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-terracotta" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-forest">
            {isEditMode ? 'Edit Book Post' : 'Add New Book'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEditMode ? 'Update the details for this book post' : 'Share a new book from your reading journey'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title" className="text-forest font-medium">
            Book Title <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. The Very Hungry Caterpillar"
            className="border-amber-200 focus:border-terracotta"
            required
          />
        </div>

        {/* Author */}
        <div className="space-y-2">
          <Label htmlFor="author" className="text-forest font-medium">
            Author <span className="text-destructive">*</span>
          </Label>
          <Input
            id="author"
            value={form.author}
            onChange={(e) => handleChange('author', e.target.value)}
            placeholder="e.g. Eric Carle"
            className="border-amber-200 focus:border-terracotta"
            required
          />
        </div>

        {/* Cover Image URL */}
        <div className="space-y-2">
          <Label htmlFor="coverImageURL" className="text-forest font-medium">
            Cover Image URL <span className="text-muted-foreground text-xs">(optional)</span>
          </Label>
          <Input
            id="coverImageURL"
            value={form.coverImageURL}
            onChange={(e) => handleChange('coverImageURL', e.target.value)}
            placeholder="https://example.com/book-cover.jpg"
            className="border-amber-200 focus:border-terracotta"
            type="url"
          />
          {form.coverImageURL && (
            <div className="mt-2 w-24 h-32 rounded-lg overflow-hidden border border-amber-200 bg-amber-50">
              <img
                src={form.coverImageURL}
                alt="Cover preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        {/* Date Read */}
        <div className="space-y-2">
          <Label htmlFor="dateRead" className="text-forest font-medium">
            Date Read <span className="text-destructive">*</span>
          </Label>
          <Input
            id="dateRead"
            type="date"
            value={form.dateRead}
            onChange={(e) => handleChange('dateRead', e.target.value)}
            className="border-amber-200 focus:border-terracotta"
            required
          />
        </div>

        {/* Age Range */}
        <div className="space-y-2">
          <Label htmlFor="ageRange" className="text-forest font-medium">
            Age Range Recommendation <span className="text-destructive">*</span>
          </Label>
          <Input
            id="ageRange"
            value={form.ageRange}
            onChange={(e) => handleChange('ageRange', e.target.value)}
            placeholder="e.g. Ages 2-5, 4-8 years, All ages"
            className="border-amber-200 focus:border-terracotta"
            required
          />
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <Label htmlFor="summary" className="text-forest font-medium">
            Book Summary <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="summary"
            value={form.summary}
            onChange={(e) => handleChange('summary', e.target.value)}
            placeholder="A brief description of what the book is about…"
            className="border-amber-200 focus:border-terracotta min-h-[100px]"
            required
          />
        </div>

        {/* Personal Review */}
        <div className="space-y-2">
          <Label htmlFor="personalReview" className="text-forest font-medium">
            Our Reading Experience
          </Label>
          <Textarea
            id="personalReview"
            value={form.personalReview}
            onChange={(e) => handleChange('personalReview', e.target.value)}
            placeholder="Share your personal experience reading this book with your kids — what did they love? What moments stood out? Would you recommend it?"
            className="border-amber-200 focus:border-terracotta min-h-[140px]"
          />
        </div>

        {/* Published toggle */}
        <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-200">
          <div>
            <p className="font-medium text-forest">Publish Post</p>
            <p className="text-sm text-muted-foreground">
              {form.isPublished
                ? 'This post is visible to everyone'
                : 'This post is saved as a draft'}
            </p>
          </div>
          <Switch
            checked={form.isPublished}
            onCheckedChange={(checked) => handleChange('isPublished', checked)}
            className="data-[state=checked]:bg-forest"
          />
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-terracotta hover:bg-terracotta-dark text-white gap-2"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEditMode ? 'Update Book Post' : 'Create Book Post'}
              </>
            )}
          </Button>
          <Link to="/admin">
            <Button type="button" variant="outline" className="border-amber-200 text-muted-foreground hover:text-forest">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function AdminBookFormPage() {
  return (
    <AdminGuard>
      <AdminBookFormContent />
    </AdminGuard>
  );
}
