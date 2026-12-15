interface WatermarkProps {
  text: string;
  tone: 'dark' | 'light' | 'gold';
  className?: string;
}

const toneClass: Record<WatermarkProps['tone'], string> = {
  dark: 'watermark-on-dark',
  light: 'watermark-on-light',
  gold: 'watermark-on-gold',
};

export function Watermark({ text, tone, className = '' }: WatermarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`font-serif-editorial pointer-events-none absolute right-2 -bottom-6 select-none leading-none font-normal tracking-tight sm:right-6 ${toneClass[tone]} ${className}`}
    >
      {text}
    </span>
  );
}
