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
      <p className={CHAT_LAYOUT.relatedInlineTitle}>
        <SparkleIcon className={CHAT_LAYOUT.relatedTitleIcon} />
        {CS.relatedTitle}
      </p>
      {loading ? (
        <div className={CHAT_LAYOUT.relatedInlineRow}>
          <div className={CHAT_LAYOUT.relatedChipSkeleton} />
          <div className={CHAT_LAYOUT.relatedChipSkeleton} />
        </div>
      ) : (
        <ul className={CHAT_LAYOUT.relatedInlineRow}>
          {queries.map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => onSelect(q)}
                className={CHAT_LAYOUT.relatedChip}
              >
                <span className={CHAT_LAYOUT.relatedChipText}>{q}</span>
                <ArrowIcon className={CHAT_LAYOUT.relatedChipIcon} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
