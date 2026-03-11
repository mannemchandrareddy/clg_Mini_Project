const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-[var(--color-bg-input)] rounded-full animate-spin border-t-[var(--color-primary)]"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[var(--color-bg-input)] rounded-full animate-spin border-b-[var(--color-secondary)]" style={{ animationDirection: 'reverse' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
