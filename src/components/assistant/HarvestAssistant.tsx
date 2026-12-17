"use client";

import { Send, Trash2 } from "lucide-react";
import { MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { ApiError, apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { clearSavedChat, loadChat, saveChat } from "@/lib/chatStorage";
import type { Dictionary } from "@/locales/en";
import type { AssistantReply, ChatError, ChatMessage } from "@/types/assistant";
import ChatBubble, { AssistantAvatar } from "./ChatBubble";
import ChatNotice from "./ChatNotice";
import ChatWelcome from "./ChatWelcome";

// The same limits the API checks (server: modules/ai/ai.constant.ts)
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 12;
const MAX_HISTORY_TEXT_LENGTH = 2000;

// Turns a failed request into the notice the chat shows
const getChatError = (error: unknown, text: Dictionary["assistant"]["chat"]): ChatError => {
  if (!(error instanceof ApiError)) {
    // fetch itself failed, so the request never reached KrishiHaat
    return { kind: "other", message: text.connectionError };
  }

  if (error.status === 429) {
    return { kind: "quota", message: error.message };
  }

  if (error.status === 503) {
    return { kind: "unavailable", message: error.message };
  }

  if (error.status === 401) {
    return { kind: "login", message: text.expiredLogin };
  }

  if (error.status === 400) {
    return { kind: "other", message: text.shortQuestion };
  }

  return { kind: "other", message: error.message };
};

type ChatWindowProps = {
  email: string;
  name: string;
};

const ChatWindow = ({ email, name }: ChatWindowProps) => {
  // Finished question + answer pairs. A reload brings them back from sessionStorage.
  const { t } = useLanguage();
  const text = t.assistant.chat;
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadChat(email));
  // The question that was sent and has no answer yet
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<ChatError | null>(null);
  const [draft, setDraft] = useState("");

  const listRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    const list = listRef.current;

    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, pendingQuestion, isSending, chatError]);

  const sendQuestion = async (text: string) => {
    const question = text.trim();

    if (!question || isSending) {
      return;
    }

    setPendingQuestion(question);
    setChatError(null);
    setIsSending(true);
    setDraft("");

    // The server keeps no chat, so the last few questions and answers go with every new question.
    // Batch cards are not sent back: the server reads the batches from the database again.
    const history = messages.slice(-MAX_HISTORY_MESSAGES).map((message) => ({
      role: message.role,
      text: message.text.slice(0, MAX_HISTORY_TEXT_LENGTH),
    }));

    try {
      const result = await apiFetch<AssistantReply>("/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message: question, history }),
      });

      const newMessages: ChatMessage[] = [
        ...messages,
        { role: "user", text: question },
        { role: "model", text: result.reply, batches: result.batches },
      ];

      setMessages(newMessages);
      saveChat(email, newMessages);
      setPendingQuestion(null);
    } catch (error) {
      // The question stays on screen with a notice under it, so it can be sent again
      setChatError(getChatError(error, t.assistant.chat));
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    sendQuestion(draft);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter sends, Shift + Enter makes a new line.
    // isComposing is true while a Bangla keyboard is still building a letter, and Enter must not send then.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      sendQuestion(draft);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setPendingQuestion(null);
    setChatError(null);
    clearSavedChat();
    toast.success(text.cleared);
  };

  const isEmpty = messages.length === 0 && !pendingQuestion;

  return (
    // reducedMotion="user" switches the message animation off for people who ask their device for less motion
    <MotionConfig reducedMotion="user">
      <section
        aria-label={text.label}
        className="overflow-hidden rounded-box border border-base-300 bg-base-100"
      >
        <header className="flex items-center justify-between gap-3 border-b border-base-300 bg-base-200 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <AssistantAvatar />
            <div className="min-w-0 leading-tight">
              <p className="font-semibold">{text.title}</p>
              <p className="truncate text-xs text-base-content/70">{text.liveHint}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            disabled={isEmpty || isSending}
            className="btn btn-ghost btn-sm shrink-0"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {text.clear}
          </button>
        </header>

        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          aria-label={text.messages}
          tabIndex={0}
          className="flex h-[46dvh] min-h-64 flex-col gap-4 overflow-y-auto scroll-smooth p-4 sm:h-[56dvh] sm:p-6"
        >
          {isEmpty && <ChatWelcome name={name} onAsk={sendQuestion} />}

          {messages.map((message, index) => (
            // Messages are only ever added at the end, so the position is a stable key
            <ChatBubble key={index} message={message} />
          ))}

          {pendingQuestion && <ChatBubble message={{ role: "user", text: pendingQuestion }} />}

          {isSending && (
            <div className="flex items-start gap-2" role="status">
              <AssistantAvatar />
              <p className="rounded-2xl rounded-bl-md border border-base-300 bg-base-200 px-4 py-2.5">
                <span className="loading loading-dots loading-sm align-middle text-primary" aria-hidden="true" />
                <span className="sr-only">{text.writing}</span>
              </p>
            </div>
          )}

          {chatError && pendingQuestion && (
            <ChatNotice error={chatError} onRetry={() => sendQuestion(pendingQuestion)} />
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-base-300 p-3 sm:p-4">
          <label htmlFor="assistant-question" className="sr-only">
            {text.question}
          </label>
          <div className="flex items-end gap-2">
            <textarea
              id="assistant-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder={text.placeholder}
              className="textarea w-full resize-none"
            />
            <button
              type="submit"
              disabled={!draft.trim() || isSending}
              aria-label={text.send}
              className="btn btn-primary btn-square"
            >
              <Send className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-2 flex justify-between gap-3 text-xs text-base-content/70">
            <span className="hidden sm:inline">{text.keyboard}</span>
            <span className="ml-auto">
              {draft.length} / {MAX_MESSAGE_LENGTH}
            </span>
          </div>
        </form>
      </section>

      <p className="mt-3 text-center text-xs text-base-content/70">
        {text.note}
      </p>
    </MotionConfig>
  );
};

// The chat needs to know who is logged in: the greeting uses the name and the saved chat belongs to the email.
// RoleGuard around this component already waits for the session, so here it is either ready or about to redirect.
const HarvestAssistant = () => {
  const { data: session } = authClient.useSession();

  if (!session) {
    return null;
  }

  return <ChatWindow key={session.user.email} email={session.user.email} name={session.user.name} />;
};

export default HarvestAssistant;
