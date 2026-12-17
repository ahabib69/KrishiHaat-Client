import { CloudOff, Hourglass, LogIn, RefreshCw, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import type { ChatError } from "@/types/assistant";

type ChatNoticeProps = {
  error: ChatError;
  onRetry: () => void;
};

const noticeStyles: Record<ChatError["kind"], { icon: LucideIcon; className: string }> = {
  // The free Gemini quota is used up (HTTP 429)
  quota: { icon: Hourglass, className: "alert-warning" },
  // The server has no working Gemini key (HTTP 503)
  unavailable: { icon: CloudOff, className: "alert-info" },
  login: { icon: LogIn, className: "alert-error" },
  other: { icon: TriangleAlert, className: "alert-error" },
};

// Shown in the chat when a question could not be answered. The question stays above it,
// so the user can send it again with one click.
const ChatNotice = ({ error, onRetry }: ChatNoticeProps) => {
  const { t } = useLanguage();
  const notice = noticeStyles[error.kind];
  const Icon = notice.icon;

  return (
    <div role="alert" className={`alert alert-soft items-start ${notice.className}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      {/* The text keeps the normal dark colour: the pale alert colours are hard to read on a cream page */}
      <div className="min-w-0 text-base-content">
        <p className="font-semibold">{t.assistant.notice[error.kind]}</p>
        <p className="text-sm">{error.message}</p>
      </div>

      {error.kind === "login" ? (
        <Link href="/login?redirect=/dashboard/assistant" className="btn btn-sm">
          {t.assistant.notice.logIn}
        </Link>
      ) : (
        <button type="button" onClick={onRetry} className="btn btn-sm">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          {t.assistant.notice.tryAgain}
        </button>
      )}
    </div>
  );
};

export default ChatNotice;
