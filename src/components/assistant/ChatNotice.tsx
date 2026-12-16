import { CloudOff, Hourglass, LogIn, RefreshCw, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ChatError } from "@/types/assistant";

type ChatNoticeProps = {
  error: ChatError;
  onRetry: () => void;
};

const notices: Record<ChatError["kind"], { icon: LucideIcon; title: string; className: string }> = {
  // The free Gemini quota is used up (HTTP 429)
  quota: { icon: Hourglass, title: "The assistant needs a short break", className: "alert-warning" },
  // The server has no working Gemini key (HTTP 503)
  unavailable: { icon: CloudOff, title: "The assistant is not available", className: "alert-info" },
  login: { icon: LogIn, title: "Please log in again", className: "alert-error" },
  other: { icon: TriangleAlert, title: "That question was not answered", className: "alert-error" },
};

// Shown in the chat when a question could not be answered. The question stays above it,
// so the user can send it again with one click.
const ChatNotice = ({ error, onRetry }: ChatNoticeProps) => {
  const notice = notices[error.kind];
  const Icon = notice.icon;

  return (
    <div role="alert" className={`alert alert-soft items-start ${notice.className}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      {/* The text keeps the normal dark colour: the pale alert colours are hard to read on a cream page */}
      <div className="min-w-0 text-base-content">
        <p className="font-semibold">{notice.title}</p>
        <p className="text-sm">{error.message}</p>
      </div>

      {error.kind === "login" ? (
        <Link href="/login?redirect=/dashboard/assistant" className="btn btn-sm">
          Log in
        </Link>
      ) : (
        <button type="button" onClick={onRetry} className="btn btn-sm">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  );
};

export default ChatNotice;
