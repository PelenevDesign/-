import type { TableBlock } from '../../types';

export function BlockTable({ block }: { block: TableBlock }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)]">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        {block.caption && (
          <caption className="border-b border-[var(--border)] bg-[var(--bg-muted)] px-4 py-2 text-left text-xs font-medium text-[var(--text-secondary)]">
            {block.caption}
          </caption>
        )}
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--bg-muted)]">
            {block.headers.map((header, idx) => (
              <th
                key={idx}
                scope="col"
                className="px-4 py-2.5 text-xs font-semibold text-[var(--text)]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-b border-[var(--border)] last:border-b-0">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
