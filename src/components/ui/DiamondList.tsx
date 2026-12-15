interface DiamondListProps {
  items: string[];
  tone?: 'dark' | 'light';
}

export function DiamondList({ items, tone = 'dark' }: DiamondListProps) {
  const textColor =
    tone === 'dark' ? 'text-[var(--text-light-muted)]' : 'text-[var(--text-dark-muted)]';

  return (
    <ul className="space-y-3" role="list">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 text-[15px] leading-relaxed ${textColor}`}>
          <span
            aria-hidden="true"
            className="mt-1 inline-flex shrink-0 text-[12px] text-[var(--accent-gold-bright)]"
          >
            ✦
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
