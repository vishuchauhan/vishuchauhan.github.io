export function Figure({ src, alt, caption, wide }: { src: string; alt: string; caption?: React.ReactNode; wide?: boolean }) {
  return (
    <figure className={`figure ${wide ? 'figure--wide' : ''}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
