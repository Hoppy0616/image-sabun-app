type Props = {
  src: string;
  alt?: string;
  className?: string;
};

export default function ImagePreview({ src, alt = "生成結果プレビュー", className }: Props) {
  return (
    <div className={className}>
      <img
        src={src}
        alt={alt}
        className="max-h-[512px] w-auto rounded-md border border-black/10 dark:border-white/20"
      />
    </div>
  );
}

