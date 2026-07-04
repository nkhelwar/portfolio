const styles = {
  live: 'bg-accentDim text-accent',
  planned: 'bg-line text-muted',
  archived: 'bg-line text-muted',
}

export default function StatusTag({ children, tone = 'planned' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-mono uppercase tracking-wide ${styles[tone] || styles.planned}`}
    >
      {tone === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-live" />}
      {children}
    </span>
  )
}
