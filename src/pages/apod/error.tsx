import { Link } from 'react-router';
import { getISOToday } from '../../utils';

export default function LoadingError() {
  const today = getISOToday();
  return (
    <article className="flex flex-1 flex-col justify-center items-center">
      <h2>⚠️ Something went wrong loading the APOD Date.</h2>
      <p>
        <Link
          className="text-blue-600 underline hover:text-blue-800 visited:text-purple-600"
          to={`/${today}`}
        >
          Load today's date
        </Link>
      </p>
    </article>
  );
}
