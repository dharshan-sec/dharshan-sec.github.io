type BrandMarkProps = { name: string; mark?: string; tone?: 'blue' | 'teal' | 'violet' | 'slate'; slug?: string }
function BrandMark({ name, mark, tone = 'blue', slug }: BrandMarkProps) {
  const initials = mark ?? name.split(/\\s+/).map(part => part[0]).join('').slice(0, 3).toUpperCase()
  return (
    <span className={`brand-mark brand-mark-${tone}`} aria-label={`${name} logo`} title={name}>
      {slug && <img src={`https://cdn.simpleicons.org/${slug}`} alt="" loading="lazy" onLoad={event => { const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.style.opacity = '0' }} onError={event => { event.currentTarget.style.display = 'none' }} />}
      <span>{initials}</span>
    </span>
  )
}
export default BrandMark
