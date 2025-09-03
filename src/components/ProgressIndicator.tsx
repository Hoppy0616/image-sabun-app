import LoadingSpinner from "./LoadingSpinner";

type Props = {
  progress?: number | null; // 0-100
  message?: string;
  className?: string;
};

export default function ProgressIndicator({ progress = null, message = "生成中…", className }: Props) {
  return (
    <div className={className}>
      {progress == null ? (
        <LoadingSpinner label={message} />
      ) : (
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span>{message}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-black/10 dark:bg-white/20">
            <div
              className="h-full bg-foreground transition-all"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

