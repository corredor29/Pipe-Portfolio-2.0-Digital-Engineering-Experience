import { RouterProvider } from 'react-router';
import { createAppRouter } from './router';
import { AppProviders } from './providers/AppProviders';
import { ErrorBoundary } from '@/shared/components/feedback/ErrorBoundary';
const router = createAppRouter();
export function App() {
  return (
    <AppProviders>
      <ErrorBoundary
        fallback={
          <main>
            <h1>No se pudo cargar / Unable to load</h1>
            <a href="/">Inicio / Home</a>
          </main>
        }
      >
        <RouterProvider router={router} />
      </ErrorBoundary>
    </AppProviders>
  );
}
