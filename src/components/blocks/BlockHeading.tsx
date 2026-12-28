import type { HeadingBlock } from '../../types';

export function BlockHeading({ block }: { block: HeadingBlock }) {
  if (block.level === 2) {
    return (
      <h2
        id={block.anchor}
        className="scroll-mt-20 pt-2 text-[22px] font-semibold tracking-tight text-[var(--text)]"
      >
        {block.text}
      </h2>
    );
  }
  if (block.level === 3) {
    return (
      <h3
        id={block.anchor}
        className="scroll-mt-20 pt-1 text-[18px] font-semibold text-[var(--text)]"
      >
        {block.text}
      </h3>
    );
  }
  return (
    <h4
      id={block.anchor}
      className="scroll-mt-20 text-[16px] font-semibold text-[var(--text)]"
    >
      {block.text}
    </h4>
  );
}
