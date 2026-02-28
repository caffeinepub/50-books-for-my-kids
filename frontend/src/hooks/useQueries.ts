import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { BookEntry, UserProfile } from '../backend';

// ── Published entries (public) ──────────────────────────────────────────────

export function useGetAllPublishedEntries() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<BookEntry[]>({
    queryKey: ['publishedEntries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedEntries();
    },
    enabled: !!actor && !actorFetching,
  });
}

// ── Single book entry ────────────────────────────────────────────────────────

export function useGetBookEntry(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<BookEntry | null>({
    queryKey: ['bookEntry', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBookEntry(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

// ── Admin: all entries ───────────────────────────────────────────────────────

export function useGetAllEntriesForAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<BookEntry[]>({
    queryKey: ['adminEntries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEntriesForAdmin();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

// ── Create book entry ────────────────────────────────────────────────────────

export function useCreateBookEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<BookEntry, 'id'> & { id: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createBookEntry(
        data.id,
        data.title,
        data.author,
        data.coverImageURL ?? null,
        data.dateRead,
        data.summary,
        data.personalReview,
        data.ageRange,
        data.isPublished,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publishedEntries'] });
      queryClient.invalidateQueries({ queryKey: ['adminEntries'] });
    },
  });
}

// ── Update book entry ────────────────────────────────────────────────────────

export function useUpdateBookEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BookEntry) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateBookEntry(
        data.id,
        data.title,
        data.author,
        data.coverImageURL ?? null,
        data.dateRead,
        data.summary,
        data.personalReview,
        data.ageRange,
        data.isPublished,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['publishedEntries'] });
      queryClient.invalidateQueries({ queryKey: ['adminEntries'] });
      queryClient.invalidateQueries({ queryKey: ['bookEntry', variables.id] });
    },
  });
}

// ── Delete book entry ────────────────────────────────────────────────────────

export function useDeleteBookEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.deleteBookEntry(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publishedEntries'] });
      queryClient.invalidateQueries({ queryKey: ['adminEntries'] });
    },
  });
}

// ── User profile ─────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// ── Admin check ──────────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}
