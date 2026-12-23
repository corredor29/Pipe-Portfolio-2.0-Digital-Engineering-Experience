import { lazy, Suspense } from 'react';
import { useSearchParams } from 'react-router';
import { Spinner } from '@/shared/components/feedback/Spinner';
const Legacy = lazy(() => import('./LegacyDesignLabPage'));
const Evolution = lazy(() =>
  import('./evolution/BeyondCodeLab').then((module) => ({
    default: module.BeyondCodeLab,
  })),
);
const Final = lazy(() => import('./final/FinalSignaturePage'));
export default function DesignLabPage() {
  const [params] = useSearchParams();
  const concept = params.get('concept');
  return (
    <Suspense fallback={<Spinner />}>
      {concept === 'final' ? (
        <Final />
      ) : concept === 'a' || concept === 'b' || concept === 'c' ? (
        <Legacy />
      ) : (
        <Evolution
          variant={
            concept === 'a2'
              ? 'cinematic'
              : concept === 'a3'
                ? 'experimental'
                : 'signature'
          }
        />
      )}
    </Suspense>
  );
}
