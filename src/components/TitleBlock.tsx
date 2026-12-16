type Cell = { label: string; value: React.ReactNode }

/** Engineering-drawing title block: the case-study metadata grid. */
export function TitleBlock({ cells, brass = false, cols = 4 }: { cells: Cell[]; brass?: boolean; cols?: number }) {
  return (
    <dl className={`titleblock ${brass ? 'titleblock--brass' : ''}`} style={{ ['--tb-cols' as string]: cols }}>
      {cells.map((c) => (
        <div key={c.label}>
          <dt>{c.label}</dt>
          <dd>{c.value}</dd>
        </div>
      ))}
    </dl>
  )
}
