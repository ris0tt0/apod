import { startTransition, Suspense, useEffect, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useParams } from 'react-router';
import ApodItemDisplay from '../../components/ApodDisplay';
import LoadingError from './error';
import APODSkeleton from './skeleton';

export type DateParams = {
  date: string;
};

export default function APOD() {
  const params = useParams<DateParams>();
  const [apodDate, setApodDate] = useState<string>(params.date ?? '');

  useEffect(() => {
    startTransition(() => {
      setApodDate(params.date ?? '');
    });
  }, [params]);

  return (
    <ErrorBoundary key={apodDate} fallbackRender={() => <LoadingError />}>
      <Suspense key={apodDate} fallback={<APODSkeleton />}>
        <ApodItemDisplay apodDate={apodDate} />
      </Suspense>
    </ErrorBoundary>
  );
}
