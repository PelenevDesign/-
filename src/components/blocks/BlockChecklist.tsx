import { useState } from 'react';
import { STORAGE_KEYS } from '../../config';
import type { ChecklistBlock } from '../../types';
import { readStorage, writeStorage } from '../../utils';

export function BlockChecklist({
  block,
  publicationId,
}: {
  block: ChecklistBlock;
  publicationId: string;
}) {
  const storageKey = `${STORAGE_KEYS.checklistPrefix}${publicationId}:${block.id}`;
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    readStorage<string[]>(storageKey, [])
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      writeStorage(storageKey, next);
      return next;
    });
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
      {block.title && (
        <p className="mb-3 text-sm font-semibold text-[var(--text)]">{block.title}</p>
      )}
      <ul className="space-y-2.5">
        {block.items.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent)]"
                />
                <span className={checked ? 'line-through opacity-70' : undefined}>
                  {item.text}
                  {item.hint && (
                    <span className="block text-xs text-[var(--text-muted)]">{item.hint}</span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
