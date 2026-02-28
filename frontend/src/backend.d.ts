import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
}
export interface BookEntry {
    id: string;
    coverImageURL?: string;
    title: string;
    isPublished: boolean;
    ageRange: string;
    personalReview: string;
    author: string;
    summary: string;
    dateRead: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBookEntry(id: string, title: string, author: string, coverImageURL: string | null, dateRead: string, summary: string, personalReview: string, ageRange: string, isPublished: boolean): Promise<void>;
    deleteBookEntry(id: string): Promise<void>;
    getAllEntriesForAdmin(): Promise<Array<BookEntry>>;
    getAllPublishedEntries(): Promise<Array<BookEntry>>;
    getBookEntry(id: string): Promise<BookEntry | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookEntry(id: string, title: string, author: string, coverImageURL: string | null, dateRead: string, summary: string, personalReview: string, ageRange: string, isPublished: boolean): Promise<void>;
}
