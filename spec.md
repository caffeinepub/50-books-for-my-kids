# Specification

## Summary
**Goal:** Build a personal parenting reading journey blog called "50 Books for My Kids" where the author logs books read to their children, tracks progress toward a 50-book pledge, and motivates other parents to do the same.

**Planned changes:**
- Backend Motoko actor with stable variables storing book posts (title, author name, cover image URL, date read, summary, personal review, age range recommendation, published/draft status); full CRUD canister calls plus a published post count query
- Public homepage with a hero section (using generated background image and logo), a pledge introduction, a visual progress tracker (X of 50 books read), and recent published post preview cards
- Individual book post page showing all post fields and ending with an encouraging message for parents; accessible via a unique route with a back link
- Book archive page listing all 50 slots in a grid, visually distinguishing read vs. not-yet-read slots, with thumbnails and dates for published books
- Motivational banners and calls-to-action on the homepage, archive page, and individual post pages
- Protected admin interface behind Internet Identity login for creating, editing, toggling draft/published, and deleting book posts
- Warm visual theme using amber, terracotta, cream, and forest green tones with storytelling typography, applied consistently across all pages and components; responsive for desktop and mobile
- Hero background image and blog logo served from `frontend/public/assets/generated/`

**User-visible outcome:** Visitors can browse the reading journey, view individual book posts, and see progress toward 50 books; the blog owner can log in with Internet Identity to manage posts; all pages carry a warm, book-inspired design that encourages parents to read to their kids.
