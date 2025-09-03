type Props = {
  href: string;
  filename?: string;
  disabled?: boolean;
  className?: string;
};

export default function DownloadButton({ href, filename = "generated-image.png", disabled, className }: Props) {
  return (
    <a
      className={`btn-outline ${disabled ? "pointer-events-none opacity-50" : ""} ${className ?? ""}`}
      href={disabled ? undefined : href}
      download={filename}
      aria-disabled={disabled}
    >
      ダウンロード
    </a>
  );
}

