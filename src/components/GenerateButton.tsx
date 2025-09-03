"use client";

type Props = {
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
};

export default function GenerateButton({ disabled, loading, onClick, className }: Props) {
  return (
    <button
      type="button"
      className={`btn ${className ?? ""}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading ? "生成中…" : "生成開始"}
    </button>
  );
}

