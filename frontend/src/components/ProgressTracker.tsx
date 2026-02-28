interface ProgressTrackerProps {
  count: number;
  total?: number;
}

export default function ProgressTracker({ count, total = 50 }: ProgressTrackerProps) {
  const percentage = Math.min((count / total) * 100, 100);
  const remaining = total - count;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-amber-200 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="font-display text-4xl font-bold text-terracotta">{count}</span>
          <span className="text-muted-foreground text-lg font-medium"> / {total}</span>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-forest">Books Read</p>
          {remaining > 0 ? (
            <p className="text-xs text-muted-foreground">{remaining} to go!</p>
          ) : (
            <p className="text-xs text-amber-600 font-semibold">🎉 Pledge Complete!</p>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-4 bg-amber-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-terracotta to-amber-500 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Book slots visual */}
      <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-4 rounded-sm transition-all duration-300 ${
              i < count
                ? 'bg-terracotta shadow-sm'
                : 'bg-amber-100 border border-amber-200'
            }`}
            title={i < count ? `Book ${i + 1} read!` : `Book ${i + 1} - coming soon`}
          />
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground mt-3 font-medium">
        {percentage.toFixed(0)}% of the pledge complete
      </p>
    </div>
  );
}
