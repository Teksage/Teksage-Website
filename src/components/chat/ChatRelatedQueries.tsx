"use client";

import { useI18nConstants } from "@/hooks/useT";
import { CHAT_LAYOUT, CHAT_SCREEN } from "@/lib/constants/chat-screen";
import type { ChatRelatedQueriesProps } from "@/types/ui/chat";

export function ChatRelatedQueries({
  queries,
  loading,
  visible,
  onSelect,
}: ChatRelatedQueriesProps) {
  const CS = useI18nConstants(CHAT_SCREEN);
  if (!visible || (!loading && queries.length === 0)) return null;

  return (
    <section className={CHAT_LAYOUT.relatedInlineWrap} aria-label={CS.relatedTitle}>
      <p className={CHAT_LAYOUT.relatedInlineTitle}>{CS.relatedTitle}</p>
      {loading ? (
        <div className={CHAT_LAYOUT.relatedInlineRow}>
          <div className={CHAT_LAYOUT.relatedChipSkeleton} />
          <div className={CHAT_LAYOUT.relatedChipSkeleton} />
        </div>
      ) : (
        <ul className={CHAT_LAYOUT.relatedInlineRow}>
          {queries.map((q) => (
            <li key={q} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(q)}
                className={CHAT_LAYOUT.relatedChip}
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
