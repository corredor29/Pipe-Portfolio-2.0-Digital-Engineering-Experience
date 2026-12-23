import { Spinner } from '@/shared/components/feedback/Spinner';
import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import { MainLayout } from '@/layouts/MainLayout';
import { RouteErrorBoundary } from './RouteErrorBoundary';
export const routeObjects: RouteObject[] = [
  ...(import.meta.env.DEV
    ? [
        {
          path: '/design-lab',
          HydrateFallback: Spinner,
          ErrorBoundary: RouteErrorBoundary,
          lazy: async () => ({
            Component: (await import('@/pages/design-lab/DesignLabPage'))
              .default,
          }),
        },
      ]
    : []),
  {
    Component: MainLayout,
    HydrateFallback: Spinner,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import('@/pages/HomePage')).default,
        }),
      },
      {
        path: 'proyectos',
        lazy: async () => ({
          Component: (await import('@/pages/ProjectsPage')).default,
        }),
      },
      {
        // Dirección anterior de la API de reserva de salas.
        path: 'proyectos/task-manager-api',
        loader: () => redirect('/proyectos/reserva-de-salas'),
      },
      {
        path: 'proyectos/:slug',
        lazy: async () => ({
          Component: (await import('@/pages/ProjectDetailPage')).default,
        }),
      },
      {
        path: 'sobre-mi',
        lazy: async () => ({
          Component: (await import('@/pages/AboutPage')).default,
        }),
      },
      {
        path: 'contacto',
        lazy: async () => ({
          Component: (await import('@/pages/ContactPage')).default,
        }),
      },
      {
        path: '*',
        lazy: async () => ({
          Component: (await import('@/pages/NotFoundPage')).default,
        }),
      },
    ],
  },
];
export function createAppRouter() {
  return createBrowserRouter(routeObjects);
}
