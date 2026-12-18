import { ChatMessageBubble } from "@/components/chat/ChatMessageBubble";
import { ChatTypingIndicator } from "@/components/chat/ChatTypingIndicator";
import { CHAT_LAYOUT } from "@/lib/constants/chat-screen";
import { cn } from "@/lib/utils";
import type { ChatMessageListProps } from "@/types/ui/chat";

export function ChatMessageList({
  messages,
  userInitials,
  onRetry,
  listEndRef,
  showTyping,
  relatedSlot,
}: ChatMessageListProps) {
  return (
    <div className={cn(CHAT_LAYOUT.messageGutter, CHAT_LAYOUT.messageList)}>
      <div className={CHAT_LAYOUT.messageListGlow} aria-hidden />
      {messages.map((message, index) => {
        /**
         * One reply can arrive as several consecutive assistant bubbles. Show the
         * Ask Astrologer / Book Consultation actions once, under the last bubble of
         * that run, tied to the nearest preceding user question.
         */
        let userQuestion: string | undefined;
        let aiResponse: string | undefined;
        const isLastOfRun =
          message.role === "assistant" && messages[index + 1]?.role !== "assistant";
        if (isLastOfRun) {
          let start = index;
          while (start > 0 && messages[start - 1].role === "assistant") start--;
          const prev = messages[start - 1];
          if (prev?.role === "user") {
            userQuestion = prev.text;
            aiResponse = messages
              .slice(start, index + 1)
              .map((m) => m.text)
              .join("\n\n");
          }
        }

        return (
          <ChatMessageBubble
            key={message.id}
            message={message}
            userInitials={userInitials}
            userQuestion={userQuestion}
            aiResponse={aiResponse}
            onRetry={
              message.role === "user" && message.status === "failed"
                ? () => onRetry(message.id)
                : undefined
            }
          />
        );
      })}
      {relatedSlot}
      {showTyping ? <ChatTypingIndicator /> : null}
      <div ref={listEndRef} className="h-px shrink-0" aria-hidden />
    </div>
  );
}
