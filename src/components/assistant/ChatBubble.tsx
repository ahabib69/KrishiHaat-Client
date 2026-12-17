"use client";

import { Sprout } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/hooks/useLanguage";
import type { ChatMessage } from "@/types/assistant";
import AssistantBatchCard from "./AssistantBatchCard";

// The round leaf mark next to everything the assistant says
export const AssistantAvatar = () => {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
      <Sprout className="h-4 w-4" aria-hidden="true" />
    </span>
  );
};

// One message of the chat: a question on the right, an answer of the assistant on the left
const ChatBubble = ({ message }: { message: ChatMessage }) => {
  const { t } = useLanguage();
  const isUser = message.role === "user";
  const batches = message.batches ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex items-start gap-2 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && <AssistantAvatar />}

      <div className={`flex min-w-0 max-w-[85%] flex-col gap-2 sm:max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <span className="sr-only">{isUser ? t.assistant.bubble.youAsked : t.assistant.bubble.answered}</span>
        {/* whitespace-pre-wrap keeps the line breaks of the answer. The text is rendered as plain text, never as HTML. */}
        <p
          className={`max-w-full whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 leading-relaxed ${
            isUser
              ? "rounded-br-md bg-primary text-primary-content"
              : "rounded-bl-md border border-base-300 bg-base-200"
          }`}
        >
          {message.text}
        </p>

        {batches.length > 0 && (
          <div className="grid w-full gap-2">
            {batches.map((batch) => (
              <AssistantBatchCard key={batch._id} batch={batch} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ChatBubble;
