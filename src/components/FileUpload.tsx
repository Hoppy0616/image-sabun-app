"use client";
import { useCallback, useRef, useState } from "react";

type Props = {
  accept?: string;
  maxSizeMB?: number;
  onValidFile: (file: File) => void;
  onError?: (message: string) => void;
  className?: string;
};

const DEFAULT_ACCEPT = "image/png,image/jpeg";
const DEFAULT_MAX_MB = 10;

export default function FileUpload({
  accept = DEFAULT_ACCEPT,
  maxSizeMB = DEFAULT_MAX_MB,
  onValidFile,
  onError,
  className,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback(
    (file: File) => {
      const isValidType = ["image/png", "image/jpeg"].includes(file.type);
      if (!isValidType) {
        const msg = "PNG または JPEG 形式のファイルを選択してください";
        setError(msg);
        onError?.(msg);
        return false;
      }
      const maxBytes = maxSizeMB * 1024 * 1024;
      if (file.size > maxBytes) {
        const msg = `ファイルサイズは${maxSizeMB}MB以下にしてください`;
        setError(msg);
        onError?.(msg);
        return false;
      }
      setError(null);
      return true;
    },
    [maxSizeMB, onError]
  );

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];
      if (validate(file)) {
        onValidFile(file);
      }
    },
    [onValidFile, validate]
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  return (
    <div className={className}>
      <div
        className={
          "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 text-center transition-colors " +
          (dragActive
            ? "border-foreground/60 bg-foreground/5"
            : "border-black/10 dark:border-white/20")
        }
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
      >
        <p className="text-sm">PNG / JPEG（最大 {maxSizeMB}MB）</p>
        <button type="button" className="btn mt-2">ファイルを選択</button>
        <p className="text-xs text-black/60 dark:text-white/60">または ここにドラッグ＆ドロップ</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={onChange}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}

