"use client";
import { VariationType } from "@/types";

type Props = {
  value: VariationType | "";
  onChange: (value: VariationType) => void;
  options?: VariationType[];
  className?: string;
};

const DEFAULT_OPTIONS: VariationType[] = ["jump", "dash", "walk", "run"];

export default function VariationSelector({
  value,
  onChange,
  options = DEFAULT_OPTIONS,
  className,
}: Props) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm">差分種別</label>
      <select
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value as VariationType)}
      >
        <option value="" disabled>
          選択してください
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

