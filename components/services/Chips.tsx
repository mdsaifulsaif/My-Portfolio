"use client";

type Props = {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
};

export function Chips({ label, options, selected, onSelect }: Props) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((option, i) => (
        <button key={option} aria-pressed={i === selected} onClick={() => onSelect(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}
