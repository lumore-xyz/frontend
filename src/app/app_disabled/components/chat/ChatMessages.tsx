import { useEffect, useRef } from "react";
import type { Message } from "../ChatScreen";
import { MatchNoteBanner } from "./MatchNoteBanner";
import { MessageGroup } from "./MessageGroup";

interface ChatMessagesProps {
  messages: Message[];
  currentUserId: string;
  matchNote?: string | null;
  matchCreatedAt?: string | Date | null;
  isPartnerTyping?: boolean;
  onReply: (message: Message) => void;
  onStartEdit: (message: Message) => void;
  onToggleLike: (messageId: string, emoji?: string) => void;
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({
  messages,
  currentUserId,
  matchNote,
  matchCreatedAt,
  isPartnerTyping = false,
  onReply,
  onStartEdit,
  onToggleLike,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const groupedMessages = messages.reduce(
    (groups, message) => {
      const date = new Date(message.timestamp).toLocaleDateString();
      if (!groups[date]) {
        groups[date] = {
          messages: [],
          timestamp: message.timestamp,
        };
      }
      groups[date].messages.push(message);
      return groups;
    },
    {} as Record<string, { messages: Message[]; timestamp: number }>
  );

  const sortedDates = Object.keys(groupedMessages).sort(
    (a, b) => groupedMessages[a].timestamp - groupedMessages[b].timestamp
  );

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <MatchNoteBanner note={matchNote || ""} createdAt={matchCreatedAt} />
      {sortedDates.map((date) => (
        <MessageGroup
          key={date}
          date={date}
          messages={groupedMessages[date].messages}
          currentUserId={currentUserId}
          onReply={onReply}
          onStartEdit={onStartEdit}
          onToggleLike={onToggleLike}
        />
      ))}
      {isPartnerTyping ? (
        <div className="text-xs text-ui-shade/70 italic px-1">Typing...</div>
      ) : null}
      <div ref={messagesEndRef} />
    </div>
  );
};

