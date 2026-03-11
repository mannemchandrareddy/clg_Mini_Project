import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-gradient font-[var(--font-heading)] mb-4">404</h1>
        <p className="text-xl text-[var(--color-text-secondary)] mb-8">
          This page doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary no-underline text-lg py-3 px-8">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
