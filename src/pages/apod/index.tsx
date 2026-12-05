import { startTransition, Suspense, use, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { ErrorBoundary } from 'react-error-boundary';
import ApodItemDisplay from '../../components/ApodDisplay';
import { fetchJSONForDateData } from '../../controller';
import APODSkeleton from './skeleton';

export type DateParams = {
  date: string;
};

function ApodLoader({ apodDate }: { apodDate: string }) {
  const apodData = use(fetchJSONForDateData(apodDate));

  return <ApodItemDisplay apod={apodData} />;
}

export default function APOD() {
  const params = useParams<DateParams>();
  const [apodDate, setApodDate] = useState<string>(params.date ?? '');

  useEffect(() => {
    startTransition(() => {
      setApodDate(params.date ?? '');
    });
  }, [params]);

  return (
    <ErrorBoundary
      key={apodDate}
      fallbackRender={() => (
        <article className="flex flex-1 flex-col justify-center items-center">
          <p>⚠️ Something went wrong loading the APOD Date.</p>
        </article>
      )}
    >
      <Suspense key={apodDate} fallback={<APODSkeleton />}>
        <ApodLoader apodDate={apodDate} />
      </Suspense>
    </ErrorBoundary>
  );
}
