import { Typography, type TypographyProps } from '@bezel-labs/tritium';

// Keep the complete Bezel type recipe together. The named Typography variants
// don't cover the larger display sizes in this project's generated scale.
type Scale = 'display' | '9xl' | '7xl' | '5xl' | '4xl' | '3xl' | '2xl' | 'xl' | 'lg';

export function PageText({ scale = 'xl', ...props }: Omit<TypographyProps, 'style'> & { scale?: Scale }) {
  const token = (property: string) => `var(--typography-${scale}-${property})`;
  return (
    <Typography
      {...props}
      style={{
        fontFamily: token('font-family'),
        fontSize: token('font-size'),
        fontWeight: token('font-weight'),
        lineHeight: token('line-height'),
        letterSpacing: token('letter-spacing'),
      }}
    />
  );
}
