interface Props { level: 1 | 2 | 3 }

export default function DifficultyDots({ level }: Props) {
  return (
    <span className="flex gap-1 items-center" aria-label={`Difficulty ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: n <= level ? 'var(--color-accent)' : 'var(--color-border-strong)',
            display: 'inline-block',
          }}
        />
      ))}
    </span>
  )
}
