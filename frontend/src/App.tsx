import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BookPostPage from './pages/BookPostPage';
import BookArchivePage from './pages/BookArchivePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminBookFormPage from './pages/AdminBookFormPage';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Layout>
        <Outlet />
      </Layout>
      <Toaster richColors position="top-right" />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const bookPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/book/$id',
  component: BookPostPage,
});

const archiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/archive',
  component: BookArchivePage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboardPage,
});

const adminNewBookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/book/new',
  component: AdminBookFormPage,
});

const adminEditBookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/book/$id/edit',
  component: AdminBookFormPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  bookPostRoute,
  archiveRoute,
  adminRoute,
  adminNewBookRoute,
  adminEditBookRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
